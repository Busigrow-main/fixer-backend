import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { Model, Types } from 'mongoose';
import { AuthService } from '../auth/auth.service';
import {
  Technician,
  TechnicianDocument,
} from '../technicians/schemas/technician.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
import { Branch, BranchDocument } from './branch.schema';
import type {
  CreateBranchDto,
  CreateStaffDto,
  StaffAccessDto,
} from './staff.dto';

const PUBLIC_FIELDS =
  'fullName phone email role staffRoles branchIds sessionsValidFrom';

/** ERP logins: who works here, in which branch, doing what. */
@Injectable()
export class StaffService {
  constructor(
    @InjectModel(User.name) private readonly users: Model<UserDocument>,
    @InjectModel(Branch.name) private readonly branches: Model<BranchDocument>,
    @InjectModel(Technician.name)
    private readonly technicianModel: Model<TechnicianDocument>,
    private readonly auth: AuthService,
  ) {}

  list() {
    return this.users
      .find({ role: { $in: ['ADMIN', 'STAFF'] } })
      .select(PUBLIC_FIELDS)
      .sort({ role: 1, fullName: 1 })
      .lean()
      .exec();
  }

  listBranches() {
    return this.branches.find().sort({ name: 1 }).lean().exec();
  }

  async createBranch(dto: CreateBranchDto) {
    if (await this.branches.exists({ code: dto.code }))
      throw new ConflictException('A branch with this code exists');
    return this.branches.create(dto);
  }

  /** Names for pickers. Staff never get technicians' bank or ID details here. */
  technicians() {
    return this.technicianModel
      .find({}, { name: 1, phone: 1, employmentType: 1, isActive: 1 })
      .sort({ name: 1 })
      .lean()
      .exec();
  }

  private async access(dto: StaffAccessDto) {
    if (!dto.staffRoles.length)
      return { role: 'CUSTOMER', staffRoles: [], branchIds: [] };
    if (!dto.branchIds.length)
      throw new BadRequestException('Choose at least one branch');
    const branchIds = dto.branchIds.map((id) => new Types.ObjectId(id));
    const known = await this.branches.countDocuments({
      _id: { $in: branchIds },
    });
    if (known !== branchIds.length)
      throw new BadRequestException('Unknown branch');
    return { role: 'STAFF', staffRoles: dto.staffRoles, branchIds };
  }

  /** New login, or an existing customer account given ERP access. */
  async create(dto: CreateStaffDto) {
    if (!dto.staffRoles.length)
      throw new BadRequestException('Choose at least one role');
    const access = await this.access(dto);
    const existing = await this.users.findOne({ phone: dto.phone }).exec();
    if (existing && existing.role !== 'CUSTOMER')
      throw new ConflictException(
        `This phone already belongs to a ${existing.role.toLowerCase()} account`,
      );
    const fields = {
      ...access,
      ...(await this.password(dto.password)),
      fullName: dto.fullName.trim(),
    };
    const user = existing
      ? await this.users
          .findByIdAndUpdate(
            existing._id,
            { $set: fields },
            { returnDocument: 'after' },
          )
          .exec()
      : await this.users.create({ ...fields, phone: dto.phone });
    return this.find(String(user!._id));
  }

  async setAccess(id: string, dto: StaffAccessDto) {
    const user = await this.find(id);
    if (user.role !== 'STAFF')
      throw new BadRequestException(
        'Only staff logins have roles and branches',
      );
    await this.users
      .updateOne({ _id: user._id }, { $set: await this.access(dto) })
      .exec();
    return this.find(id);
  }

  /** Also signs the account out everywhere. */
  async setPassword(id: string, password: string) {
    const user = await this.find(id);
    if (user.role !== 'STAFF' && user.role !== 'ADMIN')
      throw new BadRequestException('Not a staff or admin account');
    await this.users
      .updateOne({ _id: user._id }, { $set: await this.password(password) })
      .exec();
    return this.find(id);
  }

  private async password(password: string) {
    if (password === this.auth.defaultCustomerPassword())
      throw new BadRequestException('Choose a different password');
    return {
      passwordHash: await bcrypt.hash(password, 10),
      // A token issued earlier (phone only, no password) must not gain access.
      sessionsValidFrom: new Date(Math.floor(Date.now() / 1000) * 1000),
    };
  }

  private async find(id: string) {
    const user = Types.ObjectId.isValid(id)
      ? await this.users.findById(id).select(PUBLIC_FIELDS).lean().exec()
      : null;
    if (!user) throw new NotFoundException('Account not found');
    return user;
  }
}
