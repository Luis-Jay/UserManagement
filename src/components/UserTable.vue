<template>
    <table class="user-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Username</th>
          <th>Email</th>
          <th>Address</th>
          <th>Phone</th>
          <th>Created</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.username }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.address.street }}, {{ user.address.city }}</td>
          <td>{{ user.phone }}</td>
          <td>{{ user.createdAt || 'N/A' }}</td>
          <td class="actions">
            <button @click="$emit('edit', user)" class="edit-btn">Edit</button>
            <button @click="$emit('delete', user.id)" class="delete-btn">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </template>
  
  <script setup lang="ts">
  import type { User } from '@/types/User';
  
  interface Props {
    users: User[];
  }
  
  defineProps<Props>();
  
  defineEmits<{
    edit: [user: User];
    delete: [userId: number];
  }>();
  </script>
  
  <style scoped>
  .user-table {
    width: 100%;
    border-collapse: collapse;
    background-color: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }
  
  .user-table th,
  .user-table td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid #ddd;
  }
  
  .user-table th {
    background-color: #f8f9fa;
    font-weight: 600;
    color: #333;
  }
  
  .user-table tr:hover {
    background-color: #f5f5f5;
  }
  
  .actions {
    display: flex;
    gap: 8px;
  }
  
  .edit-btn, .delete-btn {
    padding: 4px 8px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
  }
  
  .edit-btn {
    background-color: #28a745;
    color: white;
  }
  
  .delete-btn {
    background-color: #dc3545;
    color: white;
  }
  </style>