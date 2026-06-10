<script setup lang="ts">
import CvView from './views/CvView.vue'
</script>

<template>
  <div
    class="min-h-screen bg-slate-100 text-slate-900 antialiased"
  >
    <div
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/80 via-slate-100 to-slate-100"
    />
    <CvView />
  </div>
</template>
