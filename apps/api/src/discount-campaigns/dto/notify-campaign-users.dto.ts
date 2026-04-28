import { IsOptional, IsString } from 'class-validator';

export class NotifyCampaignUsersDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  message?: string;
}
