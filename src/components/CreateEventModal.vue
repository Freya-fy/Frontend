<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
  >
    <div
      class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
    >
      <!-- Header -->
      <div
        class="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center"
      >
        <h2 class="text-2xl font-bold text-gray-900">Create New Event</h2>
        <button
          @click="$emit('close')"
          class="text-gray-400 hover:text-gray-600"
        >
          <svg
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" class="p-6 space-y-6">
        <!-- Event Name -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Event Name *
          </label>
          <input
            v-model="formData.name"
            type="text"
            required
            class="input-field"
            placeholder="e.g., Tech Meetup 2025"
          />
        </div>

        <!-- Description -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Description *
          </label>
          <textarea
            v-model="formData.description"
            required
            rows="4"
            class="input-field"
            placeholder="Describe your event..."
          ></textarea>
        </div>

        <!-- Location -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Location *
          </label>
          <input
            v-model="formData.location"
            type="text"
            required
            class="input-field"
            placeholder="e.g., Convention Center"
          />
        </div>

        <!-- Date and Time -->
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Start Date & Time *
            </label>
            <input
              v-model="formData.startDateTime"
              type="datetime-local"
              required
              class="input-field"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Registration Closes *
            </label>
            <input
              v-model="formData.closeDateTime"
              type="datetime-local"
              required
              class="input-field"
            />
          </div>
        </div>

        <!-- Max Attendees -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Maximum Attendees *
          </label>
          <input
            v-model.number="formData.max_attendees"
            type="number"
            min="1"
            required
            class="input-field"
            placeholder="50"
          />
        </div>

        <!-- Categories -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Categories (Select multiple)
          </label>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
            <label
              v-for="category in categoryStore.categories"
              :key="category.category_id"
              class="flex items-center space-x-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <input
                type="checkbox"
                :value="category.category_id"
                v-model="formData.category_ids"
                class="rounded text-primary-600 focus:ring-primary-500"
              />
              <span class="text-sm">{{ category.name }}</span>
            </label>
          </div>
        </div>

        <!-- Error Message -->
        <div
          v-if="errorMessage"
          class="p-4 bg-red-50 border border-red-200 rounded-lg"
        >
          <p class="text-red-700 text-sm">{{ errorMessage }}</p>
        </div>

        <!-- Actions -->
        <div class="flex justify-end space-x-3 pt-4 border-t">
          <button
            type="button"
            @click="$emit('close')"
            class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            :disabled="loading"
            class="px-6 py-2 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50"
          >
            {{ loading ? "Creating..." : "Create Event" }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useCategoryStore } from "../store";
import api from "../services/api";

const emit = defineEmits(["close", "created"]);
const categoryStore = useCategoryStore();

const loading = ref(false);
const errorMessage = ref("");

const formData = reactive({
  name: "",
  description: "",
  location: "",
  startDateTime: "",
  closeDateTime: "",
  max_attendees: 50,
  category_ids: [],
});

const handleSubmit = async () => {
  loading.value = true;
  errorMessage.value = "";

  try {
    // 将日期时间转换为时间戳（毫秒）
    const startTimestamp = new Date(formData.startDateTime).getTime();
    const closeTimestamp = new Date(formData.closeDateTime).getTime();

    // 验证时间
    const now = Date.now();
    if (startTimestamp <= now) {
      errorMessage.value = "Event start time must be in the future";
      loading.value = false;
      return;
    }

    if (closeTimestamp >= startTimestamp) {
      errorMessage.value = "Registration must close before the event starts";
      loading.value = false;
      return;
    }

    const eventData = {
      name: formData.name,
      description: formData.description,
      location: formData.location,
      start: Math.floor(startTimestamp / 1000), // 转换为秒
      close_registration: Math.floor(closeTimestamp / 1000), // 转换为秒
      max_attendees: formData.max_attendees,
      category_ids: formData.category_ids,
    };

    await api.createEvent(eventData);
    emit("created");
  } catch (error) {
    errorMessage.value =
      error.response?.data?.error_message || "Failed to create event";
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.input-field {
  @apply w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent;
}
</style>
