<template>
  <div
    class="min-h-screen bg-white/40 backdrop-blur-md py-8 rounded-2xl shadow-lg"
  >
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">My Profile</h1>
        <p class="text-xl text-gray-600">
          View your events and personal information
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Sidebar - User Info -->
        <div class="lg:col-span-1">
          <div class="sticky top-8 space-y-6">
            <!-- User Card -->
            <div
              class="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
            >
              <!-- Avatar -->
              <div class="flex flex-col items-center mb-4">
                <div
                  class="w-24 h-24 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-3"
                >
                  {{ userInitials }}
                </div>
                <h2 class="text-xl font-bold text-gray-900">
                  {{ userFullName }}
                </h2>
                <p class="text-gray-500 text-sm">{{ authStore.user?.email }}</p>
              </div>

              <!-- Stats -->
              <div class="grid grid-cols-2 gap-4 text-center">
                <div class="bg-gray-50 rounded-lg p-3">
                  <div class="text-2xl font-bold text-gray-900">
                    {{ createdEvents.length }}
                  </div>
                  <div class="text-xs text-gray-500">Created</div>
                </div>
                <div class="bg-gray-50 rounded-lg p-3">
                  <div class="text-2xl font-bold text-gray-900">
                    {{ attendingEvents.length }}
                  </div>
                  <div class="text-xs text-gray-500">Attending</div>
                </div>
              </div>
            </div>

            <!-- Quick Actions -->
            <div
              class="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
            >
              <h3 class="text-lg font-semibold text-gray-900 mb-4">
                Quick Actions
              </h3>
              <div class="space-y-3">
                <button
                  @click="router.push('/')"
                  class="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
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
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  Browse Events
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Content -->
        <div class="lg:col-span-3">
          <!-- Tabs Navigation -->
          <div
            class="flex gap-3 mb-8 bg-white rounded-2xl shadow-lg border border-gray-200 p-2"
          >
            <button
              v-for="tab in tabs"
              :key="tab.value"
              @click="activeTab = tab.value"
              :class="[
                'flex-1 px-4 py-2 rounded-2xl font-medium transition-all duration-300 text-center select-none',
                'min-w-0 truncate border',
                activeTab === tab.value
                  ? 'bg-gradient-to-r from-teal-400 via-sky-500 to-indigo-500 text-white shadow-md shadow-sky-200 scale-105'
                  : 'bg-white/70 backdrop-blur-sm text-gray-700 border-gray-200 hover:border-sky-300 hover:shadow-md hover:shadow-sky-100 hover:scale-[1.03]',
              ]"
            >
              {{ tab.label }}
            </button>
          </div>

          <!-- Tab Content -->
          <div class="space-y-8">
            <!-- My Created Events -->
            <div v-if="activeTab === 'created'" class="space-y-6">
              <div class="flex items-center justify-between">
                <h2 class="text-2xl font-bold text-gray-900">
                  My Created Events
                </h2>
                <span
                  class="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full"
                >
                  {{ createdEvents.length }} events
                </span>
              </div>

              <div v-if="loading" class="flex justify-center py-12">
                <div
                  class="animate-spin rounded-full h-12 w-12 border-t-4 border-primary-600"
                ></div>
              </div>

              <div
                v-else-if="createdEvents.length === 0"
                class="text-center py-12 bg-white rounded-2xl shadow-lg border border-gray-200"
              >
                <div
                  class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <svg
                    class="w-8 h-8 text-gray-400"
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
                </div>
                <h3 class="text-lg font-semibold text-gray-900 mb-2">
                  No events created yet
                </h3>
                <p class="text-gray-500 mb-4">
                  You haven't created any events yet.
                </p>
              </div>

              <div v-else class="grid md:grid-cols-2 gap-6">
                <EventCard
                  v-for="event in createdEvents"
                  :key="event.event_id"
                  :event="event"
                  @click="router.push(`/event/${event.event_id}`)"
                  class="transform hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
                />
              </div>
            </div>

            <!-- Events I'm Attending -->
            <div v-if="activeTab === 'attending'" class="space-y-6">
              <div class="flex items-center justify-between">
                <h2 class="text-2xl font-bold text-gray-900">
                  Events I'm Attending
                </h2>
                <span
                  class="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full"
                >
                  {{ attendingEvents.length }} events
                </span>
              </div>

              <div v-if="loading" class="flex justify-center py-12">
                <div
                  class="animate-spin rounded-full h-12 w-12 border-t-4 border-primary-600"
                ></div>
              </div>

              <div
                v-else-if="attendingEvents.length === 0"
                class="text-center py-12 bg-white rounded-2xl shadow-lg border border-gray-200"
              >
                <div
                  class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <svg
                    class="w-8 h-8 text-gray-400"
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
                </div>
                <h3 class="text-lg font-semibold text-gray-900 mb-2">
                  Not attending any events yet
                </h3>
                <p class="text-gray-500 mb-4">
                  Browse events and register to see them here!
                </p>
                <button
                  @click="router.push('/')"
                  class="px-6 py-3 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                >
                  Browse Events
                </button>
              </div>

              <div v-else class="grid md:grid-cols-2 gap-6">
                <EventCard
                  v-for="event in attendingEvents"
                  :key="event.event_id"
                  :event="event"
                  @click="router.push(`/event/${event.event_id}`)"
                  class="transform hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
                />
              </div>
            </div>

            <!-- Personal Information -->
            <div
              v-if="activeTab === 'profile'"
              class="bg-white rounded-2xl shadow-lg border border-gray-200 p-8"
            >
              <h2 class="text-2xl font-bold text-gray-900 mb-6">
                Personal Information
              </h2>
              <div class="space-y-6">
                <!-- User Details -->
                <div class="grid md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2"
                      >First Name</label
                    >
                    <div class="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">
                      {{ userInfo.firstName || "Not set" }}
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2"
                      >Last Name</label
                    >
                    <div class="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">
                      {{ userInfo.lastName || "Not set" }}
                    </div>
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >Email</label
                  >
                  <div class="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">
                    {{ userInfo.email }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../store";
import api from "../services/api";
import EventCard from "../components/EventCard.vue";

const router = useRouter();
const authStore = useAuthStore();

const activeTab = ref("created");
const loading = ref(false);

// Events data
const createdEvents = ref([]);
const attendingEvents = ref([]);

// User information
const userInfo = ref({
  firstName: "",
  lastName: "",
  email: "",
});

// Tabs definition
const tabs = [
  { value: "created", label: "My Events" },
  { value: "attending", label: "Attending" },
  { value: "profile", label: "Profile" },
];

// Computed properties
const userFullName = computed(() => {
  return (
    `${userInfo.value.firstName} ${userInfo.value.lastName}`.trim() || "User"
  );
});

const userInitials = computed(() => {
  const first = userInfo.value.firstName?.[0] || "";
  const last = userInfo.value.lastName?.[0] || "";
  return (first + last).toUpperCase() || "U";
});

// Methods
const fetchUserEvents = async () => {
  loading.value = true;
  try {
    // Fetch created events
    const createdResponse = await api.searchEvents({ status: "MY_EVENTS" });
    createdEvents.value = createdResponse.data;

    // Fetch attending events
    const attendingResponse = await api.searchEvents({ status: "ATTENDING" });
    attendingEvents.value = attendingResponse.data;
  } catch (error) {
    console.error("Failed to fetch user events:", error);
  } finally {
    loading.value = false;
  }
};

const loadUserProfile = () => {
  const user = authStore.user;
  if (user) {
    userInfo.value = {
      firstName: user.first_name || "",
      lastName: user.last_name || "",
      email: user.email || "",
    };
  }
};

onMounted(() => {
  loadUserProfile();
  fetchUserEvents();
});
</script>
