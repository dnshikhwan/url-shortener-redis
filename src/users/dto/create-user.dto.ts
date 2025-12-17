import { IsString, IsStrongPassword, Length } from "class-validator"

export class CreateUserDto {
  @IsString()
  username: string

  @IsString()
  @Length(8, 20)
  @IsStrongPassword({
    minLength: 8,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 1
  })
  password: string
}
