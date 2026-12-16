import { AdminService } from './admin.service';

function makeService(): AdminService {
  const stub: any = {};
  return new AdminService(stub, stub, stub, stub, stub);
}

describe('AdminService bulk import GST metadata', () => {
  it('carries verified HSN and GST rate from sheet columns', () => {
    const { valid, errors } = makeService().validateAndTransformRows([
      {
        partNumber: 'PN-1',
        name: 'Voltas Remote Controller',
        price: '789',
        'HSN Code': '8526',
        'GST Rate': '18%',
      },
      {
        partNumber: 'PN-2',
        name: 'Generic Part Without GST Columns',
        price: '100',
      },
      {
        partNumber: 'PN-3',
        name: 'Part With Out-Of-Range GST',
        price: '100',
        hsnCode: ' 8415 ',
        gstRatePercent: '999',
      },
    ]);

    expect(errors).toEqual([]);
    expect(valid[0]).toMatchObject({ gstRatePercent: 18, hsnCode: '8526' });
    expect(valid[1]).not.toHaveProperty('gstRatePercent');
    expect(valid[1]).not.toHaveProperty('hsnCode');
    expect(valid[2].hsnCode).toBe('8415');
    expect(valid[2]).not.toHaveProperty('gstRatePercent');
  });
});
