<template>
  <div class="user-profile-container">
    <h1>User Profile Viewer</h1>

    <!-- Toolbar: Search, Refresh, View Toggle, Add User -->
    <div class="toolbar">
      <el-input
        v-model="searchQuery"
        placeholder="Search by name, username, or email..."
        class="search-input"
        clearable
      />
      <el-button
        type="primary"
        :loading="loading"
        @click="refreshData"
        class="refresh-btn"
      >
        Refresh
      </el-button>
      <el-button-group class="view-toggle">
        <el-button
          :type="currentView === 'grid' ? 'primary' : 'default'"
          @click="currentView = 'grid'"
        >
          Grid
        </el-button>
        <el-button
          :type="currentView === 'table' ? 'primary' : 'default'"
          @click="currentView = 'table'"
        >
          Table
        </el-button>
      </el-button-group>
      <el-button
        type="success"
        @click="openAddModal"
        class="add-user-btn"
      >
        Add User
      </el-button>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading">
      <el-icon class="is-loading" size="40"><Loading /></el-icon>
      <p>Loading user data...</p>
    </div>

    <!-- Error State -->
    <el-alert
      v-else-if="error"
      type="error"
      title="Error"
      :description="error"
      show-icon
      class="error"
    >
      <template #default>
        <el-button type="danger" @click="refreshData">Try Again</el-button>
      </template>
    </el-alert>

    <!-- Grid View -->
    <div v-else-if="currentView === 'grid'" class="grid-view">
      <UserCard
        v-for="user in filteredUsers"
        :key="user.id"
        :user="user"
        @edit="editUser"
        @delete="deleteUser"
        @view="viewUserDetails"
      />
    </div>

    <!-- Table View -->
    <div v-else-if="currentView === 'table'" class="table-view">
      <UserTable
        :users="filteredUsers"
        @edit="editUser"
        @delete="deleteUser"
        @view="viewUserDetails"
      />
    </div>

    <!-- Modals - Place outside conditional blocks -->
    <!-- User Details Dialog -->
    <el-dialog
      v-model="showDetailsModal"
      title="User Details"
      width="600px"
      :before-close="closeDetailsModal"
      draggable
      align-center
    >
      <UserDetails
        v-if="detailsUser"
        :user="detailsUser"
      />

      <template #footer>
        <div class="dialog-footer">
          <el-button @click="closeDetailsModal">Close</el-button>
          <el-button type="primary" @click="editUserFromDetails">
            <el-icon><Edit /></el-icon>
            Edit User
          </el-button>
        </div>
      </template>
    </el-dialog>

    <!-- User Add/Edit Modal -->
    <UserModal
      v-if="showModal"
      :user="selectedUser"
      :mode="modalMode"
      @save="saveUser"
      @close="closeModal"
    />

    <!-- Notifications -->
    <NotificationContainer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onBeforeMount, onMounted, onBeforeUnmount } from 'vue';
import dayjs from 'dayjs';
import { UserService } from '@/services/userService'
import { useNotification } from '@/composables/useNotification';
import type { Users } from '@/types/User';
import UserCard from './UserCard.vue';
import UserTable from './UserTable.vue';
import UserModal from './UserModal.vue';
import UserDetails from './UserDetails.vue';
import NotificationContainer from './NotificationContainer.vue';

// Reactive state
const users = ref<Users[]>([]);
const loading = ref(false);
const error = ref<string>('');
const searchQuery = ref('');
const currentView = ref<'grid' | 'table'>('grid');
const showModal = ref(false);
const modalMode = ref<'add' | 'edit'>('add');
const selectedUser = ref<Users | null>(null);

// User details modal state
const showDetailsModal = ref(false);
const detailsUser = ref<Users | null>(null);

// Composables
const { showSuccess, showError } = useNotification();

// Computed properties
const filteredUsers = computed(() => {
  if (!searchQuery.value) return users.value;

  const query = searchQuery.value.toLowerCase();
  return users.value.filter(user =>
    user.name.toLowerCase().includes(query) ||
    user.username.toLowerCase().includes(query) ||
    user.email.toLowerCase().includes(query)
  );
});

// Lifecycle hooks with logging
onBeforeMount(() => {
  console.log('🔄 [UserProfile] onBeforeMount: Component is about to be mounted');
  console.log('📊 [UserProfile] Initial state:', {
    usersCount: users.value.length,
    loading: loading.value
  });
});

onMounted(async () => {
  console.log('✅ [UserProfile] onMounted: Component has been mounted');
  console.log('🌍 [UserProfile] DOM is now available');

  // Format createdAt using dayjs in lifecycle hook
  await fetchUsers();

  // Format all users' createdAt field
  users.value.forEach(user => {
    if (user.createdAt) {
      user.createdAt = dayjs(user.createdAt).format('YYYY-MM-DD HH:mm:ss');
    }
  });

  console.log('📅 [UserProfile] CreatedAt fields formatted using dayjs');
});

