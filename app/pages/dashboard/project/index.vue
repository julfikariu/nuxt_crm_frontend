<script setup lang="ts">
import { h, resolveComponent, ref, computed } from 'vue'
import type { TableColumn } from '@nuxt/ui'
import { getPaginationRowModel } from '@tanstack/table-core'
import type { Row } from '@tanstack/table-core'
import type { Project } from '~/types'

definePageMeta({ layout: 'dashboard' })

const UBadge = resolveComponent('UBadge')
const UButton = resolveComponent('UButton')
const UDropdownMenu = resolveComponent('UDropdownMenu')
const UCheckbox = resolveComponent('UCheckbox')

const toast = useToast()
const router = useRouter()
const table = useTemplateRef('table')

const columnFilters = ref([{ id: 'name', value: '' }])
const columnVisibility = ref()
const rowSelection = ref({})

const { data, status } = await useFetch<Project[]>('/api/projects', { lazy: true })

function getRowItems(row: Row<Project>) {
  return [
    { type: 'label', label: 'Actions' },
    {
      label: 'View Project',
      icon: 'i-lucide-eye',
      onSelect() {
        router.push(`/dashboard/project/${row.original.id}`)
      }
    },
    {
      label: 'Copy Project ID',
      icon: 'i-lucide-copy',
      onSelect() {
        navigator.clipboard.writeText(row.original.id.toString())
        toast.add({ title: 'Copied', description: 'Project ID copied to clipboard' })
      }
    },
    { type: 'separator' },
    { label: 'Edit Project', icon: 'i-lucide-pencil' },
    {
      label: 'Delete Project',
      icon: 'i-lucide-trash',
      color: 'error',
      onSelect() {
        toast.add({ title: 'Project deleted', color: 'error' })
      }
    }
  ]
}

const columns: TableColumn<Project>[] = [
  {
    id: 'select',
    header: ({ table }) =>
      h(UCheckbox, {
        'modelValue': table.getIsSomePageRowsSelected() ? 'indeterminate' : table.getIsAllPageRowsSelected(),
        'onUpdate:modelValue': (value: boolean | 'indeterminate') => table.toggleAllPageRowsSelected(!!value),
        'ariaLabel': 'Select all'
      }),
    cell: ({ row }) =>
      h(UCheckbox, {
        'modelValue': row.getIsSelected(),
        'onUpdate:modelValue': (value: boolean | 'indeterminate') => row.toggleSelected(!!value),
        'ariaLabel': 'Select row'
      })
  },
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'name', header: 'Project Name' },
  { accessorKey: 'client', header: 'Client' },
  { accessorKey: 'budget', header: 'Budget' },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string
      const color = {
        active: 'success' as const,
        completed: 'primary' as const,
        on_hold: 'warning' as const,
        pending: 'neutral' as const
      }[status] || 'neutral'

      return h(UBadge, { variant: 'subtle', color, class: 'capitalize' }, () => status.replace('_', ' '))
    }
  },
  { accessorKey: 'deadline', header: 'Deadline' },
  {
    id: 'actions',
    cell: ({ row }) => h('div', { class: 'text-right' }, h(UDropdownMenu, { content: { align: 'end' }, items: getRowItems(row) }, () => h(UButton, { icon: 'i-lucide-ellipsis-vertical', color: 'neutral', variant: 'ghost' })))
  }
]

const search = computed({
  get: () => (table.value?.tableApi?.getColumn('name')?.getFilterValue() as string) || '',
  set: (value) => { table.value?.tableApi?.getColumn('name')?.setFilterValue(value || undefined) }
})

const pagination = ref({ pageIndex: 0, pageSize: 10 })
</script>

<template>
  <UDashboardPanel id="projects">
    <template #header>
      <UDashboardToolbar>
        <template #left>
          <h1 class="text-xl font-semibold">Projects</h1>
        </template>
        <template #right>
          <DashboardProjectsAddProjectModal />
        </template>
      </UDashboardToolbar>
    </template>

    <template #body>
      <div class="flex flex-col gap-4 p-4 min-h-0 overflow-hidden">
        <div class="flex items-center justify-between gap-1.5">
          <UInput v-model="search" class="max-w-sm" icon="i-lucide-search" placeholder="Search projects..." />
        </div>

        <UTable
          ref="table"
          v-model:column-filters="columnFilters"
          v-model:column-visibility="columnVisibility"
          v-model:row-selection="rowSelection"
          v-model:pagination="pagination"
          :pagination-options="{ getPaginationRowModel: getPaginationRowModel() }"
          :data="data"
          :columns="columns"
          :loading="status === 'pending'"
          class="flex-1 overflow-y-auto border border-default rounded-lg"
          :ui="{
            base: 'table-fixed border-separate border-spacing-0',
            thead: '[&>tr]:bg-elevated/50 [&>tr]:after:content-none',
            tbody: '[&>tr]:last:[&>td]:border-b-0',
            th: 'py-2 first:rounded-l-lg last:rounded-r-lg border-y border-default first:border-l last:border-r',
            td: 'border-b border-default',
            separator: 'h-0'
          }"
        />

        <div class="flex items-center justify-between gap-3 border-t border-default pt-4">
          <div class="text-sm text-muted">
            {{ table?.tableApi?.getFilteredSelectedRowModel().rows.length || 0 }} of {{ table?.tableApi?.getFilteredRowModel().rows.length || 0 }} row(s) selected.
          </div>
          <UPagination
            :default-page="(table?.tableApi?.getState().pagination.pageIndex || 0) + 1"
            :items-per-page="table?.tableApi?.getState().pagination.pageSize"
            :total="table?.tableApi?.getFilteredRowModel().rows.length"
            @update:page="(p) => table?.tableApi?.setPageIndex(p - 1)"
          />
        </div>
      </div>
    </template>
  </UDashboardPanel>
</template>
