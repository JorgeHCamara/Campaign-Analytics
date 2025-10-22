/**
 * Campaigns API composable
 * Encapsulates data fetching, state management, and error handling for campaigns
 */
import { ref } from 'vue'
import type { Campaign, CreateCampaignDto } from '@/types/campaign'
import { campaignsService } from '@/services/campaigns.service'
import { ApiError } from '@/services/api'

// Shared state across all component instances
const campaigns = ref<Campaign[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

export function useCampaigns() {
  async function fetchCampaigns() {
    loading.value = true
    error.value = null
    
    try {
      const data = await campaignsService.getAll()
      campaigns.value = data ? data : []
    } catch (e: unknown) {
      const errorMessage = e instanceof ApiError 
        ? e.message 
        : e instanceof Error 
        ? e.message 
        : 'Failed to load campaigns'
      error.value = errorMessage
      console.error('Error fetching campaigns:', e)
    } finally {
      loading.value = false
    }
  }

  async function createCampaign(campaignData: CreateCampaignDto): Promise<Campaign> {
    loading.value = true
    error.value = null
    
    try {
      const data = await campaignsService.create(campaignData)
      return data
    } catch (e: unknown) {
      const errorMessage = e instanceof ApiError 
        ? e.message 
        : e instanceof Error 
        ? e.message 
        : 'Failed to create campaign'
      error.value = errorMessage
      console.error('Error creating campaign:', e)
      throw e
    } finally {
      loading.value = false
    }
  }

  async function updateCampaign(id: number, campaignData: Partial<CreateCampaignDto>): Promise<Campaign> {
    loading.value = true
    error.value = null
    
    try {
      const data = await campaignsService.update(id, campaignData)
      return data
    } catch (e: unknown) {
      const errorMessage = e instanceof ApiError 
        ? e.message 
        : e instanceof Error 
        ? e.message 
        : 'Failed to update campaign'
      error.value = errorMessage
      console.error('Error updating campaign:', e)
      throw e
    } finally {
      loading.value = false
    }
  }

  async function deleteCampaign(id: number): Promise<void> {
    loading.value = true
    error.value = null
    
    try {
      await campaignsService.delete(id)
    } catch (e: unknown) {
      const errorMessage = e instanceof ApiError 
        ? e.message 
        : e instanceof Error 
        ? e.message 
        : 'Failed to delete campaign'
      error.value = errorMessage
      console.error('Error deleting campaign:', e)
      throw e
    } finally {
      loading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    campaigns,
    loading,
    error,
    fetchCampaigns,
    createCampaign,
    updateCampaign,
    deleteCampaign,
    clearError,
  }
}
