import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Campaign } from "./entities/campaign.entity";
import { CampaignsService } from "./campaigns.service";
import { CampaignController } from "./campaigns.controller";

@Module({
  imports: [TypeOrmModule.forFeature([Campaign])],
  controllers: [CampaignController],
  providers: [CampaignsService],
})
export class CampaignsModule {}
