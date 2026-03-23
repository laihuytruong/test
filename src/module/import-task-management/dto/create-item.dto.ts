import {
    IsArray,
    IsString,
    ValidateNested,
    IsISO8601,
    ArrayNotEmpty,
    IsEnum,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

function safeJSONParse(v: any) {
    if (typeof v === 'object' && v !== null) return v;
    if (typeof v === 'string') {
        try {
            return JSON.parse(v);
        } catch {
            return v;
        }
    }
    return v;
}

function toISO8601(v: any) {
    if (typeof v === 'string') return v;
    if (v instanceof Date) return v.toISOString();
    if (typeof v === 'number') return new Date(v).toISOString();
    return v;
}

export enum StatusImportEnum {
    UPLOADED = 'd0d5cdd2-8928-41c8-82b9-557e62cdb5e7',
    REGISTED = '97eddc51-57f9-4ea7-a74b-c0d03960a2ab',
    PROCESSING = '08a0f48d-c9a3-40ac-84fa-64d9977ce845',
    FAILED = '84ce85a4-3196-478d-a49b-d21dcb5d0211',
}

export class ItemDto {
    @IsString()
    UploadUser!: string;

    @IsArray()
    @ArrayNotEmpty()
    @IsString({ each: true })
    DataFile!: string[];

    @IsString()
    UserAttributeLookUp!: string;

    @Transform(({ value }) => toISO8601(value))
    @IsISO8601()
    UploadDate!: string;
}

export class CreateItemDto {
    @Transform(({ value }) => safeJSONParse(value))
    @ValidateNested()
    @Type(() => ItemDto)
    item!: ItemDto;
}
``