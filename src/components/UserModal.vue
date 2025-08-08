<template>
  <el-dialog
    :model-value="true"
    :title="mode === 'add' ? 'Add New User' : 'Edit User'"
    width="900px"
    :close-on-click-modal="false"
    :close-on-press-escape="true"
    destroy-on-close
    @close="closeModal"
    class="modal-overlay"
  >
    <div class="modal-content">
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="120px"
        label-position="left"
        class="user-form"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <div class="form-group">
              <el-form-item label="Full Name" prop="name" required>
                <el-input
                  v-model="formData.name"
                  placeholder="Enter full name"
                  :prefix-icon="User"
                  clearable
                  class="form-input"
                />
              </el-form-item>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="form-group">
              <el-form-item label="Username" prop="username" required>
                <el-input
                  v-model="formData.username"
                  placeholder="Enter username"
                  :prefix-icon="Avatar"
                  clearable
                  class="form-input"
                />
              </el-form-item>
            </div>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <div class="form-group">
              <el-form-item label="Email Address" prop="email" required>
                <el-input
                  v-model="formData.email"
                  type="email"
                  placeholder="Enter email address"
                  :prefix-icon="Message"
                  clearable
                  class="form-input"
                />
              </el-form-item>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="form-group">
              <el-form-item label="Phone Number" prop="phone">
                <el-input
                  v-model="formData.phone"
                  placeholder="Enter phone number"
                  :prefix-icon="Phone"
                  clearable
                  class="form-input"
                />
              </el-form-item>
            </div>
          </el-col>
        </el-row>

        <el-divider content-position="left">
          <el-icon><Location /></el-icon>
          <span style="margin-left: 8px;">Address Information</span>
        </el-divider>

        <el-row :gutter="20">
          <el-col :span="12">
            <div class="form-group">
              <el-form-item label="Street Address" prop="address.street">
                <el-input
                  v-model="formData.address.street"
                  placeholder="Enter street address"
                  :prefix-icon="OfficeBuilding"
                  clearable
                  class="form-input"
                />
              </el-form-item>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="form-group">
              <el-form-item label="City" prop="address.city">
                <el-input
                  v-model="formData.address.city"
                  placeholder="Enter city"
                  :prefix-icon="OfficeBuilding"
                  clearable
                  class="form-input"
                />
              </el-form-item>
            </div>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <div class="form-group">
              <el-form-item label="Suite/Apt" prop="address.suite">
                <el-input
                  v-model="formData.address.suite"
                  placeholder="Enter suite or apartment"
                  clearable
                  class="form-input"
                />
              </el-form-item>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="form-group">
              <el-form-item label="ZIP Code" prop="address.zipcode">
                <el-input
                  v-model="formData.address.zipcode"
                  placeholder="Enter ZIP code"
                  clearable
                  class="form-input"
                />
              </el-form-item>
            </div>
          </el-col>
        </el-row>

        <el-divider content-position="left">
          <el-icon><Link /></el-icon>
          <span style="margin-left: 8px;">Additional Information</span>
        </el-divider>

        <el-row :gutter="20">
          <el-col :span="12">
            <div class="form-group">
              <el-form-item label="Website" prop="website">
                <el-input
                  v-model="formData.website"
                  placeholder="Enter website URL"
                  :prefix-icon="Link"
                  clearable
                  class="form-input"
                />
              </el-form-item>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="form-group">
              <el-form-item label="Company" prop="company.name">
                <el-input
                  v-model="formData.company.name"
                  placeholder="Enter company name"
                  :prefix-icon="OfficeBuilding"
                  clearable
                  class="form-input"
                />
              </el-form-item>
            </div>
          </el-col>
        </el-row>
      </el-form>
    </div>

    <template #footer>
      <div class="form-actions">
        <el-button
          size="large"
          @click="closeModal"
          class="cancel-btn"
          :icon="Close"
        >
          Cancel
        </el-button>
        <el-button
          type="primary"
          size="large"
          @click="handleSubmit"
          :loading="isSubmitting"
          :icon="mode === 'add' ? Plus : Edit"
          class="save-btn"
        >
          {{ mode === 'add' ? 'Create User' : 'Update User' }}
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { FormInstance } from 'element-plus'
import type { Users } from '@/types/User'
import {
  Avatar,
  Message,
  Location,
  OfficeBuilding,
  Link,
  Phone,
  Close,
  Plus,
  Edit,
  User
} from '@element-plus/icons-vue'

// Props and Emits
interface Props {
  user?: Users | null
  mode: 'add' | 'edit'
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'save', userData: Partial<Users>): void
  (e: 'close'): void
}>()

const formRef = ref<FormInstance>()
const isSubmitting = ref(false)

const formData = ref({
  id: undefined,
  name: '',
  username: '',
  email: '',
  address: {
    street: '',
    suite: '',
    city: '',
    zipcode: '',
    geo: {
      lat: '',
      lng: ''
    }
  },
  phone: '',
  website: '',
  company: {
    name: '',
    catchPhrase: '',
    bs: ''
  },
  createdAt: ''
});


const formRules = {
  name: [{ required: true, message: 'Full Name is required', trigger: 'blur' }],
  username: [{ required: true, message: 'Username is required', trigger: 'blur' }],
  email: [
    { required: true, message: 'Email is required', trigger: 'blur' },
    { type: 'email', message: 'Invalid email', trigger: ['blur', 'change'] }
  ],
  'address.street': [{ required: false }],
  'address.city': [{ required: false }],
  'address.suite': [{ required: false }],
  'address.zipcode': [{ required: false }],
  website: [{ required: false }],
  'company.name': [{ required: false }]
}

// Watch for prop changes
watch(
  () => props.user,
  (newUser) => {
    if (newUser) {
      // Deep clone to avoid reactive mutation of props
      formData.value = JSON.parse(JSON.stringify(newUser))
    } else {
      formData.value = {
        id: undefined,
        name: '',
        username: '',
        email: '',
        phone: '',
        address: {
          street: '',
          suite: '',
          city: '',
          zipcode: '',
          geo: { lat: '', lng: '' }
        },
        website: '',
        company: {
          name: '',
          catchPhrase: '',
          bs: ''
        },
        createdAt: ''
      }
    }
  },
  { immediate: true }
)

const handleSubmit = () => {
  if (!formRef.value) return
  isSubmitting.value = true
  formRef.value.validate((valid: boolean) => {
    isSubmitting.value = false
    if (valid) {
      emit('save', formData.value)
    }
  })
}

const closeModal = () => {
  emit('close')
}
</script>


<style scoped>
/* Your styles unchanged — kept intact */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 8px;
  width: 95%;           /* Increased from 90% */
  max-width: 850px;     /* Increased from 500px */
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #ddd;
}

.modal-header h2 {
  margin: 0;
}

.close-btn {
  font-size: 24px;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-form {
  padding: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
}

.form-input {
  width: 100%;
  font-size: 14px;
}

.form-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
}

.cancel-btn,
.save-btn {
  font-size: 14px;
  padding: 10px 20px;
}
</style>
