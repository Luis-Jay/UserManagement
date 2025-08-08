<template>
    <div class="notification-container">
      <transition-group name="notification" tag="div">
        <div
          v-for="notification in notifications"
          :key="notification.id"
          :class="['notification', `notification-${notification.type}`]"
          @click="removeNotification(notification.id)"
        >
          <div class="notification-content">
            <div class="notification-icon">
              <span v-if="notification.type === 'success'">✓</span>
              <span v-else-if="notification.type === 'error'">✕</span>
              <span v-else-if="notification.type === 'info'">ℹ</span>
            </div>
            <span class="notification-message">{{ notification.message }}</span>
            <button 
              class="notification-close"
              @click.stop="removeNotification(notification.id)"
              aria-label="Close notification"
            >
              &times;
            </button>
          </div>
          <div 
            class="notification-progress"
            :style="{ 
              animationDuration: `${notification.duration || 3000}ms`,
              animationPlayState: 'running'
            }"
          ></div>
        </div>
      </transition-group>
    </div>
  </template>
  
  <script setup lang="ts">
  import { useNotification } from '@/composables/useNotification'
  
  const { notifications, removeNotification } = useNotification()
  </script>
  
  <style scoped>
  .notification-container {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 1001;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 320px;
  }
  
  .notification {
    background-color: #fff;
    border-left: 5px solid;
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    overflow: hidden;
    position: relative;
    display: flex;
    flex-direction: column;
    animation: slide-in 0.3s ease-out forwards;
  }
  
  .notification-success {
    border-color: #28a745;
  }
  
  .notification-error {
    border-color: #dc3545;
  }
  
  .notification-info {
    border-color: #007bff;
  }
  
  .notification-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .notification-icon {
    font-size: 1.25rem;
    margin-right: 0.5rem;
    color: inherit;
  }
  
  .notification-message {
    flex: 1;
    font-size: 0.95rem;
    color: #333;
  }
  
  .notification-close {
    background: transparent;
    border: none;
    font-size: 1.25rem;
    line-height: 1;
    color: #888;
    cursor: pointer;
  }
  
  .notification-progress {
    height: 4px;
    width: 100%;
    background: rgba(0, 0, 0, 0.1);
    position: absolute;
    bottom: 0;
    left: 0;
    background-image: linear-gradient(to right, currentColor, currentColor);
    animation-name: progress-bar;
    animation-timing-function: linear;
  }
  
  @keyframes progress-bar {
    from {
      width: 100%;
    }
    to {
      width: 0%;
    }
  }
  
  @keyframes slide-in {
    from {
      opacity: 0;
      transform: translateX(100%);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  /* Transitions */
  .notification-enter-active,
  .notification-leave-active {
    transition: all 0.3s ease;
  }
  
  .notification-enter-from,
  .notification-leave-to {
    opacity: 0;
    transform: translateX(100%);
  }
  </style>
  