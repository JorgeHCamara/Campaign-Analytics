/**
 * Campaign metrics calculation utilities
 */
import type { Campaign, CampaignMetrics } from '@/types/campaign'
import { formatPercentage } from './formatters'

/**
 * Calculate Click-Through Rate (CTR)
 * CTR = (Clicks / Impressions) * 100
 */
export function calculateCTR(campaign: Campaign): string {
  if (!campaign.impressions) return '—'
  const value = (campaign.clicks / campaign.impressions) * 100
  return formatPercentage(value)
}

/**
 * Calculate Advertising Cost of Sales (ACoS)
 * ACoS = (Spend / Sales) * 100
 */
export function calculateACoS(campaign: Campaign): string {
  const spend = Number(campaign.spend)
  const sales = Number(campaign.sales)
  if (!sales || isNaN(spend) || isNaN(sales)) return '—'
  const value = (spend / sales) * 100
  return formatPercentage(value)
}

/**
 * Conversion Rate (CVR) (ROAS)
 * CVR = (Units Sold / Clicks) * 100
 */
export function calculateCVR(campaign: Campaign): string {
  const unitsSold = Number(campaign.unitsSold)
  const clicks = Number(campaign.clicks)
  if (!clicks) return '—'
  const value = (unitsSold / clicks) * 100
  return formatPercentage(value)
}

/**
 * Calculate Return on Ad Spend (ROAS)
 * ROAS = Sales / Spend
 */
export function calculateROAS(campaign: Campaign): string {
  const spend = Number(campaign.spend)
  const sales = Number(campaign.sales)
  if (!spend || isNaN(spend) || isNaN(sales)) return '—'
  const value = sales / spend
  return value.toFixed(2)
}

/**
 * Calculate all metrics for a campaign
 */
export function calculateMetrics(campaign: Campaign): CampaignMetrics {
  return {
    ctr: calculateCTR(campaign),
    acos: calculateACoS(campaign),
    roas: calculateROAS(campaign),
  }
}
