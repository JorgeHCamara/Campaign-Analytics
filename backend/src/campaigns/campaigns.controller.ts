import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from "@nestjs/common";
import { CampaignsService } from "./campaigns.service";
import { Campaign } from "./entities/campaign.entity";
import { CreateCampaignDto } from "./dto/create-campaign.dto";
import { UpdateCampaignDto } from "./dto/update-campaign.dto";

@Controller("campaigns")
export class CampaignController {
  constructor(private readonly campaignService: CampaignsService) {}

  @Get()
  findAll(): Promise<Campaign[]> {
    return this.campaignService.findAll();
  }

  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number): Promise<Campaign | null> {
    return this.campaignService.findOne(id);
  }

  @Post()
  create(@Body() campaign: CreateCampaignDto): Promise<Campaign> {
    return this.campaignService.create(campaign);
  }

  @Put(":id")
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() campaign: UpdateCampaignDto,
  ): Promise<Campaign> {
    return this.campaignService.update(id, campaign);
  }

  @Delete(":id")
  remove(@Param("id", ParseIntPipe) id: number): Promise<void> {
    return this.campaignService.remove(id);
  }
}
