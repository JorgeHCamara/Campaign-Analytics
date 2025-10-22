<script setup lang="ts">
import Modal from '@/components/ui/Modal.vue'
import type { Campaign } from '@/types/campaign'
import { formatNumber, formatMoney } from '@/utils/formatters'
import { calculateCTR, calculateACoS, calculateROAS, calculateCVR } from '@/utils/metrics'

interface Props {
  open: boolean
  campaign: Campaign | null
}

defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()

</script>

<template>
  <Modal :open="open" :title="campaign?.campaignName || 'Campaign Details'" max-width="md" @close="emit('close')">
    <div v-if="campaign" class="metrics-content">
      <!-- Campaign Info -->
      <div class="campaign-info">
        <div class="info-item">
          <span class="info-label">Campaign ID</span>
          <span class="info-value campaign-id">{{ campaign.id }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Units Sold</span>
          <span class="info-value">{{ formatNumber(campaign.unitsSold) }}</span>
        </div>
      </div>

      <!-- Basic Metrics -->
      <div class="section">
        <h3 class="section-title">Performance Metrics</h3>
        <div class="metrics-grid">
          <div class="metric-card">
            <div class="metric-label">Impressions</div>
            <div class="metric-value">{{ formatNumber(campaign.impressions) }}</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Clicks</div>
            <div class="metric-value">{{ formatNumber(campaign.clicks) }}</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Spend</div>
            <div class="metric-value metric-spend">{{ formatMoney(campaign.spend) }}</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Sales</div>
            <div class="metric-value metric-sales">{{ formatMoney(campaign.sales) }}</div>
          </div>
        </div>
      </div>

      <!-- Calculated Metrics -->
      <div class="section">
        <h3 class="section-title">Calculated Metrics</h3>
        <div class="calculated-metrics">
          <div class="calculated-metric">
            <div class="calculated-icon ctr-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path 
                  stroke-linecap="round" 
                  stroke-linejoin="round" 
                  stroke-width="2" 
                  d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
                />
              </svg>
            </div>
            <div class="calculated-content">
              <div class="calculated-label">Click-Through Rate (CTR)</div>
              <div class="calculated-value ctr-value">{{ calculateCTR(campaign) }}</div>
              <div class="calculated-desc">Clicks ÷ Impressions × 100</div>
            </div>
          </div>

          <div class="calculated-metric">
            <div class="calculated-icon acos-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path 
                  stroke-linecap="round" 
                  stroke-linejoin="round" 
                  stroke-width="2" 
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div class="calculated-content">
              <div class="calculated-label">Advertising Cost of Sales (ACoS)</div>
              <div class="calculated-value acos-value">{{ calculateACoS(campaign) }}</div>
              <div class="calculated-desc">Spend ÷ Sales × 100</div>
            </div>
          </div>

          <div class="calculated-metric">
            <div class="calculated-icon roas-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path 
                  stroke-linecap="round" 
                  stroke-linejoin="round" 
                  stroke-width="2" 
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <div class="calculated-content">
              <div class="calculated-label">Return on Ad Spend (ROAS)</div>
              <div class="calculated-value roas-value">{{ calculateROAS(campaign) }}</div>
              <div class="calculated-desc">Sales ÷ Spend</div>
            </div>
          </div>

          <div class="calculated-metric">
            <div class="calculated-icon cvr-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path 
                  stroke-linecap="round" 
                  stroke-linejoin="round" 
                  stroke-width="2" 
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div class="calculated-content">
              <div class="calculated-label">Conversion Rate (CVR)</div>
              <div class="calculated-value cvr-value">{{ calculateCVR(campaign) }}</div>
              <div class="calculated-desc">Units Sold ÷ Clicks × 100</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <button type="button" class="btn btn-primary" @click="emit('close')">
        Close
      </button>
    </template>
  </Modal>
</template>

<style scoped>
.metrics-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

/* Campaign Info */
.campaign-info {
  display: flex;
  gap: var(--space-6);
  padding: var(--space-4);
  background-color: var(--bg-secondary);
  border-radius: var(--radius-md);
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.info-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-value {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
}

.campaign-id {
  font-family: var(--font-mono);
  color: var(--color-primary);
}

/* Section */
.section {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.section-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  margin: 0;
}

/* Metrics Grid */
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
}

.metric-card {
  padding: var(--space-4);
  background-color: var(--bg-secondary);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
}

.metric-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--text-secondary);
  margin-bottom: var(--space-2);
}

.metric-value {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--text-primary);
  font-family: var(--font-mono);
}

.metric-spend {
  color: var(--color-danger);
}

.metric-sales {
  color: var(--color-success);
}

/* Calculated Metrics */
.calculated-metrics {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.calculated-metric {
  display: flex;
  align-items: flex-start;
  gap: var(--space-4);
  padding: var(--space-5);
  background-color: var(--bg-secondary);
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
  transition: all var(--transition-base);
}

.calculated-metric:hover {
  border-color: var(--border-medium);
  box-shadow: var(--shadow-sm);
}

.calculated-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.calculated-icon svg {
  width: 24px;
  height: 24px;
}

.ctr-icon {
  background-color: var(--color-primary-light);
  color: var(--color-primary);
}

.acos-icon {
  background-color: var(--color-warning-light);
  color: var(--color-warning);
}

.roas-icon {
  background-color: var(--color-success-light);
  color: var(--color-success);
}

.cvr-icon {
  background-color: rgba(139, 92, 246, 0.1);
  color: rgb(139, 92, 246);
}

.calculated-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.calculated-label {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
}

.calculated-value {
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  font-family: var(--font-mono);
}

.ctr-value {
  color: var(--color-primary);
}

.acos-value {
  color: var(--color-warning);
}

.roas-value {
  color: var(--color-success);
}

.cvr-value {
  color: rgb(139, 92, 246);
}

.calculated-desc {
  font-size: var(--text-xs);
  color: var(--text-muted);
  font-style: italic;
}

/* Button */
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-5);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  font-family: var(--font-sans);
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  cursor: pointer;
  transition: all var(--transition-base);
}

.btn-primary {
  background-color: var(--color-primary);
  color: white;
  box-shadow: var(--shadow-sm);
}

.btn-primary:hover {
  background-color: var(--color-primary-hover);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

/* Responsive */
@media (max-width: 640px) {
  .campaign-info {
    flex-direction: column;
    gap: var(--space-3);
  }

  .metrics-grid {
    grid-template-columns: 1fr;
  }

  .calculated-metric {
    flex-direction: column;
    text-align: center;
  }

  .calculated-icon {
    margin: 0 auto;
  }

  .calculated-value {
    font-size: var(--text-2xl);
  }
}
</style>
