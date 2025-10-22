<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useCampaigns } from '@/composables/useCampaigns'
import { formatNumber, formatMoney } from '@/utils/formatters'
import CampaignMetricsModal from './CampaignMetricsModal.vue'
import EditCampaignModal from './EditCampaignModal.vue'
import type { Campaign, CreateCampaignDto } from '@/types/campaign'
import { calculateACoS } from '@/utils/metrics'
import { useToast } from 'vue-toastification'

const { campaigns, loading, error, fetchCampaigns, updateCampaign, deleteCampaign } = useCampaigns()
const toast = useToast()

const isModalOpen = ref(false)
const isEditModalOpen = ref(false)
const selectedCampaign = ref<Campaign | null>(null)

function openMetricsModal(campaign: Campaign) {
  selectedCampaign.value = campaign
  isModalOpen.value = true
}

function closeMetricsModal() {
  isModalOpen.value = false
  selectedCampaign.value = null
}

function openEditModal(campaign: Campaign) {
  selectedCampaign.value = campaign
  isEditModalOpen.value = true
}

function closeEditModal() {
  isEditModalOpen.value = false
  selectedCampaign.value = null
}

async function handleUpdateCampaign(id: number, campaignData: Partial<CreateCampaignDto>) {
  try {
    await updateCampaign(id, campaignData)
    
    closeEditModal()
    
    toast.success('Campaign updated successfully', {
      timeout: 3000
    })
    
    await fetchCampaigns()
  } catch (error) {
    toast.error('Failed to update campaign', {
      timeout: 3000
    })
    console.error('Error updating campaign:', error)
  }
}

async function handleDeleteCampaign(campaign: Campaign) {
  if (!confirm(`Are you sure you want to delete "${campaign.campaignName}"?`)) {
    return
  }

  try {
    await deleteCampaign(campaign.id)
    
    toast.success('Campaign deleted successfully', {
      timeout: 3000
    })
    
    await fetchCampaigns()
  } catch (error) {
    toast.error('Failed to delete campaign', {
      timeout: 3000
    })
    console.error('Error deleting campaign:', error)
  }
}

onMounted(() => {
  fetchCampaigns()
})
</script>

<template>
  <div class="campaigns-list">
    <!-- Error Alert -->
    <div v-if="error" class="alert alert-danger">
      <div class="alert-content">
        <svg class="alert-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            stroke-width="2" 
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <div>
          <strong class="alert-title">Failed to load campaigns</strong>
          <p class="alert-message">{{ error }}</p>
        </div>
      </div>
      <button class="btn btn-ghost btn-sm" type="button" @click="fetchCampaigns">
        Try again
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="loading && !error" class="card">
      <div class="skeleton-container">
        <div class="skeleton skeleton-title"></div>
        <div class="skeleton skeleton-row"></div>
        <div class="skeleton skeleton-row"></div>
        <div class="skeleton skeleton-row"></div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="!loading && campaigns.length === 0 && !error" class="empty-state">
      <svg class="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path 
          stroke-linecap="round" 
          stroke-linejoin="round" 
          stroke-width="2" 
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
      <h3 class="empty-title">No campaigns yet</h3>
      <p class="empty-message">
        Create your first campaign to see it appear here.
      </p>
    </div>

    <!-- Campaigns Table -->
    <div v-else-if="!loading && campaigns.length > 0" class="card">
      <div class="card-header">
        <h2 class="card-title">Active Campaigns</h2>
        <span class="badge">{{ campaigns.length }} {{ campaigns.length === 1 ? 'campaign' : 'campaigns' }}</span>
      </div>
      
      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th class="th-campaign">Campaign</th>
              <th class="th-number">Impressions</th>
              <th class="th-number">Clicks</th>
              <th class="th-number">Units Sold</th>
              <th class="th-number">Spend</th>
              <th class="th-number">Sales</th>
              <th class="th-date">ACoS</th>
              <th class="th-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr 
              v-for="campaign in campaigns" 
              :key="campaign.id"
              class="table-row"
            >
              <td class="td-campaign">
                <div class="campaign-name">{{ campaign.campaignName }}</div>
                <div class="campaign-id">ID: {{ campaign.id }}</div>
              </td>
              <td class="td-number">{{ formatNumber(campaign.impressions) }}</td>
              <td class="td-number">{{ formatNumber(campaign.clicks) }}</td>
              <td class="td-number">{{ formatNumber(campaign.unitsSold) }}</td>
              <td class="td-number td-spend">{{ formatMoney(campaign.spend) }}</td>
              <td class="td-number td-sales">{{ formatMoney(campaign.sales) }}</td>
              <td class="td-number">{{ calculateACoS(campaign) }}</td>
              <td class="td-actions">
                <div class="actions-buttons">
                  <button 
                    type="button" 
                    class="btn btn-icon btn-sm"
                    @click="openMetricsModal(campaign)"
                    title="View Details"
                  >
                    <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path 
                        stroke-linecap="round" 
                        stroke-linejoin="round" 
                        stroke-width="2" 
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                  </button>
                  <button 
                    type="button" 
                    class="btn btn-icon btn-sm btn-edit"
                    @click="openEditModal(campaign)"
                    title="Edit Campaign"
                  >
                    <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path 
                        stroke-linecap="round" 
                        stroke-linejoin="round" 
                        stroke-width="2" 
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                  </button>
                  <button 
                    type="button" 
                    class="btn btn-icon btn-sm btn-delete"
                    @click="handleDeleteCampaign(campaign)"
                    title="Delete Campaign"
                  >
                    <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path 
                        stroke-linecap="round" 
                        stroke-linejoin="round" 
                        stroke-width="2" 
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- Campaign Metrics Modal -->
  <CampaignMetricsModal 
    :open="isModalOpen"
    :campaign="selectedCampaign"
    @close="closeMetricsModal"
  />

  <!-- Edit Campaign Modal -->
  <EditCampaignModal 
    :open="isEditModalOpen"
    :campaign="selectedCampaign"
    @close="closeEditModal"
    @save="handleUpdateCampaign"
  />
