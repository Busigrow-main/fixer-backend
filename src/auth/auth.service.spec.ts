import { BadRequestException, UnauthorizedException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';
import { EmailOtpService } from './email-otp.service';
import { UsersService } from '../users/users.service';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: jest.Mocked<
    Pick<UsersService, 'findOneByPhone' | 'create' | 'createOrFindByPhone'>
  >;

  beforeEach(async () => {
    usersService = {
      findOneByPhone: jest.fn(),
      create: jest.fn(),
      createOrFindByPhone: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersService },
        {
          provide: JwtService,
          useValue: { sign: jest.fn().mockReturnValue('jwt-token') },
        },
        {
          provide: EmailOtpService,
          useValue: { sendOtp: jest.fn(), verifyOtp: jest.fn() },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('normalizes phone to last 10 digits', () => {
    expect(service.normalizePhone('+91 98765 43210')).toBe('9876543210');
  });

  it('quickLogin creates a new customer when phone is unknown', async () => {
    usersService.findOneByPhone.mockResolvedValue(null);
    usersService.createOrFindByPhone.mockResolvedValue({
      _id: 'user1',
      phone: '9876543210',
      role: 'CUSTOMER',
      toObject: () => ({ _id: 'user1', phone: '9876543210', role: 'CUSTOMER' }),
    } as any);

    const result = await service.quickLogin('9876543210', 'Alex');

    expect(usersService.createOrFindByPhone).toHaveBeenCalled();
    expect(result.access_token).toBe('jwt-token');
  });

  it('quickLogin returns token for existing user', async () => {
    usersService.findOneByPhone.mockResolvedValue({
      _id: 'user1',
      phone: '9876543210',
      role: 'CUSTOMER',
      fullName: 'Alex',
      save: jest.fn(),
      toObject: () => ({
        _id: 'user1',
        phone: '9876543210',
        role: 'CUSTOMER',
        fullName: 'Alex',
      }),
    } as any);

    const result = await service.quickLogin('9876543210');

    expect(usersService.createOrFindByPhone).not.toHaveBeenCalled();
    expect(result.access_token).toBe('jwt-token');
  });

  it('validateUser accepts the default customer password', async () => {
    const hash = await bcrypt.hash('fixxer123', 10);
    usersService.findOneByPhone.mockResolvedValue({
      passwordHash: hash,
      phone: '9876543210',
      role: 'CUSTOMER',
      toObject: () => ({ phone: '9876543210', role: 'CUSTOMER' }),
    } as any);

    const user = await service.validateUser('9876543210', 'fixxer123');
    expect(user?.phone).toBe('9876543210');
  });

  it('quickLogin rejects invalid phone', async () => {
    await expect(service.quickLogin('123')).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });

  describe.each([
    ['admin', { role: 'ADMIN' }],
    ['ERP staff', { role: 'STAFF', staffRoles: ['FINANCE'] }],
  ])('customer shortcuts never open an %s account', (_name, access) => {
    const account = async (password: string) =>
      ({
        _id: 'staff1',
        phone: '9876543210',
        passwordHash: await bcrypt.hash(password, 4),
        ...access,
        save: jest.fn(),
        toObject: () => ({ _id: 'staff1', ...access }),
      }) as any;

    it('refuses phone-only sign-in', async () => {
      usersService.findOneByPhone.mockResolvedValue(await account('own-pass'));
      await expect(service.quickLogin('9876543210')).rejects.toBeInstanceOf(
        UnauthorizedException,
      );
    });

    it('refuses the shared default password but accepts their own', async () => {
      usersService.findOneByPhone.mockResolvedValue(await account('own-pass'));
      expect(await service.validateUser('9876543210', 'fixxer123')).toBeNull();
      expect(
        await service.validateUser('9876543210', 'own-pass'),
      ).not.toBeNull();
    });

    it('refuses to link a stranger email by phone number', async () => {
      const existing = await account('own-pass');
      usersService.findOneByPhone.mockResolvedValue(existing);
      (usersService as any).findOneByEmail = jest.fn().mockResolvedValue(null);
      (service as any).emailOtpService.verifyOtp.mockResolvedValue(true);
      await expect(
        service.verifyEmailOtp('x@example.com', '123456', {
          phone: '9876543210',
        }),
      ).rejects.toBeInstanceOf(UnauthorizedException);
      expect(existing.save).not.toHaveBeenCalled();
    });
  });
});
