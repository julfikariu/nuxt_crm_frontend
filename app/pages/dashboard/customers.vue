<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })
import DashboardCustomersTable from '~/components/dashboard/CustomersTable.vue'
</script>

<template>
  <UDashboardPanel id="customers">
    <template #header>
      <UDashboardNavbar title="Customers">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #right>
          <CustomersAddModal />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <DashboardCustomersTable />
    </template>
  </UDashboardPanel>
</template>
