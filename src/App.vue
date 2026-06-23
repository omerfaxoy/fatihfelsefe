<template>
  <div>
    <Header />
    <main class="mx-5 xs:mx-14 lg:!mx-auto lg:max-w-6xl">
      <MainContent />
      <Archive />
      <Schools />
    </main>
  </div>
</template>

<script setup>
import Header from './components/Header.vue'
import MainContent from './components/MainContent.vue'
import Archive from './components/Archive.vue'
import Schools from './components/Schools.vue'
</script>
