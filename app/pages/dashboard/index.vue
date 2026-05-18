<script setup lang="ts">
import { sub } from 'date-fns'
import type { BreadcrumbItem, DropdownMenuItem } from '@nuxt/ui'
import type { Period, Range } from '~/types'

definePageMeta({ layout: 'dashboard' })

const { isNotificationsSlideoverOpen } = useDashboard()

const breadcrumbs = inject<Ref<BreadcrumbItem[]>>('breadcrumbs')
onMounted(() => {
  if (breadcrumbs) {
    breadcrumbs.value = [
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Home' }
    ]
  }
})

const items = [[{
  label: 'New mail',
  icon: 'i-lucide-send',
  to: '/inbox'
}, {
  label: 'New customer',
  icon: 'i-lucide-user-plus',
  to: '/customers'
}]] satisfies DropdownMenuItem[][];

const range = shallowRef<Range>({
  start: sub(new Date(), { days: 14 }),
  end: new Date()
})
const period = ref<Period>('daily');
</script>

<template>
  <UDashboardPanel id="home">
    <template #header>
      <UDashboardToolbar>
        <template #left>
          <HomeDateRangePicker v-model="range" />
          <HomePeriodSelect v-model="period" :range="range" />
        </template>

        <template #right>
          <UTooltip text="Notifications" :shortcuts="['N']">
            <UButton
              color="neutral"
              variant="ghost"
              square
              @click="isNotificationsSlideoverOpen = true"
            >
              <UChip color="error" inset>
                <UIcon name="i-lucide-bell" class="size-5 shrink-0" />
              </UChip>
            </UButton>
          </UTooltip>

          <UDropdownMenu :items="items">
            <UButton icon="i-lucide-plus" size="md" class="rounded-full" />
          </UDropdownMenu>
        </template>
      </UDashboardToolbar>
    </template>

    <template #body>
      <HomeStats :period="period" :range="range" />
      <HomeChart :period="period" :range="range" />
      <HomeSales :period="period" :range="range" />
    </template>
  </UDashboardPanel>
</template>
