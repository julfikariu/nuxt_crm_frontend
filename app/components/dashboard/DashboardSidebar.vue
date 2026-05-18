<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{
  links: NavigationMenuItem[][]
}>()

const open = defineModel<boolean>('open', { default: false })
</script>

<template>
  <UDashboardSidebar
    v-model:open="open"
    collapsible
    resizable
    class="bg-elevated/25"
    :ui="{ footer: 'lg:border-t lg:border-default' }"
  >
    <template #header="{ collapsed }">
      <div class="flex items-center gap-2 px-2 py-1">
        <img src="/logo.png" alt="Logo" class="h-8 w-8 shrink-0" />
        <span v-if="!collapsed" class="font-bold text-xl truncate">SakuraTech</span>
      </div>
    </template>

    <template #default="{ collapsed }">
      <UNavigationMenu
        :collapsed="collapsed"
        :items="links[0]"
        orientation="vertical"
        tooltip
        popover
      />
    </template>

  </UDashboardSidebar>
</template>
