import { IsNotEmpty, IsString } from "class-validator";

export class LoginDto {
    @IsString()
    @IsNotEmpty()
    userCode: string

    @IsString()
    @IsNotEmpty()
    password: string
}