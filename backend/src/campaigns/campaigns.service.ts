import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Campaign } from "./entities/campaign.entity";
import { CreateCampaignDto } from "./dto/create-campaign.dto";
import { UpdateCampaignDto } from "./dto/update-campaign.dto";

@Injectable()
export class CampaignsService {
  constructor(
    @InjectRepository(Campaign)
    private readonly campaignRepository: Repository<Campaign>,
  ) {}

  findAll(): Promise<Campaign[]> {
    return this.campaignRepository.find({ order: { id: "ASC" } });
  }

  findOne(id: number): Promise<Campaign | null> {
    return this.campaignRepository.findOneBy({ id });
  }

  async create(dto: CreateCampaignDto): Promise<Campaign> {
    const newCampaign = this.campaignRepository.create(dto);
    return this.campaignRepository.save(newCampaign);
  }

  async update(id: number, dto: UpdateCampaignDto): Promise<Campaign> {
    const campaign = await this.campaignRepository.findOneBy({ id });

    if (!campaign) {
      throw new NotFoundException(`Campaign with ID ${id} not found`);
    }

    Object.assign(campaign, dto);
    return this.campaignRepository.save(campaign);
  }

  async remove(id: number): Promise<void> {
    if (!(await this.campaignRepository.findOneBy({ id }))) {
      throw new NotFoundException(`Campaign with ID ${id} not found`);
    }

    await this.campaignRepository.delete(id);
  }
}
