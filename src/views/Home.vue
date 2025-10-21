<template>
  <div class="space-y-8">
    <!-- Hero Section -->
    <div
      class="bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white shadow-xl"
    >
      <h1 class="text-4xl md:text-5xl font-bold mb-4">
        Discover Amazing Events
      </h1>
      <p class="text-lg md:text-xl text-blue-100 mb-6 max-w-2xl">
        Connect with your community through exciting events, workshops, and
        gatherings
      </p>
      <button
        v-if="authStore.isAuthenticated"
        @click="showCreateModal = true"
        class="btn-white"
      >
        <svg
          class="w-5 h-5 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 4v16m8-8H4"
          />
        </svg>
        Create Event
      </button>
    </div>

    <!-- Search and Filter -->
    <div class="grid lg:grid-cols-4 gap-6">
      <!-- Main Search and Filters -->
      <div class="lg:col-span-3 space-y-6">
        <div class="bg-white rounded-xl shadow-md p-6">
          <!-- Search -->
          <div class="relative mb-4">
            <svg
              class="absolute left-3 top-3.5 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              v-model="searchQuery"
              @keyup.enter="handleSearch"
              type="text"
              placeholder="Search events by name, description, or location..."
              class="w-full pl-10 pr-24 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <button
              @click="handleSearch"
              class="absolute right-2 top-2 px-4 py-2 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all"
            >
              Search
            </button>
          </div>

          <!-- Status Filters -->
          <div class="flex flex-wrap gap-2">
            <button
              v-for="status in statuses"
              :key="status.value"
              @click="handleStatusChange(status.value)"
              :class="[
                'px-4 py-2 rounded-full text-sm font-medium transition-all',
                selectedStatus === status.value
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
              ]"
            >
              {{ status.label }}
            </button>
          </div>
        </div>

        <!-- Loading Skeleton -->
        <div v-if="loading" class="grid md:grid-cols-2 gap-6">
          <SkeletonLoader v-for="i in 6" :key="i" />
        </div>

        <div
          v-else-if="events.length === 0"
          class="bg-white rounded-xl shadow-md p-8"
        >
          <EmptyState
            title="No events found"
            description="We couldn't find any events matching your search criteria. Try adjusting your filters or create a new event!"
          >
            <template #icon>
              <svg
                class="w-12 h-12 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </template>
            <template #action>
              <div class="flex gap-3 justify-center">
                <button
                  @click="clearFilters"
                  class="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Clear Filters
                </button>
                <button
                  v-if="authStore.isAuthenticated"
                  @click="showCreateModal = true"
                  class="px-6 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
                >
                  Create Event
                </button>
              </div>
            </template>
          </EmptyState>
        </div>

        <div v-else class="grid md:grid-cols-2 gap-6">
          <EventCard
            v-for="event in events"
            :key="event.event_id"
            :event="event"
            @click="router.push(`/event/${event.event_id}`)"
          />
        </div>

        <!-- Pagination -->
        <div
          v-if="!loading && events.length > 0"
          class="flex justify-center items-center gap-2 mt-8"
        >
          <button
            @click="handlePageChange(currentPage - 1)"
            :disabled="currentPage === 1"
            class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <div class="flex gap-2">
            <button
              v-for="page in visiblePages"
              :key="page"
              @click="handlePageChange(page)"
              :class="[
                'px-4 py-2 rounded-lg font-medium transition-all',
                currentPage === page
                  ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white shadow-md'
                  : 'border border-gray-300 text-gray-700 hover:bg-gray-50',
              ]"
            >
              {{ page }}
            </button>
          </div>

          <button
            @click="handlePageChange(currentPage + 1)"
            :disabled="!hasMore"
            class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Category Sidebar -->
      <div class="lg:col-span-1">
        <CategoryFilter
          :selected-category="selectedCategory"
          @select="handleCategorySelect"
        />
      </div>
    </div>
  </div>

  <!-- Create Event Modal -->
  <CreateEventModal
    v-if="showCreateModal"
    @close="showCreateModal = false"
    @created="handleEventCreated"
  />
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore, useCategoryStore } from "../store";
import api from "../services/api";
import EventCard from "../components/EventCard.vue";
import CreateEventModal from "../components/CreateEventModal.vue";
import CategoryFilter from "../components/CategoryFilter.vue";
import EmptyState from "../components/EmptyState.vue";
import SkeletonLoader from "../components/SkeletonLoader.vue";

const router = useRouter();
const authStore = useAuthStore();
const categoryStore = useCategoryStore();

const events = ref([]);
const loading = ref(false);
const searchQuery = ref("");
const selectedCategory = ref("");
const selectedStatus = ref("");
const showCreateModal = ref(false);
const currentPage = ref(1);
const itemsPerPage = ref(9);
const hasMore = ref(true);

const statuses = [
  { value: "", label: "All Events" },
  { value: "OPEN", label: "Open for Registration" },
  { value: "ARCHIVE", label: "Past Events" },
];

const totalPages = computed(() => {
  if (events.value.length === itemsPerPage.value && hasMore.value) {
    return currentPage.value + 1;
  }
  return currentPage.value;
});

const visiblePages = computed(() => {
  const pages = [];
  const maxVisible = 5;
  const total = totalPages.value;

  if (total <= maxVisible) {
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
  } else {
    if (currentPage.value <= 3) {
      for (let i = 1; i <= Math.min(maxVisible, total); i++) {
        pages.push(i);
      }
    } else if (currentPage.value >= total - 2) {
      for (let i = Math.max(1, total - maxVisible + 1); i <= total; i++) {
        pages.push(i);
      }
    } else {
      for (let i = currentPage.value - 2; i <= currentPage.value + 2; i++) {
        pages.push(i);
      }
    }
  }

  return pages;
});

const fetchEvents = async () => {
  loading.value = true;
  try {
    const params = {
      limit: itemsPerPage.value,
      offset: (currentPage.value - 1) * itemsPerPage.value,
    };
    if (searchQuery.value) params.q = searchQuery.value;
    if (selectedCategory.value) params.category_id = selectedCategory.value;
    if (selectedStatus.value) params.status = selectedStatus.value;

    const response = await api.searchEvents(params);
    events.value = response.data;

    hasMore.value = response.data.length === itemsPerPage.value;
  } catch (error) {
    console.error("Failed to fetch events:", error);
  } finally {
    loading.value = false;
  }
};

const handleSearch = () => {
  currentPage.value = 1;
  fetchEvents();
};

const handleStatusChange = (statusValue) => {
  selectedStatus.value = statusValue;
  handleSearch();
};

const handleCategorySelect = (categoryId) => {
  selectedCategory.value = categoryId || "";
  handleSearch();
};

const handlePageChange = (page) => {
  currentPage.value = page;
  fetchEvents();
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const handleEventCreated = () => {
  showCreateModal.value = false;
  fetchEvents();
};

const clearFilters = () => {
  searchQuery.value = "";
  selectedCategory.value = "";
  selectedStatus.value = "";
  currentPage.value = 1;
  fetchEvents();
};

onMounted(() => {
  fetchEvents();
});
</script>

<style scoped>
.btn-white {
  @apply inline-flex items-center px-6 py-3 bg-white text-primary-600 rounded-lg font-medium 
         hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200;
}
</style>
