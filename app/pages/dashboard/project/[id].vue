<script setup lang="ts">
import type { BreadcrumbItem, NavigationMenuItem } from '@nuxt/ui'
import type { Project } from '~/types'

definePageMeta({ layout: 'dashboard' })

const route = useRoute()
const projectId = route.params.id

// Mock data fetch - In a real app, this would be a useFetch to /api/projects/[id]
const { data: project } = await useFetch<Project>(`/api/projects`, {
  transform: (projects: Project[]) => projects.find(p => p.id === Number(projectId))
})

const breadcrumbs = inject<Ref<BreadcrumbItem[]>>('breadcrumbs')
onMounted(() => {
  if (breadcrumbs) {
    breadcrumbs.value = [
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Projects', to: '/dashboard/project' },
      { label: project.value?.name || 'Project Details' }
    ]
  }
})

const activeTab = ref('details')

const links = computed<NavigationMenuItem[]>(() => [
  {
    label: 'Details',
    icon: 'i-lucide-info',
    active: activeTab.value === 'details',
    onSelect: () => { activeTab.value = 'details' }
  },
  {
    label: 'Files',
    icon: 'i-lucide-file',
    active: activeTab.value === 'files',
    onSelect: () => { activeTab.value = 'files' }
  },
  {
    label: 'Tasks',
    icon: 'i-lucide-list-todo',
    active: activeTab.value === 'tasks',
    onSelect: () => { activeTab.value = 'tasks' }
  },
  {
    label: 'Milestones',
    icon: 'i-lucide-flag',
    active: activeTab.value === 'milestones',
    onSelect: () => { activeTab.value = 'milestones' }
  },
  {
    label: 'Tickets',
    icon: 'i-lucide-ticket',
    active: activeTab.value === 'tickets',
    onSelect: () => { activeTab.value = 'tickets' }
  },
  {
    label: 'Notes',
    icon: 'i-lucide-notebook',
    active: activeTab.value === 'notes',
    onSelect: () => { activeTab.value = 'notes' }
  }
])

const getStatusColor = (status: string) => {
  const colors: Record<string, any> = {
    active: 'success',
    completed: 'primary',
    on_hold: 'warning',
    pending: 'neutral'
  }
  return colors[status] || 'neutral'
}
</script>

