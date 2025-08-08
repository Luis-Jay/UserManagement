<template>
  <el-card class="user-card" shadow="hover" :body-style="{ padding: '20px' }">
    <div class="user-header">
      <h3>{{ user.name }}</h3>
      <p class="username">@{{ user.username }}</p>
    </div>

    <div class="user-details">
      <p><strong>Email:</strong> {{ user.email }}</p>
      <p><strong>Phone:</strong> {{ user.phone }}</p>
      <p><strong>Address:</strong> {{ fullAddress }}</p>
    </div>

    <div class="user-actions">
      <el-button
        type="success"
        size="small"
        class="edit-btn"
        @click="emit('edit', user)"
      >
        Edit
      </el-button>
      <el-button
        type="danger"
        size="small"
        class="delete-btn"
        @click="emit('delete', user.id)"
      >
        Delete
      </el-button>
      <el-button
        type="info"
        size="small"
        class="view-btn"
        @click="emit('view', user.id)"
        >
        View Details
      </el-button>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Users } from '@/types/User';

interface Props {
  user: Users;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  edit: [user: Users];
  delete: [userId: number];
  view: [userId: number]
}>();

const fullAddress = computed(() => {
  const { street, city } = props.user.address;
  return `${street}, ${city}`;
});
</script>

<style scoped>
.user-card {
  transition: transform 0.2s;
}

.user-card:hover {
  transform: translateY(-2px);
}

.user-header {
  margin-bottom: 15px;
}

.user-header h3 {
  margin: 0 0 5px 0;
  color: #333;
}

.username {
  color: #666;
  font-style: italic;
  margin: 0;
}

.user-details p {
  margin: 8px 0;
  line-height: 1.4;
}

.user-actions {
  margin-top: 15px;
  display: flex;
  gap: 10px;
}

.edit-btn, .delete-btn {
  font-size: 14px;
}
</style>
