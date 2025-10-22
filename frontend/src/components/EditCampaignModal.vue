<script setup lang="ts">
import { ref, watch } from 'vue'
import Modal from '@/components/ui/Modal.vue'
import type { Campaign, CreateCampaignDto } from '@/types/campaign'

interface Props {
  open: boolean
  campaign: Campaign | null
}

interface Emits {
  (e: 'close'): void
  (e: 'save', id: number, campaign: Partial<CreateCampaignDto>): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Form state
const formData = ref<CreateCampaignDto>({
  campaignName: '',
  date: '',
  impressions: 0,
  clicks: 0,
  unitsSold: 0,
  spend: 0,
  sales: 0
})

// Form validation
const errors = ref<Record<string, string>>({})
const isSubmitting = ref(false)

// Load campaign data when modal opens
watch(() => props.campaign, (campaign) => {
  if (campaign) {
    formData.value = {
      campaignName: campaign.campaignName,
      date: campaign.date,
      impressions: campaign.impressions,
      clicks: campaign.clicks,
      unitsSold: campaign.unitsSold,
      spend: Number(campaign.spend),
      sales: Number(campaign.sales)
    }
  }
}, { immediate: true })

// Reset form when modal closes
watch(() => props.open, (isOpen) => {
  if (!isOpen) {
    errors.value = {}
    isSubmitting.value = false
  }
})

const validateForm = (): boolean => {
  errors.value = {}

  if (!formData.value.campaignName.trim()) {
    errors.value.campaignName = 'Campaign name is required'
  }

  if (!formData.value.date) {
    errors.value.date = 'Date is required'
  }

  if (formData.value.impressions < 0) {
    errors.value.impressions = 'Impressions must be positive'
  }

  if (formData.value.clicks < 0) {
    errors.value.clicks = 'Clicks must be positive'
  }

  if (formData.value.unitsSold < 0) {
    errors.value.unitsSold = 'Units sold must be positive'
  }

  if (formData.value.spend < 0) {
    errors.value.spend = 'Spend must be positive'
  }

  if (formData.value.sales < 0) {
    errors.value.sales = 'Sales must be positive'
  }

  return Object.keys(errors.value).length === 0
}

const handleCancel = () => {
  emit('close')
}

const handleSave = async () => {
  if (!validateForm() || !props.campaign) {
    return
  }

  isSubmitting.value = true
  emit('save', props.campaign.id, formData.value)
}
</script>

<template>
  <Modal 
    :open="open" 
    title="Edit Campaign"
    max-width="lg"
    @close="handleCancel"
  >
    <form @submit.prevent="handleSave" class="campaign-form">
      <!-- Campaign Name -->
      <div class="form-group">
        <label for="campaignName" class="form-label">
          Campaign Name <span class="required">*</span>
        </label>
        <input
          id="campaignName"
          v-model="formData.campaignName"
          type="text"
          class="form-input"
          :class="{ 'has-error': errors.campaignName }"
          placeholder="Enter campaign name"
          :disabled="isSubmitting"
        />
        <span v-if="errors.campaignName" class="error-message">
          {{ errors.campaignName }}
        </span>
      </div>

      <!-- Date -->
      <div class="form-group">
        <label for="date" class="form-label">
          Date <span class="required">*</span>
        </label>
        <input
          id="date"
          v-model="formData.date"
          type="date"
          class="form-input"
          :class="{ 'has-error': errors.date }"
          :disabled="isSubmitting"
        />
        <span v-if="errors.date" class="error-message">
          {{ errors.date }}
        </span>
      </div>

      <!-- Impressions and Clicks Row -->
      <div class="form-row">
        <div class="form-group">
          <label for="impressions" class="form-label">
            Impressions <span class="required">*</span>
          </label>
          <input
            id="impressions"
            v-model.number="formData.impressions"
            type="number"
            min="0"
            class="form-input"
            :class="{ 'has-error': errors.impressions }"
            placeholder="0"
            :disabled="isSubmitting"
          />
          <span v-if="errors.impressions" class="error-message">
            {{ errors.impressions }}
          </span>
        </div>