</template>

<style scoped>
/* Alert */
.alert {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-4) var(--space-5);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-6);
}

.alert-danger {
  background-color: var(--color-danger-light);
  border: 1px solid var(--color-danger);
  color: var(--color-danger);
}

.alert-content {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  flex: 1;
}

.alert-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  margin-top: 2px;
}

.alert-title {
  display: block;
  font-weight: var(--font-semibold);
  margin-bottom: var(--space-1);
}

.alert-message {
  font-size: var(--text-sm);
  opacity: 0.9;
}

/* Buttons */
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
  white-space: nowrap;
}

.btn-ghost {
  background: transparent;
  color: var(--color-primary);
  border: none;
  padding: var(--space-2) var(--space-3);
}

.btn-ghost:hover:not(:disabled) {
  background-color: var(--color-primary-light);
}

.btn-sm {
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-xs);
}

/* Card */
.card {
  background: var(--bg-primary);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-5) var(--space-6);
  border-bottom: 1px solid var(--border-light);
}

.card-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
}

/* Badge */
.badge {
  display: inline-flex;
  align-items: center;
  padding: var(--space-1) var(--space-3);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-gray-700);
  background-color: var(--color-gray-100);
  border-radius: var(--radius-md);
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: var(--space-12) var(--space-6);
  background: var(--bg-primary);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
}

.empty-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--space-4);
  color: var(--color-gray-400);
}

.empty-title {
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.empty-message {
  font-size: var(--text-base);
  color: var(--text-secondary);
  max-width: 400px;
  margin: 0 auto;
}

/* Table */
.table-container {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
}

.table thead {
  background-color: var(--bg-secondary);
}

.table th {
  display: table-cell;
  justify-content: space-between;
  text-align: center;
  font-weight: var(--font-semibold);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
  padding: var(--space-3) var(--space-4);
  white-space: nowrap;
  border-bottom: 1px solid var(--border-light);
}

.th-actions {
  text-align: center;
  width: 150px;
}

.table tbody tr {
  transition: background-color var(--transition-fast);
}

.table tbody tr:hover {
  background-color: var(--bg-secondary);
}

.table td {
  display: table-cell;
  justify-content: space-around;
  padding: var(--space-3);
  border-bottom: 1px solid var(--border-light);
  font-size: var(--text-sm);
}

.table tbody tr:last-child td {
  border-bottom: none;
}

.td-campaign {
  text-align: center;
  font-weight: var(--font-medium);
}

.td-number {
  text-align: center;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}

.td-date {
  color: var(--text-secondary);
  text-align: center;
}

.td-spend {
  color: var(--color-danger);
  font-weight: var(--font-medium);
}

.td-sales {
  color: var(--color-success);
  font-weight: var(--font-medium);
}

.campaign-name {
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-1);
}

