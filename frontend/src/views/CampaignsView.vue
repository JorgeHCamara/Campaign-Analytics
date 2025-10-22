<script setup lang="ts">
import { ref } from 'vue'
import CampaignsList from '@/components/CampaignsList.vue'
import AddCampaignModal from '@/components/AddCampaignModal.vue'
import { useCampaigns } from '@/composables/useCampaigns'
import type { CreateCampaignDto } from '@/types/campaign'
import { useToast } from 'vue-toastification'

const { fetchCampaigns, createCampaign } = useCampaigns()
const toast = useToast()

// Modal state
const isAddModalOpen = ref(false)

const openAddModal = () => {
  isAddModalOpen.value = true
}

const closeAddModal = () => {
  isAddModalOpen.value = false
}

const handleSaveCampaign = async (campaignData: CreateCampaignDto) => {
  try {
    await createCampaign(campaignData)
    
    // Close modal
    closeAddModal()
    
    // Show success toast
    toast.success('The new campaign was saved successfully', {
      timeout: 3000
    })
    
    // Refresh campaigns list
    await fetchCampaigns()
  } catch (error) {
    // Show error toast - modal stays open
    toast.error('An error occurred when trying to save new campaign', {
      timeout: 3000
    })
    console.error('Error saving campaign:', error)
  }
}
</script>

<template>
  <div class="campaigns-view">
    <!-- Page Header -->
    <header class="page-header">
      <div class="header-content">
        <div class="header-title">
          <h1>Campaign Analytics</h1>
          <p class="subtitle">Monitor and analyze your advertising campaigns</p>
        </div>
        <div class="header-actions">
          <button 
            class="btn btn-primary" 
            type="button" 
            @click="openAddModal"
          >
            <svg 
              class="btn-icon" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M12 4v16m8-8H4"
              />
            </svg>
            <span>Add Campaign</span>
          </button>
        </div>
      </div>
    </header>

    <CampaignsList />

    <AddCampaignModal 
      :open="isAddModalOpen"
      @close="closeAddModal"
      @save="handleSaveCampaign"
    />
  </div>
</template>

<style scoped>
.campaigns-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-6) var(--space-4);
}

/* Page Header */
.page-header {
  margin-bottom: var(--space-8);
}

.header-content {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
  flex-wrap: wrap;
}

.header-title h1 {
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  color: var(--text-primary);
  margin-bottom: var(--space-2);
  line-height: var(--leading-tight);
}

.subtitle {
  font-size: var(--text-base);
  color: var(--text-secondary);
}

.header-actions {
  display: flex;
  gap: var(--space-3);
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

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background-color: var(--color-primary);
  color: white;
  box-shadow: var(--shadow-sm);
}

.btn-primary:hover:not(:disabled) {
  background-color: var(--color-primary-hover);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.btn-primary:active:not(:disabled) {
  transform: translateY(0);
}

.btn-secondary {
  background-color: var(--color-gray-100);
  color: var(--color-gray-900);
  border: 1px solid var(--border-light);
}

.btn-secondary:hover:not(:disabled) {
  background-color: var(--color-gray-200);
  border-color: var(--color-gray-300);
}

.btn-icon {
  width: 18px;
  height: 18px;
}

@media (max-width: 768px) {
  .campaigns-view {
    padding: var(--space-4) var(--space-3);
  }

  .page-header {
    margin-bottom: var(--space-6);
  }

  .header-content {
    flex-direction: column;
    align-items: stretch;
  }

  .header-actions {
    flex-direction: column;
  }

  .header-title h1 {
    font-size: var(--text-2xl);
  }

  .btn {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .header-title h1 {
    font-size: var(--text-xl);
  }

  .subtitle {
    font-size: var(--text-sm);
  }
}
</style>