        <div class="form-group">
          <label for="clicks" class="form-label">
            Clicks <span class="required">*</span>
          </label>
          <input
            id="clicks"
            v-model.number="formData.clicks"
            type="number"
            min="0"
            class="form-input"
            :class="{ 'has-error': errors.clicks }"
            placeholder="0"
            :disabled="isSubmitting"
          />
          <span v-if="errors.clicks" class="error-message">
            {{ errors.clicks }}
          </span>
        </div>
      </div>

      <!-- Units Sold -->
      <div class="form-group">
        <label for="unitsSold" class="form-label">
          Units Sold <span class="required">*</span>
        </label>
        <input
          id="unitsSold"
          v-model.number="formData.unitsSold"
          type="number"
          min="0"
          class="form-input"
          :class="{ 'has-error': errors.unitsSold }"
          placeholder="0"
          :disabled="isSubmitting"
        />
        <span v-if="errors.unitsSold" class="error-message">
          {{ errors.unitsSold }}
        </span>
      </div>

      <!-- Spend and Sales Row -->
      <div class="form-row">
        <div class="form-group">
          <label for="spend" class="form-label">
            Spend ($) <span class="required">*</span>
          </label>
          <input
            id="spend"
            v-model.number="formData.spend"
            type="number"
            min="0"
            step="0.01"
            class="form-input"
            :class="{ 'has-error': errors.spend }"
            placeholder="0.00"
            :disabled="isSubmitting"
          />
          <span v-if="errors.spend" class="error-message">
            {{ errors.spend }}
          </span>
        </div>

        <div class="form-group">
          <label for="sales" class="form-label">
            Sales ($) <span class="required">*</span>
          </label>
          <input
            id="sales"
            v-model.number="formData.sales"
            type="number"
            min="0"
            step="0.01"
            class="form-input"
            :class="{ 'has-error': errors.sales }"
            placeholder="0.00"
            :disabled="isSubmitting"
          />
          <span v-if="errors.sales" class="error-message">
            {{ errors.sales }}
          </span>
        </div>
      </div>

      <!-- Form Actions -->
      <div class="form-actions">
        <button 
          type="button" 
          class="btn btn-secondary"
          @click="handleCancel"
          :disabled="isSubmitting"
        >
          Cancel
        </button>
        <button 
          type="submit" 
          class="btn btn-primary"
          :disabled="isSubmitting"
        >
          <span v-if="isSubmitting" class="spinner"></span>
          <span>{{ isSubmitting ? 'Saving...' : 'Save Changes' }}</span>
        </button>
      </div>
    </form>
  </Modal>
</template>

<style scoped>
.campaign-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  padding: var(--space-2);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.form-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--text-primary);
}

.required {
  color: var(--color-danger);
}

.form-input {
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  font-family: var(--font-sans);
  color: var(--text-primary);
  background-color: var(--color-white);
  transition: all var(--transition-base);
}

.form-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-input:disabled {
  background-color: var(--color-gray-50);
  cursor: not-allowed;
  opacity: 0.6;
}

.form-input.has-error {
  border-color: var(--color-danger);
}

.form-input.has-error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.error-message {
  font-size: var(--text-xs);
  color: var(--color-danger);
  margin-top: calc(var(--space-1) * -1);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border-light);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-5);
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  font-family: var(--font-sans);
  cursor: pointer;
  transition: all var(--transition-base);
  white-space: nowrap;
  min-width: 100px;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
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

.btn-primary {
  background-color: var(--color-primary);
  color: var(--color-white);
  box-shadow: var(--shadow-sm);
}

.btn-primary:hover:not(:disabled) {
  background-color: var(--color-primary-dark);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.btn-primary:active:not(:disabled) {
  transform: translateY(0);
}

.spinner {
  width: 14px;
  height: 14px;
  border: 2px solid var(--color-white);
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Responsive Design */
@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .btn {
    width: 100%;
  }
}
</style>