<template>
  <UDashboardPanel v-if="project" :id="`project-${projectId}`">
    <template #header>
      <UDashboardToolbar>
        <template #left>
          <div class="flex items-center gap-2">
            <h1 class="text-xl font-semibold">{{ project.name }}</h1>
            <UBadge :color="getStatusColor(project.status)" variant="subtle" class="capitalize">
              {{ project.status.replace('_', ' ') }}
            </UBadge>
          </div>
        </template>
        <template #right>
          <UButton icon="i-lucide-pencil" label="Edit" variant="subtle" color="neutral" />
          <UButton icon="i-lucide-share-2" variant="ghost" color="neutral" />
        </template>
      </UDashboardToolbar>
    </template>

    <template #body>
      <div class="flex flex-col h-full">
        <!-- Tabs Navigation -->
        <div class="border-b border-default px-4 py-2">
          <UNavigationMenu :items="links" highlight class="-mx-1 flex-1" />
        </div>

        <!-- Tab Content -->
        <div class="flex-1 p-4 overflow-y-auto">
          <!-- Details Tab -->
          <div v-if="activeTab === 'details'" class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <UCard>
              <template #header>
                <h3 class="font-semibold">Overview</h3>
              </template>
              <div class="space-y-4">
                <div class="flex justify-between py-2 border-b border-default">
                  <span class="text-muted">Client</span>
                  <span class="font-medium text-highlighted">{{ project.client }}</span>
                </div>
                <div class="flex justify-between py-2 border-b border-default">
                  <span class="text-muted">Budget</span>
                  <span class="font-medium text-highlighted">{{ project.budget }}</span>
                </div>
                <div class="flex justify-between py-2 border-b border-default">
                  <span class="text-muted">Deadline</span>
                  <span class="font-medium text-highlighted">{{ project.deadline }}</span>
                </div>
              </div>
            </UCard>

            <UCard>
              <template #header>
                <h3 class="font-semibold">Project Progress</h3>
              </template>
              <div class="flex flex-col items-center justify-center h-48">
                <UIcon name="i-lucide-activity" class="size-12 text-muted mb-4" />
                <p class="text-muted text-sm">Progress tracking placeholder</p>
              </div>
            </UCard>
          </div>

          <!-- Files Tab -->
          <div v-else-if="activeTab === 'files'" class="space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="font-semibold">Project Files</h3>
              <UButton icon="i-lucide-upload" label="Upload File" size="sm" />
            </div>
            <UCard class="flex flex-col items-center justify-center h-64 border-dashed border-2 border-default">
              <UIcon name="i-lucide-file-plus" class="size-10 text-muted mb-2" />
              <p class="text-muted">No files uploaded yet.</p>
            </UCard>
          </div>

          <!-- Tasks Tab -->
          <div v-else-if="activeTab === 'tasks'" class="space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="font-semibold">Task List</h3>
              <UButton icon="i-lucide-plus" label="Add Task" size="sm" />
            </div>
            <UCard class="p-0 overflow-hidden">
              <div class="flex flex-col items-center justify-center h-64">
                <UIcon name="i-lucide-check-square" class="size-10 text-muted mb-2" />
                <p class="text-muted">You have no tasks for this project.</p>
              </div>
            </UCard>
          </div>

          <!-- Milestones Tab -->
          <div v-else-if="activeTab === 'milestones'" class="space-y-4">
            <h3 class="font-semibold">Milestones</h3>
            <div class="relative pl-8 border-l-2 border-default ml-2 space-y-8 py-4">
              <div class="relative">
                <div class="absolute -left-[41px] bg-primary-500 rounded-full p-1.5 border-4 border-background">
                  <UIcon name="i-lucide-check" class="size-3 text-white" />
                </div>
                <p class="font-semibold">Project Kickoff</p>
                <p class="text-xs text-muted">Completed on May 01, 2024</p>
              </div>
              <div class="relative">
                <div class="absolute -left-[41px] bg-neutral-200 dark:bg-neutral-800 rounded-full p-1.5 border-4 border-background">
                  <div class="size-3" />
                </div>
                <p class="font-semibold text-muted">MVP Delivery</p>
                <p class="text-xs text-muted">Scheduled for June 15, 2024</p>
              </div>
            </div>
          </div>

          <!-- Tickets Tab -->
          <div v-else-if="activeTab === 'tickets'" class="space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="font-semibold">Project Support Tickets</h3>
              <UButton icon="i-lucide-life-buoy" label="Open Ticket" size="sm" />
            </div>
            <div class="grid grid-cols-1 gap-4">
              <UCard class="bg-gray-50/50 dark:bg-gray-900/50">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="font-medium">TKT-101: Initial setup issues</p>
                    <p class="text-xs text-muted">Opened 2 days ago</p>
                  </div>
                  <UBadge color="success" variant="subtle">Resolved</UBadge>
                </div>
              </UCard>
            </div>
          </div>

          <!-- Notes Tab -->
          <div v-else-if="activeTab === 'notes'" class="space-y-4 h-full flex flex-col">
            <div class="flex items-center justify-between">
              <h3 class="font-semibold">Internal Notes</h3>
              <UButton icon="i-lucide-save" label="Save Notes" size="sm" />
            </div>
            <UTextarea class="flex-1 min-h-[300px]" placeholder="Type project notes here..." />
          </div>
        </div>
      </div>
    </template>
  </UDashboardPanel>

  <UDashboardPanel v-else id="project-not-found">
    <template #body>
      <div class="flex flex-col items-center justify-center h-full">
        <UIcon name="i-lucide-search-x" class="size-16 text-muted mb-4" />
        <h2 class="text-xl font-semibold">Project Not Found</h2>
        <p class="text-muted mt-2">The project you are looking for does not exist or has been removed.</p>
        <UButton label="Back to Projects" to="/dashboard/project" class="mt-6" variant="subtle" />
      </div>
    </template>
  </UDashboardPanel>
</template>