.campaign-id {
  font-size: var(--text-xs);
  color: var(--text-muted);
  font-family: var(--font-mono);
}

/* Metric Badges */
.metric-badge {
  display: inline-flex;
  padding: var(--space-1) var(--space-2);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
}

.metric-ctr {
  background-color: var(--color-primary-light);
  color: var(--color-primary);
}

.metric-acos {
  background-color: var(--color-warning-light);
  color: var(--color-warning);
}

/* Actions column and buttons */
.td-actions {
  text-align: center;
}

.actions-buttons {
  display: flex;
  gap: var(--space-2);
  justify-content: center;
  align-items: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  font-family: var(--font-sans);
  cursor: pointer;
  transition: all var(--transition-base);
  white-space: nowrap;
}

.btn-icon {
  padding: var(--space-2);
  background-color: var(--color-gray-100);
  color: var(--color-gray-900);
  border: 1px solid var(--border-light);
}

.btn-icon:hover {
  background-color: var(--color-gray-200);
  border-color: var(--color-gray-300);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.btn-edit {
  background-color: rgba(59, 130, 246, 0.1);
  color: var(--color-primary);
  border-color: rgba(59, 130, 246, 0.2);
}

.btn-edit:hover {
  background-color: rgba(59, 130, 246, 0.2);
  border-color: var(--color-primary);
}

.btn-delete {
  background-color: rgba(239, 68, 68, 0.1);
  color: var(--color-danger);
  border-color: rgba(239, 68, 68, 0.2);
}

.btn-delete:hover {
  background-color: rgba(239, 68, 68, 0.2);
  border-color: var(--color-danger);
}

.icon {
  width: 16px;
  height: 16px;
}

.btn-secondary {
  background-color: var(--color-gray-100);
  color: var(--color-gray-900);
  border: 1px solid var(--border-light);
}

.btn-secondary:hover {
  background-color: var(--color-gray-200);
  border-color: var(--color-gray-300);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.btn-secondary:active {
  transform: translateY(0);
}

.btn-sm {
  padding: var(--space-1) var(--space-3);
  font-size: var(--text-xs);
}

/* Skeleton Loading */
.skeleton-container {
  padding: var(--space-6);
}

.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-gray-200) 0%,
    var(--color-gray-100) 50%,
    var(--color-gray-200) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-md);
}

.skeleton-title {
  height: 24px;
  width: 40%;
  margin-bottom: var(--space-4);
}

.skeleton-row {
  height: 48px;
  margin-bottom: var(--space-3);
}

.skeleton-row:last-child {
  margin-bottom: 0;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* Responsive Design */
@media (max-width: 768px) {
  /* Stack table for mobile */
  .table thead {
    display: none;
  }

  .table tbody {
    display: block;
  }

  .table tbody tr {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-2) var(--space-3);
    padding: var(--space-4);
    border-bottom: 1px solid var(--border-light);
    margin-bottom: 0;
  }

  .table tbody tr:hover {
    background-color: transparent;
  }

  .table td {
    padding: var(--space-2) 0;
    border: none;
    text-align: left !important;
  }

  .table td::before {
    content: attr(data-label);
    display: block;
    font-size: var(--text-xs);
    font-weight: var(--font-medium);
    color: var(--text-muted);
    margin-bottom: var(--space-1);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .td-campaign {
    grid-column: 1 / -1;
  }

  .td-campaign::before {
    display: none;
  }

  .td-number {
    font-family: var(--font-sans);
  }

  .td-actions {
    grid-column: 1 / -1;
    text-align: center;
  }

  .td-actions::before {
    display: none;
  }

  .actions-buttons {
    justify-content: center;
  }

  .alert {
    flex-direction: column;
    align-items: stretch;
  }

  .alert-content {
    flex-direction: column;
  }
}
</style>
