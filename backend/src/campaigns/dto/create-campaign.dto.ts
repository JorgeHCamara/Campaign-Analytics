import { ApiProperty } from "@nestjs/swagger";
import {
  IsString,
  IsNumber,
  IsDateString,
  IsNotEmpty,
  Min,
} from "class-validator";

export class CreateCampaignDto {
  @ApiProperty({ example: "Summer Deals" })
  @IsString()
  @IsNotEmpty()
  campaignName: string;

  @ApiProperty({ example: "2025-07-01" })
  @IsDateString()
  @IsNotEmpty()
  date: Date;

  @ApiProperty({ example: 12000 })
  @IsNumber()
  @Min(0)
  impressions: number;

  @ApiProperty({ example: 300 })
  @IsNumber()
  @Min(0)
  clicks: number;

  @ApiProperty({ example: 150 })
  @IsNumber()
  @Min(0)
  unitsSold: number;

  @ApiProperty({ example: 250.75 })
  @IsNumber()
  @Min(0)
  spend: number;

  @ApiProperty({ example: 900.5 })
  @IsNumber()
  @Min(0)
  sales: number;
}
