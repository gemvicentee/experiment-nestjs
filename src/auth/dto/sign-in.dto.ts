import { IsString, IsNotEmpty, } from "class-validator"
import { ApiProperty } from "@nestjs/swagger"

export class SignInDto {
    @ApiProperty({ description: "The username of the user" })
    @IsString()
    @IsNotEmpty()
    readonly username: string;

    @ApiProperty({ description: "The password of the user" })
    @IsString()
    @IsNotEmpty()
    readonly password: string;

}