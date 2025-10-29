<template>
  <div class="space-y-8">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">My Events</h1>
        <p class="text-gray-600 mt-2">Events you have created</p>
      </div>
      <button
        @click="showCreateModal = true"
        class="flex items-center px-6 py-3 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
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

    <!-- Loading -->
    <div v-if="loading" class="text-center py-12">
      <div
        class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"
      ></div>
      <p class="mt-4 text-gray-600">Loading your events...</p>
    </div>

    <!-- Empty State -->
    <div v-else-if="events.length === 0" class="text-center py-12">
      <svg
        class="w-24 h-24 mx-auto text-gray-300"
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
      <p class="mt-4 text-xl text-gray-600">
        You haven't created any events yet
      </p>
      <button
        @click="showCreateModal = true"
        class="mt-4 px-6 py-3 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
      >
        Create Your First Event
      </button>
    </div>

    <!-- Events Grid -->
    <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <EventCard
        v-for="event in events"
        :key="event.event_id"
        :event="event"
        @click="router.push(`/event/${event.event_id}`)"
      />
    </div>

    <!-- Create Event Modal -->
    <CreateEventModal
      v-if="showCreateModal"
      @close="showCreateModal = false"
      @created="handleEventCreated"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../services/api";
import EventCard from "../components/EventCard.vue";
import CreateEventModal from "../components/CreateEventModal.vue";

const router = useRouter();
const events = ref([]);
const loading = ref(false);
const showCreateModal = ref(false);

const fetchMyEvents = async () => {
  loading.value = true;
  try {
    const response = await api.searchEvents({ status: "MY_EVENTS" });
    events.value = response.data;
  } catch (error) {
    console.error("Failed to fetch events:", error);
  } finally {
    loading.value = false;
  }
};

const handleEventCreated = () => {
  showCreateModal.value = false;
  fetchMyEvents();
};

onMounted(() => {
  fetchMyEvents();
});
</script>
