<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import type { BreadcrumbItem, TableColumn } from '@nuxt/ui'

definePageMeta({ layout: 'dashboard' })

const UBadge = resolveComponent('UBadge')

const breadcrumbs = inject<Ref<BreadcrumbItem[]>>('breadcrumbs')
onMounted(() => {
  if (breadcrumbs) {
    breadcrumbs.value = [
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Overview' }
    ]
  }
})

// KPI Data for IT Client Overview
const kpis = [
  { label: 'Total Projects', value: '12', icon: 'i-lucide-briefcase', color: 'primary' },
  { label: 'Outstanding Invoices', value: '$4,250', icon: 'i-lucide-receipt', color: 'warning', description: '3 invoices overdue' },
  { label: 'Active Tickets', value: '8', icon: 'i-lucide-ticket', color: 'error' }
]

// Activity Type
interface Activity {
  id: string
  project: string
  amount: string
  status: string
  date: string
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Paid': return 'success'
    case 'Pending': return 'warning'
    case 'Overdue': return 'error'
    case 'In Progress': return 'primary'
    default: return 'neutral'
  }
}

// Recent Activity Table Config
const columns: TableColumn<Activity>[] = [
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'project', header: 'Project' },
  {
    accessorKey: 'amount',
    header: 'Amount',
    cell: ({ row }) => {
      const amount = row.getValue('amount') as string
      return h('span', {
        class: ['font-medium', amount !== '-' ? 'text-gray-900 dark:text-white' : 'text-gray-400']
      }, amount)
    }
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string
      return h(UBadge, {
        color: getStatusColor(status),
        variant: 'subtle',
        size: 'sm',
        class: 'capitalize'
      }, () => status)
    }
  },
  { accessorKey: 'date', header: 'Date' }
]

const activities: Activity[] = [
  { id: 'INV-001', project: 'Website Redesign', amount: '$1,200', status: 'Paid', date: '2024-05-15' },
  { id: 'INV-002', project: 'Mobile App Dev', amount: '$2,500', status: 'Pending', date: '2024-05-16' },
  { id: 'PRJ-102', project: 'Cloud Migration', amount: '-', status: 'In Progress', date: '2024-05-17' },
  { id: 'INV-003', project: 'SEO Audit', amount: '$550', status: 'Overdue', date: '2024-05-10' }
]
</script>

<template>
  <UDashboardPanel id="overview">
    <template #header>
      <UDashboardToolbar>
        <template #left>
          <h1 class="text-xl font-semibold">IT Client Dashboard Overview</h1>
        </template>

        <template #right>
          <UButton icon="i-lucide-plus" label="New Project" color="primary" />
        </template>
      </UDashboardToolbar>
    </template>

    <template #body>
      <div class="flex flex-col gap-6 p-4">
        <!-- Top KPI Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <UCard v-for="kpi in kpis" :key="kpi.label" :ui="{ body: { padding: 'p-5' } }">
            <div class="flex items-center gap-4">
              <div :class="`p-3 rounded-lg bg-${kpi.color}-500/10 text-${kpi.color}-500`">
                <UIcon :name="kpi.icon" class="size-6" />
              </div>
              <div>
                <p class="text-sm text-gray-500 dark:text-gray-400 font-medium">{{ kpi.label }}</p>
                <p class="text-2xl font-bold tracking-tight">{{ kpi.value }}</p>
                <p v-if="kpi.description" class="text-xs text-error-500 mt-1 font-medium">{{ kpi.description }}</p>
              </div>
            </div>
          </UCard>
        </div>

        <!-- Charts Integration Section -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <!-- Monthly Revenue & Invoice Statistics -->
          <UCard>
            <template #header>
              <div class="flex items-center justify-between">
                <h3 class="font-semibold text-gray-900 dark:text-white">Monthly Revenue & Invoice Statistics</h3>
                <UIcon name="i-lucide-chart-bar" class="size-5 text-gray-400" />
              </div>
            </template>
            <div class="h-64 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-lg bg-gray-50/50 dark:bg-gray-900/50">
              <UIcon name="i-lucide-line-chart" class="size-10 text-gray-300 dark:text-gray-700" />
              <p class="text-sm text-gray-500 dark:text-gray-400 mt-3 font-medium">Revenue Chart Placeholder</p>
              <p class="text-xs text-gray-400 dark:text-gray-500 mt-1 px-4 text-center">
                Recommendation: Install <code>vue-chartjs</code> & <code>chart.js</code> for visualization.
              </p>
            </div>
          </UCard>

          <!-- Ticket Status Breakdown -->
          <UCard>
            <template #header>
              <div class="flex items-center justify-between">
                <h3 class="font-semibold text-gray-900 dark:text-white">Ticket Status Breakdown</h3>
                <UIcon name="i-lucide-pie-chart" class="size-5 text-gray-400" />
              </div>
            </template>
            <div class="h-64 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-lg bg-gray-50/50 dark:bg-gray-900/50">
              <UIcon name="i-lucide-chart-pie" class="size-10 text-gray-300 dark:text-gray-700" />
              <p class="text-sm text-gray-500 dark:text-gray-400 mt-3 font-medium">Ticket Distribution Placeholder</p>
              <p class="text-xs text-gray-400 dark:text-gray-500 mt-1 px-4 text-center">
                Use a Doughnut chart to visualize Active vs Resolved tickets.
              </p>
            </div>
          </UCard>
        </div>

        <!-- Recent Activity Table -->
        <UCard :ui="{ body: { padding: 'p-0' } }">
          <template #header>
            <div class="flex items-center justify-between px-4 py-3">
              <h3 class="font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
              <UButton variant="ghost" label="View All Activity" icon="i-lucide-arrow-right" trailing color="neutral" size="sm" />
            </div>
          </template>

          <UTable :columns="columns" :data="activities" />
        </UCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