onBeforeUnmount(() => {
  console.log('🧹 [UserProfile] onBeforeUnmount: Component is about to be unmounted');
  console.log('💾 [UserProfile] Cleaning up resources...');

  // Cleanup if needed
  users.value = [];
  error.value = '';
  searchQuery.value = '';
});

// Methods
const fetchUsers = async () => {
  loading.value = true;
  error.value = '';

  try {
    console.log('🌐 [UserProfile] Fetching users from API...');
    users.value = await UserService.fetchAllUsers();
    console.log('✅ [UserProfile] Users fetched successfully:', users.value.length);
    showSuccess(`Successfully loaded ${users.value.length} users`);
  } catch (err) {
    console.error('❌ [UserProfile] Error fetching users:', err);
    error.value = err instanceof Error ? err.message : 'Failed to fetch users';
    showError('Failed to load users');
  } finally {
    loading.value = false;
  }
};

const refreshData = async () => {
  console.log('🔄 [UserProfile] Manual refresh triggered');
  await fetchUsers();
};

const openAddModal = () => {
  modalMode.value = 'add';
  selectedUser.value = null;
  showModal.value = true;
};

const editUser = (user: Users) => {
  modalMode.value = 'edit';
  selectedUser.value = { ...user };
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  selectedUser.value = null;
};

const saveUser = async (userData: Partial<Users>) => {
  try {
    loading.value = true;

    if (modalMode.value === 'add') {
      const newUser = await UserService.createUser(userData);
      users.value.push(newUser);
      showSuccess('User created successfully!');
      console.log('✅ [UserProfile] User created:', newUser);
    } else if (modalMode.value === 'edit' && selectedUser.value) {
      const updatedUser = await UserService.updateUser(selectedUser.value.id, userData);
      const index = users.value.findIndex(u => u.id === selectedUser.value!.id);
      if (index !== -1) {
        users.value[index] = updatedUser;
      }
      showSuccess('User updated successfully!');
      console.log('✅ [UserProfile] User updated:', updatedUser);
    }

    closeModal();
  } catch (err) {
    console.error('❌ [UserProfile] Error saving user:', err);
    showError('Failed to save user');
  } finally {
    loading.value = false;
  }
};

const deleteUser = async (userId: number) => {
  if (!confirm('Are you sure you want to delete this user?')) return;

  try {
    loading.value = true;
    await UserService.deleteUser(userId);
    users.value = users.value.filter(u => u.id !== userId);
    showSuccess('User deleted successfully!');
    console.log('✅ [UserProfile] User deleted:', userId);
  } catch (err) {
    console.error('❌ [UserProfile] Error deleting user:', err);
    showError('Failed to delete user');
  } finally {
    loading.value = false;
  }
};

const viewUserDetails = (userId: number) => {
  console.log('👁️ [UserProfile] Opening user details for ID:', userId);

  const user = users.value.find(u => u.id === userId);
  if (user) {
    detailsUser.value = user;
    showDetailsModal.value = true;
    console.log('✅ [UserProfile] User details modal opened for:', user.name);
  } else {
    console.error('❌ [UserProfile] User not found for ID:', userId);
    showError('User not found');
  }
};

const closeDetailsModal = () => {
  console.log('🚪 [UserProfile] Closing user details modal');
  showDetailsModal.value = false;
  detailsUser.value = null;
};

const editUserFromDetails = () => {
  if (detailsUser.value) {
    // Close details modal first
    closeDetailsModal();
    // Then open edit modal
    editUser(detailsUser.value);
  }
};
</script>

<style scoped>
.user-profile-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-bottom: 24px;
}

.refresh-btn,
.add-user-btn {
  min-width: 110px;
}

/* Align search bar and refresh button */
.search-controls {
  margin-bottom: 20px;
}

/* Element Plus already styles el-input and el-button */
.search-input {
  flex: 1 1 250px;
  min-width: 200px;
}

/* View toggle group spacing */
.view-toggle {
  margin-left: 8px;
}

/* Add user button spacing */
.el-button--success {
  margin-bottom: 0;
}

/* Loading section styling */
.loading {
  text-align: center;
  padding: 40px;
  color: #409eff;
}

/* Error alert spacing */
.el-alert {
  margin: 20px 0;
}

/* Grid layout for cards */
.grid-view {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

/* Table layout */
.table-view {
  overflow-x: auto;
}

/* Optional: responsive tweaks */
@media (max-width: 600px) {
  .grid-view {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .toolbar {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  .view-toggle {
    margin-left: 0;
  }
}
</style>
