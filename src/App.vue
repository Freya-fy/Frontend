<template>
  <div class="min-h-screen bg-gradient-to-r from-blue-100 to-purple-100">
    <Navbar />
    <main class="container mx-auto px-4 py-8">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import Navbar from "./components/Navbar.vue";
import { useCategoryStore } from "./store";

const categoryStore = useCategoryStore();

onMounted(() => {
  categoryStore.fetchCategories();
});
</script>

<style>
@import "./style.css";
</style>
