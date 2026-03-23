import { ListParamsDto } from "src/dto/list-params.dto";

export function stripUndefined<T extends Record<string, any>>(obj: T): Partial<T> {
    return Object.fromEntries(
        Object.entries(obj).filter(([, v]) => v !== undefined)
    ) as Partial<T>;
}

export function buildPayload(dto: ListParamsDto) {
    const payload = stripUndefined({
        per_page: dto.per_page,
        page: dto.page,

        conditions: dto.conditions,
        use_or_condition: dto.use_or_condition,

        sort_field_id: dto.sort_field_id,
        sort_order: dto.sort_order,
        sort_fields: dto.sort_fields,
    })
    return payload
}