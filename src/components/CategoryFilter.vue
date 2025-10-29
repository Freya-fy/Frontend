<template>
  <div class="bg-white rounded-xl shadow-md p-6">
    <h3 class="text-lg font-semibold text-gray-900 mb-4">Filter by Category</h3>

    <!-- All Categories Button -->
    <button
      @click="$emit('select', null)"
      :class="[
        'w-full text-left px-4 py-3 rounded-lg mb-2 transition-all',
        !selectedCategory
          ? 'bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white shadow-md'
          : 'bg-gray-50 text-gray-700 hover:bg-gray-100',
      ]"
    >
      <div class="flex items-center justify-between">
        <span class="font-medium">All Categories</span>
        <svg
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
          />
        </svg>
      </div>
    </button>

    <!-- Category List -->
    <div v-if="categoryStore.loading" class="text-center py-4">
      <div
        class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"
      ></div>
    </div>

    <div v-else class="space-y-2">
      <button
        v-for="category in categoryStore.categories"
        :key="category.category_id"
        @click="$emit('select', category.category_id)"
        :class="[
          'w-full text-left px-4 py-3 rounded-lg transition-all',
          selectedCategory === category.category_id
            ? 'bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white shadow-md transform scale-105'
            : 'bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow',
        ]"
      >
        <div class="flex items-center justify-between">
          <div class="flex-1">
            <p class="font-medium">{{ category.name }}</p>
            <p
              v-if="
                category.description &&
                selectedCategory === category.category_id
              "
              class="text-sm mt-1 opacity-90"
            >
              {{ category.description }}
            </p>
          </div>
          <svg
            v-if="selectedCategory === category.category_id"
            class="w-5 h-5 ml-2 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span v-else class="ml-2 text-xs text-gray-400">
            {{ getCategoryIcon(category.name) }}
          </span>
        </div>
      </button>
    </div>

    <!-- Category Count Summary -->
    <div v-if="eventCounts" class="mt-6 pt-6 border-t">
      <h4 class="text-sm font-medium text-gray-700 mb-3">Event Distribution</h4>
      <div class="space-y-2">
        <div
          v-for="category in topCategories"
          :key="category.category_id"
          class="flex items-center justify-between text-sm"
        >
          <span class="text-gray-600">{{ category.name }}</span>
          <span class="font-medium text-primary-600">{{ category.count }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useCategoryStore } from "../store";

const props = defineProps({
  selectedCategory: {
    type: [Number, String, null],
    default: null,
  },
  eventCounts: {
    type: Object,
    default: null,
  },
});

defineEmits(["select"]);

const categoryStore = useCategoryStore();

const topCategories = computed(() => {
  if (!props.eventCounts) return [];

  return Object.entries(props.eventCounts)
    .map(([id, count]) => {
      const category = categoryStore.categories.find(
        (c) => c.category_id === parseInt(id)
      );
      return category ? { ...category, count } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
});

const getCategoryIcon = (name) => {
  const icons = {
    Technology: "💻",
    Business: "💼",
    Arts: "🎨",
    Sports: "⚽",
    Education: "📚",
    Social: "🎉",
    Music: "🎵",
    Food: "🍔",
    Health: "💪",
    Career: "🎯",
  };
  return icons[name] || "📌";
};
</script>
