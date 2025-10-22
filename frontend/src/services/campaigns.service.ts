import { apiClient } from './api'
import type { Campaign, CreateCampaignDto } from '@/types/campaign'

export const campaignsService = {

  async getAll(): Promise<Campaign[]> {
    return apiClient.get<Campaign[]>('/campaigns')
  },

  async getById(id: number): Promise<Campaign> {
    return apiClient.get<Campaign>(`/campaigns/${id}`)
  },

  async create(data: CreateCampaignDto): Promise<Campaign> {
    return apiClient.post<Campaign>('/campaigns', data)
  },

  async update(id: number, data: Partial<CreateCampaignDto>): Promise<Campaign> {
    return apiClient.put<Campaign>(`/campaigns/${id}`, data)
  },

  async delete(id: number): Promise<void> {
    return apiClient.delete<void>(`/campaigns/${id}`)
  },
}
