<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

const schema = z.object({
  name: z.string().min(2, 'Project name is too short'),
  client: z.string().min(2, 'Client name is too short'),
  budget: z.string().min(1, 'Budget is required'),
  status: z.enum(['active', 'completed', 'on_hold', 'pending']),
  deadline: z.string().min(1, 'Deadline is required')
})

const open = ref(false)

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
  name: '',
  client: '',
  budget: '',
  status: 'active',
  deadline: ''
})

const toast = useToast()
async function onSubmit(event: FormSubmitEvent<Schema>) {
  toast.add({ title: 'Success', description: `New project ${event.data.name} added`, color: 'success' })
  open.value = false
}
</script>

<template>
  <UModal v-model:open="open" title="New Project" description="Add a new client project to track">
    <UButton label="New Project" icon="i-lucide-plus" color="primary" />

    <template #body>
      <UForm
        :schema="schema"
        :state="state"
        class="space-y-4"
        @submit="onSubmit"
      >
        <UFormField label="Project Name" name="name">
          <UInput v-model="state.name" class="w-full" placeholder="e.g. Website Redesign" />
        </UFormField>
        
        <UFormField label="Client" name="client">
          <UInput v-model="state.client" class="w-full" placeholder="e.g. Acme Corp" />
        </UFormField>

        <div class="grid grid-cols-2 gap-4">
          <UFormField label="Budget" name="budget">
            <UInput v-model="state.budget" class="w-full" placeholder="$5,000" />
          </UFormField>

          <UFormField label="Status" name="status">
            <USelect
              v-model="state.status"
              :items="[
                { label: 'Active', value: 'active' },
                { label: 'Completed', value: 'completed' },
                { label: 'On Hold', value: 'on_hold' },
                { label: 'Pending', value: 'pending' }
              ]"
              class="w-full"
            />
          </UFormField>
        </div>

        <UFormField label="Deadline" name="deadline">
          <UInput v-model="state.deadline" type="date" class="w-full" />
        </UFormField>

        <div class="flex justify-end gap-3 pt-4">
          <UButton
            label="Cancel"
            color="neutral"
            variant="subtle"
            @click="open = false"
          />
          <UButton
            label="Create Project"
            color="primary"
            variant="solid"
            type="submit"
          />
        </div>
      </UForm>
    </template>
  </UModal>
</template>
