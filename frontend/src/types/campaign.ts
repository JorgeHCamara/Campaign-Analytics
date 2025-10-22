/**
 * Campaign domain model
 * Represents advertising campaign data from the backend API
 */
export interface Campaign {
  id: number
  campaignName: string
  date: string
  impressions: number
  clicks: number
  unitsSold: number
  spend: number | string
  sales: number | string
}

/**
 * DTO for creating a new campaign
 */
export interface CreateCampaignDto {
  campaignName: string
  date: string
  impressions: number
  clicks: number
  unitsSold: number
  spend: number
  sales: number
}

/**
 * Computed metrics derived from campaign data
 */
export interface CampaignMetrics {
  ctr: string // Click-through rate
  acos: string // Advertising cost of sales
  roas: string // Return on ad spend
}
