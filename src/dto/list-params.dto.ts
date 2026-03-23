import {
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

function toBool(v: any) {
  if (typeof v === 'boolean') return v;
  if (typeof v === 'string') return v.toLowerCase() === 'true';
  return false;
}

function safeJSONParse(v: any) {
  if (typeof v === 'object') return v;
  if (typeof v === 'string') {
    try { return JSON.parse(v); } catch { return v; }
  }
  return v;
}

class SortFieldDto {
  @IsString()
  id!: string;

  @IsOptional()
  @IsIn(['asc', 'desc'])
  order?: 'asc' | 'desc' = 'asc';
}

export class ListParamsDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  per_page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Transform(({ value }) => safeJSONParse(value))
  @IsArray()
  conditions?: any[];

  @IsOptional()
  @Transform(({ value }) => toBool(value))
  @IsBoolean()
  use_or_condition?: boolean;

  @IsOptional()
  @IsString()
  sort_field_id?: string;

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sort_order?: 'asc' | 'desc';

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SortFieldDto)
  sort_fields?: SortFieldDto[];
}