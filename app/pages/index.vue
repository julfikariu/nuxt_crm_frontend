<script setup lang="ts">
import GoToTop from "~/components/GoToTop.vue"
import ChooseUs from "~/components/home/ChooseUs.vue"
import ContactUs from "~/components/home/ContactUs.vue"
import ProjectsGrid from "~/components/home/ProjectsGrid.vue"
import Service from "~/components/home/Service.vue"
import Technologies from "~/components/home/Technologies.vue"
import WorkStep from "~/components/home/WorkStep.vue"


</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Hero Section -->
    <section class="py-15 relative -mt-[85px] pt-[120px] flex-1">
      <div
        class="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]"
      >
        <div
          class="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"
        ></div>
      </div>
      <div
        class="absolute top-1/4 -left-15 z-[-1] size-[120px] rounded-full bg-purple-500 filter blur-[120px]"
      ></div>

      <div
        class="container grid gap-10 md:grid-cols-2 justify-center md:justify-between items-center"
      >
        <div data-aos="fade-right">
          <div class="text-center md:text-left">
            <h1
              class="heading-2 md:text-left max-w-[470px] mx-auto md:max-w-auto md:mx-0 mt-6 md:mt-0"
            >
              Transform Your Web Presence with <span class="text-primary">Laravel</span>
            </h1>
            <p class="text-lg text-muted max-w-[470px] mx-auto md:mx-0 md:max-w-[656px] mt-6">
              We specialize in building scalable, high-performance web
              applications with Laravel. Let's work together to bring your ideas
              to life.
            </p>
            <div
              class="flex gap-4 items-center mt-8 justify-center md:justify-start flex-wrap"
            >
              <NuxtLink to="/dashboard/inbox">
                <UButton size="lg" class="gap-2">
                  <UIcon name="i-lucide-rocket" />
                  Start Your Project
                </UButton>
              </NuxtLink>
              <NuxtLink to="/contact">
                <UButton size="lg" variant="outline"
                  >Contact us</UButton
                >
              </NuxtLink>
            </div>
          </div>
        </div>

        <div data-aos="fade-left">
          <NuxtImg 
            src="/images/CharacterwithLaptop.png" 
            alt="Hero Character"
            class="w-full max-w-lg mx-auto"
          />
        </div>
      </div>
    </section>

    <!-- Main Content Sections -->
    <ChooseUs />
    <ProjectsGrid />
    <Service />
    <WorkStep />
    <Technologies />
    <ContactUs />
  </div>
</template>
