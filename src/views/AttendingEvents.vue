<template>
  <div class="space-y-8">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Attending Events</h1>
      <p class="text-gray-600 mt-2">Events you're registered for</p>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="text-center py-12">
      <div
        class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"
      ></div>
      <p class="mt-4 text-gray-600">Loading events...</p>
    </div>

    <!-- Empty State -->
    <div v-else-if="filteredEvents.length === 0" class="text-center py-12">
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
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
      <p class="mt-4 text-xl text-gray-600">
        You're not registered for any events
      </p>
      <router-link
        to="/"
        class="inline-block mt-4 px-6 py-3 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
      >
        Browse Events
      </router-link>
    </div>

    <!-- Events Grid -->
    <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <EventCard
        v-for="event in filteredEvents"
        :key="event.event_id"
        :event="event"
        @click="router.push(`/event/${event.event_id}`)"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../store"; // ✅ 导入 authStore
import api from "../services/api";
import EventCard from "../components/EventCard.vue";
import { filterVisibleEvents } from "../utils/eventFilters"; // ✅ 导入工具函数

const router = useRouter();
const authStore = useAuthStore(); // ✅ 使用 authStore

const events = ref([]);
const loading = ref(false);

// ✅ 获取当前用户ID
const currentUserId = computed(() => authStore.user?.user_id || null);

// ✅ 过滤后的事件列表
const filteredEvents = computed(() => {
  // 手动归档的事件不应该出现在"参加的事件"列表中
  // 因为创建者已经取消了活动
  return filterVisibleEvents(events.value, currentUserId.value);
});

const fetchAttendingEvents = async () => {
  loading.value = true;
  try {
    const response = await api.searchEvents({ status: "ATTENDING" });
    events.value = response.data;
    console.log(`Loaded ${events.value.length} attending events`);
  } catch (error) {
    console.error("Failed to fetch events:", error);
    events.value = [];
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchAttendingEvents();
});
</script>
