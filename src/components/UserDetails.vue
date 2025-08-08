<template>
  <div class="user-details">
    <h2>User Details</h2>
    <el-card>
      <div class="user-info">
        <p><strong>Name:</strong> {{ user.name }}</p>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Phone:</strong> {{ user.phone }}</p>
        <p><strong>Website:</strong> {{ user.website }}</p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type { Users } from '@/types/User'
const props = defineProps<{ user: Users }>()
</script>
