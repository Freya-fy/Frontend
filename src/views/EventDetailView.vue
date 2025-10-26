<template>
  <div v-if="loading" class="text-center py-12">
    <div
      class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"
    ></div>
  </div>

  <div v-else-if="event" class="max-w-4xl mx-auto">
    <!-- Back Button -->
    <button
      @click="router.go(-1)"
      class="flex items-center text-gray-600 hover:text-gray-900 mb-6"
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
          d="M15 19l-7-7 7-7"
        />
      </svg>
      Back
    </button>

    <!-- Event Header -->
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
      <div class="h-3 bg-gradient-to-r from-primary-500 to-purple-500"></div>

      <div class="p-8">
        <div class="flex justify-between items-start mb-4">
          <h1 class="text-3xl md:text-4xl font-bold text-gray-900">
            {{ event.name }}
          </h1>
          <span
            :class="[
              'px-4 py-2 rounded-full text-sm font-medium',
              isRegistrationOpen
                ? 'bg-green-100 text-green-700'
                : event.close_registration === -1
                ? 'bg-orange-100 text-orange-700'
                : 'bg-gray-100 text-gray-600',
            ]"
          >
            {{
              isRegistrationOpen
                ? "🟢 Open for Registration"
                : event.close_registration === -1
                ? "🟠 Archived"
                : "🔴 Registration Closed"
            }}
          </span>
        </div>

        <!-- Categories -->
        <div
          v-if="event.categories && event.categories.length"
          class="flex flex-wrap gap-2 mb-6"
        >
          <span
            v-for="category in event.categories"
            :key="category.category_id"
            class="px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium"
          >
            {{ category.name }}
          </span>
        </div>

        <!-- Event Details Grid -->
        <div class="grid md:grid-cols-2 gap-6 mb-6">
          <div class="flex items-start space-x-3">
            <svg
              class="w-6 h-6 text-primary-600 mt-1"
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
            <div>
              <p class="text-sm text-gray-500">Event Date</p>
              <p class="text-gray-900 font-medium">
                {{ formatDate(event.start) }}
              </p>
            </div>
          </div>

          <div class="flex items-start space-x-3">
            <svg
              class="w-6 h-6 text-primary-600 mt-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <div>
              <p class="text-sm text-gray-500">Location</p>
              <p class="text-gray-900 font-medium">{{ event.location }}</p>
            </div>
          </div>

          <div class="flex items-start space-x-3">
            <svg
              class="w-6 h-6 text-primary-600 mt-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <div>
              <p class="text-sm text-gray-500">Organized by</p>
              <p class="text-gray-900 font-medium">
                {{ event.creator?.first_name }} {{ event.creator?.last_name }}
              </p>
            </div>
          </div>

          <div class="flex items-start space-x-3">
            <svg
              class="w-6 h-6 text-primary-600 mt-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <div>
              <p class="text-sm text-gray-500">Attendees</p>
              <p class="text-gray-900 font-medium">
                {{ event.number_attending }} / {{ event.max_attendees }}
              </p>
            </div>
          </div>

          <div class="flex items-start space-x-3">
            <svg
              class="w-6 h-6 text-primary-600 mt-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <p class="text-sm text-gray-500">Registration Closes</p>
              <p class="text-gray-900 font-medium">
                {{ formatDate(event.close_registration) }}
              </p>
            </div>
          </div>
        </div>

        <!-- Description -->
        <div class="border-t pt-6 mb-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-3">
            About this event
          </h3>
          <p class="text-gray-700 whitespace-pre-wrap">
            {{ event.description }}
          </p>
        </div>

        <!-- Action Buttons -->
        <div v-if="authStore.isAuthenticated" class="flex gap-3">
          <button
            v-if="!isCreator && isRegistrationOpen && !isRegistered"
            @click="handleRegister"
            :disabled="registering"
            class="flex-1 px-6 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50"
          >
            {{ registering ? "Registering..." : "Register for Event" }}
          </button>

          <div
            v-if="!isCreator && isRegistered"
            class="flex-1 px-6 py-3 bg-green-100 text-green-700 rounded-lg font-medium text-center flex items-center justify-center"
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
                d="M5 13l4 4L19 7"
              />
            </svg>
            You are registered
          </div>

          <button
            v-if="isCreator"
            @click="showEditModal = true"
            class="px-6 py-3 border-2 border-primary-600 text-primary-600 rounded-lg font-medium hover:bg-primary-50 transition-colors"
          >
            Edit Event
          </button>

          <button
            v-if="isCreator"
            @click="handleDelete"
            :disabled="deleting"
            class="px-6 py-3 border-2 border-red-600 text-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors disabled:opacity-50"
          >
            {{ deleting ? "Deleting..." : "Delete Event" }}
          </button>
        </div>
      </div>
    </div>

    <!-- Attendees (Only for creator) -->
    <div
      v-if="isCreator && event.attendees && event.attendees.length > 0"
      class="bg-white rounded-2xl shadow-lg p-6 mb-6"
    >
      <h3 class="text-xl font-bold text-gray-900 mb-4">
        Attendees ({{ event.attendees.length }})
      </h3>
      <div class="grid md:grid-cols-2 gap-3">
        <div
          v-for="attendee in event.attendees"
          :key="attendee.user_id"
          class="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
        >
          <div
            class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center"
          >
            <span class="text-primary-600 font-medium">
              {{ attendee.first_name[0] }}{{ attendee.last_name[0] }}
            </span>
          </div>
          <div>
            <p class="font-medium text-gray-900">
              {{ attendee.first_name }} {{ attendee.last_name }}
            </p>
            <p class="text-sm text-gray-500">{{ attendee.email }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Questions Section -->
    <QuestionList
      :event-id="event.event_id"
      :questions="event.questions || []"
      :is-creator="isCreator"
      :is-registered="isRegistered"
      @question-added="fetchEvent"
      @question-deleted="fetchEvent"
    />
  </div>

  <!-- Edit Event Modal -->
  <EditEventModal
    v-if="showEditModal"
    :event="event"
    @close="showEditModal = false"
    @updated="handleEventUpdated"
  />
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "../store";
import api from "../services/api";
import QuestionList from "../components/QuestionList.vue";
import EditEventModal from "../components/EditEventModal.vue";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const event = ref(null);
const loading = ref(false);
const registering = ref(false);
const deleting = ref(false);
const showEditModal = ref(false);

// ✅ 完全依赖后端数据，不使用 localStorage
const isRegistered = computed(() => {
  if (!authStore.currentUser || !event.value) return false;

  // 使用后端返回的 is_registered 字段
  return event.value.is_registered === true;
});

const isCreator = computed(() => {
  return (
    authStore.currentUser &&
    event.value &&
    authStore.currentUser.user_id === event.value.creator?.creator_id
  );
});

const isRegistrationOpen = computed(() => {
  if (!event.value) return false;
  if (event.value.close_registration === -1) return false;
  return event.value.close_registration > Date.now();
});

const fetchEvent = async () => {
  loading.value = true;
  try {
    const response = await api.getEvent(route.params.id);
    event.value = response.data;

    console.log("✅ Event loaded:", {
      event_id: event.value.event_id,
      is_registered: event.value.is_registered,
      is_creator: isCreator.value,
    });
  } catch (error) {
    console.error("❌ Failed to fetch event:", error);
    alert("Failed to load event details");
  } finally {
    loading.value = false;
  }
};

const handleRegister = async () => {
  registering.value = true;
  try {
    await api.registerForEvent(event.value.event_id);

    console.log("✅ Registration successful");

    // 重新获取事件数据以更新 is_registered 状态
    await fetchEvent();

    alert("Successfully registered for the event!");
  } catch (error) {
    console.error("❌ Registration error:", error);

    if (error.response?.status === 403) {
      // 如果是403，可能已经注册，刷新数据确认
      await fetchEvent();
      alert("You are already registered for this event!");
    } else {
      alert(
        error.response?.data?.error_message || "Failed to register for event"
      );
    }
  } finally {
    registering.value = false;
  }
};

const handleDelete = async () => {
  if (
    confirm(
      "Are you sure you want to delete this event? This action cannot be undone."
    )
  ) {
    deleting.value = true;
    try {
      await api.deleteEvent(event.value.event_id);
      alert("Event deleted successfully");
      router.push("/my-events");
    } catch (error) {
      console.error("❌ Delete error:", error);
      alert(error.response?.data?.error_message || "Failed to delete event");
    } finally {
      deleting.value = false;
    }
  }
};

const handleEventUpdated = async () => {
  showEditModal.value = false;
  await fetchEvent();
  alert("Event updated successfully!");
};

const formatDate = (timestamp) => {
  if (!timestamp || timestamp <= 0) {
    return "TBD";
  }

  const date = new Date(timestamp);

  if (isNaN(date.getTime())) {
    return "TBD";
  }

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

onMounted(async () => {
  await fetchEvent();
});
</script>
