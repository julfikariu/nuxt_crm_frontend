<script setup lang="ts">
useSeoMeta({
  title: 'Welcome',
  description: 'Public homepage'
})
</script>

<template>
  <main class="min-h-screen flex items-center justify-center p-8">
    <div class="max-w-3xl text-center">
      <h1 class="text-4xl font-bold mb-4">Welcome to the Public Site</h1>
      <p class="text-lg mb-6">This is the public landing page. It uses the default layout and is decoupled from the admin dashboard UI.</p>
      <div>
        <NuxtLink to="/dashboard" class="u-btn u-btn-primary">Go to Dashboard</NuxtLink>
      </div>
    </div>
  </main>
</template>
