import { Test, TestingModule } from '@nestjs/testing';
import { HexabaseService } from '../hexabase/hexabase.service';
import { FileService } from './file.service';
import * as XLSX from 'xlsx';

describe('FileService', () => {
  let fileService: FileService;
  let hexabaseService: HexabaseService;

  const mockHexabaseService = {
    getFile: jest.fn(),
    uploadFile: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FileService,
        {
          provide: HexabaseService,
          useValue: mockHexabaseService,
        },
      ],
    }).compile();

    fileService = module.get<FileService>(FileService);
    hexabaseService = module.get<HexabaseService>(HexabaseService);
    jest.clearAllMocks();
  });

  it('should map CSV to { columns, data }', async () => {
    const csv = [
      'TaskName,Description,TaskCode,ProjectCode,Project,Assign,StatusCode',
      '"t-588 KIT","Trong màn hình Tạo Guidance KIT, test","EMPOR07-747","EMPOR07","68c908120202835bc27a538f","64ef122c57923807c04666b8","69bccf9fc8b9d2360b08d653"',
      '"t-589 KIT","Test","EMPOR07-748","EMPOR06","68c908120202835bc27a5390","64ef122c57923807c04666bb","69bccfba9f73ddea4170e477"',
    ].join('\n');

    mockHexabaseService.getFile.mockResolvedValue(Buffer.from(csv, 'utf8'));

    const result = await fileService.getFile('token', 'file-id');

    expect(result).toEqual({
      columns: [
        'TaskName',
        'Description',
        'TaskCode',
        'ProjectCode',
        'Project',
        'Assign',
        'StatusCode',
      ],
      data: [
        {
          TaskName: 't-588 KIT',
          Description: 'Trong màn hình Tạo Guidance KIT, test',
          TaskCode: 'EMPOR07-747',
          ProjectCode: 'EMPOR07',
          Project: '68c908120202835bc27a538f',
          Assign: '64ef122c57923807c04666b8',
          StatusCode: '69bccf9fc8b9d2360b08d653',
        },
        {
          TaskName: 't-589 KIT',
          Description: 'Test',
          TaskCode: 'EMPOR07-748',
          ProjectCode: 'EMPOR06',
          Project: '68c908120202835bc27a5390',
          Assign: '64ef122c57923807c04666bb',
          StatusCode: '69bccfba9f73ddea4170e477',
        },
      ],
    });
  });

  it('should map XLSX to { columns, data }', async () => {
    const rows: any[][] = [
      ['TaskName', 'Description', 'TaskCode', 'ProjectCode', 'Project', 'Assign', 'StatusCode'],
      [
        't-588 KIT',
        'Trong màn hình Tạo Guidance KIT, test',
        'EMPOR07-747',
        'EMPOR07',
        '68c908120202835bc27a538f',
        '64ef122c57923807c04666b8',
        '69bccf9fc8b9d2360b08d653',
      ],
      [
        't-589 KIT',
        'Test',
        'EMPOR07-748',
        'EMPOR06',
        '68c908120202835bc27a5390',
        '64ef122c57923807c04666bb',
        '69bccfba9f73ddea4170e477',
      ],
    ];

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

    mockHexabaseService.getFile.mockResolvedValue(buf);

    const result = await fileService.getFile('token', 'file-id');

    expect(result.columns).toEqual(rows[0]);
    expect(result.data[0].TaskName).toBe('t-588 KIT');
    expect(result.data[1].TaskCode).toBe('EMPOR07-748');
  });
});

