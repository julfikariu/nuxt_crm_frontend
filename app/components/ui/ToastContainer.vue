<script setup lang="ts">
import { useToast } from '~/composables/useToast';

const { toasts, removeToast } = useToast();

const getIcon = (type: string) => {
  switch (type) {
    case 'success': return 'fas fa-check-circle';
    case 'error': return 'fas fa-times-circle';
    case 'warning': return 'fas fa-exclamation-triangle';
    default: return 'fas fa-info-circle';
  }
};

const getTypeClass = (type: string) => {
  switch (type) {
    case 'success': return 'text-green-500 bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-800';
    case 'error': return 'text-red-500 bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-800';
    case 'warning': return 'text-amber-500 bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-800';
    default: return 'text-blue-500 bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800';
  }
};

const getProgressClass = (type: string) => {
  switch (type) {
    case 'success': return 'bg-green-500';
    case 'error': return 'bg-red-500';
    case 'warning': return 'bg-amber-500';
    default: return 'bg-blue-500';
  }
};
</script>

<template>
  <div class="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none w-full max-w-sm">
    <TransitionGroup
      enter-active-class="transition duration-500 ease-out"
      enter-from-class="translate-x-full opacity-0 scale-95"
      enter-to-class="translate-x-0 opacity-100 scale-100"
      leave-active-class="transition duration-300 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95 translate-x-10"
    >
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="pointer-events-auto relative group overflow-hidden rounded-2xl border backdrop-blur-xl shadow-2xl transition-all duration-300 hover:shadow-3xl"
        :class="getTypeClass(toast.type)"
      >
        <!-- Content -->
        <div class="p-4 flex items-start gap-3">
          <div class="flex-shrink-0 mt-0.5">
            <i :class="[getIcon(toast.type), 'text-xl']"></i>
          </div>
          
          <div class="flex-1 min-w-0">
            <h4 class="text-sm font-bold text-gray-900 dark:text-white leading-tight">
              {{ toast.message }}
            </h4>
            <p v-if="toast.description" class="mt-1 text-xs text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
              {{ toast.description }}
            </p>
          </div>

          <button
            @click="removeToast(toast.id)"
            class="flex-shrink-0 ml-2 p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/5 dark:hover:bg-white/10 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <i class="fas fa-times text-sm"></i>
          </button>
        </div>

        <!-- Progress Bar -->
        <div 
          v-if="toast.duration && toast.duration > 0"
          class="absolute bottom-0 left-0 h-1 transition-all duration-100 ease-linear opacity-60"
          :class="getProgressClass(toast.type)"
          :style="{ width: `${toast.progress}%` }"
        ></div>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.shadow-3xl {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}
</style>
