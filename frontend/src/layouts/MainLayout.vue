<script setup lang="ts">
</script>

<template>
  <div class="main-layout">
    <!-- Future header component here -->
    
    <!-- Main content area -->
    <main class="main-content">
      <router-view />
    </main>
    
    <!-- Future footer component here -->
  </div>
</template>

<style scoped>
.main-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}
</style>
