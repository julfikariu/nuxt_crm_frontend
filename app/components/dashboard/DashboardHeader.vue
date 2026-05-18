<script setup lang="ts">
import type { BreadcrumbItem, DropdownMenuItem } from '@nuxt/ui'

const breadcrumbs = inject<Ref<BreadcrumbItem[]>>('breadcrumbs', ref([]))
const colorMode = useColorMode()
const auth = useAuthStore()
const router = useRouter()

// Get user data from auth store
const user = computed(() => auth.user || {
  name: 'User',
  email: 'user@example.com',
  avatar: {
    src: 'https://ui-avatars.com/api/?name=User',
    alt: 'User'
  }
})

const userMenuItems = computed<DropdownMenuItem[][]>(() => [
  [{
    type: 'label',
    label: user.value.name || 'User',
    slot: 'account'
  }],
  [{
    label: 'My Profile',
    icon: 'i-lucide-user',
    click: () => router.push('/dashboard/settings')
  },
  {
    label: 'Account Settings',
    icon: 'i-lucide-settings',
    click: () => router.push('/dashboard/settings')
  },
  {
    label: 'Billing',
    icon: 'i-lucide-credit-card'
  }],
  [{
    label: 'Theme',
    icon: 'i-lucide-palette',
    children: [
      {
        label: 'Light',
        icon: 'i-lucide-sun',
        click: () => colorMode.preference = 'light'
      },
      {
        label: 'Dark',
        icon: 'i-lucide-moon',
        click: () => colorMode.preference = 'dark'
      },
      {
        label: 'System',
        icon: 'i-lucide-monitor',
        click: () => colorMode.preference = 'system'
      }
    ]
  }],
  [{
    label: 'Help',
    icon: 'i-lucide-help-circle'
  },
  {
    label: 'Logout',
    icon: 'i-lucide-log-out',
    click: () => auth.logout()
  }]
])
</script>

<template>
  <header class="h-16 bg-white dark:bg-slate-950 border-b border-gray-200 dark:border-slate-800 sticky top-0 z-40">
    <div class="h-full px-4 flex items-center justify-between">
      <!-- Left: Breadcrumb followed by Search -->
      <div class="flex items-center gap-4">
        <UDashboardSidebarCollapse />
        <UBreadcrumb :items="breadcrumbs" />
        <UDashboardSearchButton class="bg-transparent ring-default" />
      </div>

      <!-- Right: Toggle followed by User Profile -->
      <div class="flex items-center gap-2">
        <UButton
          :icon="colorMode.value === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun'"
          color="neutral"
          variant="ghost"
          @click="colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'"
        />

        <UDropdownMenu :items="userMenuItems" :popper="{ placement: 'bottom-end' }">
          <button class="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
            <UAvatar
              :src="user.avatar?.src"
              :alt="user.avatar?.alt || user.name"
              size="sm"
            />
            <div class="hidden sm:flex flex-col items-start text-left leading-tight">
              <span class="text-sm font-semibold text-gray-900 dark:text-white">{{ user.name || 'User' }}</span>
              <span class="text-xs text-gray-500 dark:text-gray-400">{{ user.email || 'user@example.com' }}</span>
            </div>
            <UIcon name="i-lucide-chevron-down" class="hidden sm:block w-4 h-4 text-gray-500" />
          </button>

          <template #account="{ item }">
            <div class="px-2 py-1.5">
              <p class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {{ item.label }}
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500 truncate">
                {{ user.email || 'user@example.com' }}
              </p>
            </div>
          </template>
        </UDropdownMenu>
      </div>
    </div>
  </header>
</template>


<style scoped>
/* Smooth transitions for theme switching */
:deep(.dark) {
  color-scheme: dark;
}

/* Ensure avatar has proper styling */
:deep(.avatar) {
  border: 1px solid rgba(0, 0, 0, 0.1);
}

:deep(.dark .avatar) {
  border-color: rgba(255, 255, 255, 0.1);
}
</style>
