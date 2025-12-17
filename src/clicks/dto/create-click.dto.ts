import { IsString, IsUUID } from 'class-validator';

export class CreateClickDto {
  @IsString()
  ip_address: string;

  @IsString()
  user_agent: string;

  @IsString()
  country: string;

  @IsUUID()
  url_id: string;
}
