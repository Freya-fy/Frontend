<template>
  <div
    class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
  >
    <div
      class="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200/50"
    >
      <!-- Header -->
      <div
        class="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200/50 px-8 py-6 flex justify-between items-center rounded-t-3xl"
      >
        <div>
          <h2 class="text-2xl font-bold text-gray-900">
            {{ loadedDraftId ? "Edit Draft" : "Create New Event" }}
          </h2>
          <p class="text-gray-600 text-sm mt-1">
            Fill in your event details below
          </p>
        </div>
        <button
          @click="$emit('close')"
          class="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors"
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
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" class="p-8 space-y-8">
        <!-- Event Name -->
        <div class="group">
          <label class="block text-sm font-semibold text-gray-700 mb-3">
            Event Name *
          </label>
          <input
            v-model="formData.name"
            type="text"
            required
            class="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 placeholder-gray-400"
            placeholder="e.g., Tech Meetup 2025"
          />
        </div>

        <!-- Description -->
        <div class="group">
          <label class="block text-sm font-semibold text-gray-700 mb-3">
            Description *
          </label>
          <textarea
            v-model="formData.description"
            required
            rows="4"
            class="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 resize-none placeholder-gray-400"
            placeholder="Describe your event..."
          ></textarea>
        </div>

        <!-- Location -->
        <div class="group">
          <label class="block text-sm font-semibold text-gray-700 mb-3">
            Location *
          </label>
          <input
            v-model="formData.location"
            type="text"
            required
            class="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 placeholder-gray-400"
            placeholder="e.g., Convention Center"
          />
        </div>

        <!-- Date and Time -->
        <div class="grid md:grid-cols-2 gap-6">
          <div class="group">
            <label class="block text-sm font-semibold text-gray-700 mb-3">
              Start Date & Time *
            </label>
            <input
              v-model="formData.startDateTime"
              type="datetime-local"
              required
              class="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200"
            />
          </div>
          <div class="group">
            <label class="block text-sm font-semibold text-gray-700 mb-3">
              Registration Closes *
            </label>
            <input
              v-model="formData.closeDateTime"
              type="datetime-local"
              required
              class="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200"
            />
          </div>
        </div>

        <!-- Max Attendees -->
        <div class="group">
          <label class="block text-sm font-semibold text-gray-700 mb-3">
            Maximum Attendees *
          </label>
          <input
            v-model.number="formData.max_attendees"
            type="number"
            min="1"
            required
            class="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 placeholder-gray-400"
            placeholder="50"
          />
        </div>

        <!-- Categories -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-4">
            Categories
            <span class="text-gray-500 font-normal"
              >(Optional - Select multiple)</span
            >
          </label>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
            <label
              v-for="category in categoryStore.categories"
              :key="category.category_id"
              class="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-primary-300 transition-all duration-200"
              :class="{
                'bg-primary-50 border-primary-300 shadow-sm':
                  formData.category_ids.includes(category.category_id),
              }"
            >
              <input
                type="checkbox"
                :value="category.category_id"
                v-model="formData.category_ids"
                class="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span class="text-sm font-medium text-gray-700">{{
                category.name
              }}</span>
            </label>
          </div>
          <p class="text-sm text-gray-500 mt-3">
            Selected:
            <span class="font-semibold text-primary-600">{{
              formData.category_ids.length
            }}</span>
            categories
          </p>
        </div>

        <!-- Messages -->
        <div
          v-if="errorMessage"
          class="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-3"
        >
          <svg
            class="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p class="text-red-700 text-sm">{{ errorMessage }}</p>
        </div>

        <div
          v-if="draftMessage"
          class="p-4 bg-green-50 border border-green-200 rounded-xl flex items-start space-x-3"
        >
          <svg
            class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p class="text-green-700 text-sm">{{ draftMessage }}</p>
        </div>

        <!-- Actions -->
        <div class="border-t border-gray-200 pt-6">
          <!-- Actions Container -->
          <div
            class="text-sm flex flex-col sm:flex-row gap-4 justify-between items-center"
          >
            <!-- Draft Actions -->
            <div class="flex gap-3">
              <button
                type="button"
                @click="handleSaveDraft"
                class="px-4 py-2.5 bg-white border border-primary-600 text-primary-600 rounded-lg font-medium hover:bg-primary-50 transition-colors flex items-center"
              >
                <svg
                  class="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                  />
                </svg>
                Save Draft
              </button>
              <button
                type="button"
                @click="showDrafts = true"
                class="px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center"
              >
                <svg
                  class="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Load Draft ({{ eventDrafts.length }})
              </button>
            </div>

            <!-- Submit Actions -->
            <div class="flex gap-3">
              <button
                type="button"
                @click="$emit('close')"
                class="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="loading"
                class="px-6 py-2.5 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50"
              >
                {{ loading ? "Creating..." : "Create Event" }}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  </div>

  <!-- Drafts Modal -->
  <DraftsModal
    v-if="showDrafts"
    @close="showDrafts = false"
    @load="loadDraft"
  />
</template>

<script setup>
// JavaScript部分保持不变
import { ref, reactive, onMounted, watch } from "vue";
import { useCategoryStore, useAuthStore } from "../store";
import api from "../services/api";
import DraftsModal from "./DraftsModal.vue";

const emit = defineEmits(["close", "created", "draft-used"]);
const categoryStore = useCategoryStore();
const authStore = useAuthStore();

const props = defineProps({
  draft: {
    type: Object,
    default: null,
  },
});

const loading = ref(false);
const errorMessage = ref("");
const draftMessage = ref("");
const showDrafts = ref(false);
const eventDrafts = ref([]);
const loadedDraftId = ref(null);

const formData = reactive({
  name: "",
  description: "",
  location: "",
  startDateTime: "",
  closeDateTime: "",
  max_attendees: 50,
  category_ids: [],
});

// ✅ 加载草稿列表（只加载当前用户的）
const loadDraftList = () => {
  try {
    const currentUserId = authStore.user?.user_id;

    if (!currentUserId) {
      eventDrafts.value = [];
      return;
    }

    const allDrafts = JSON.parse(localStorage.getItem("event_drafts") || "[]");
    const userDrafts = allDrafts.filter(
      (draft) => draft.userId === currentUserId
    );

    eventDrafts.value = userDrafts;
    console.log(
      `✅ Loaded ${userDrafts.length} drafts for user ${currentUserId}`
    );
  } catch (error) {
    console.error("Failed to load drafts:", error);
    eventDrafts.value = [];
  }
};

// ✅ 保存草稿（带用户ID）
const handleSaveDraft = () => {
  try {
    const currentUserId = authStore.user?.user_id;

    if (!currentUserId) {
      errorMessage.value = "You must be logged in to save drafts";
      return;
    }

    const allDrafts = JSON.parse(localStorage.getItem("event_drafts") || "[]");

    if (loadedDraftId.value) {
      // 更新现有草稿
      const index = allDrafts.findIndex(
        (d) => d.id === loadedDraftId.value && d.userId === currentUserId
      );

      if (index !== -1) {
        allDrafts[index] = {
          id: loadedDraftId.value,
          userId: currentUserId,
          ...formData,
          updatedAt: Date.now(),
          createdAt: allDrafts[index].createdAt,
        };
        localStorage.setItem("event_drafts", JSON.stringify(allDrafts));
        draftMessage.value = "Draft updated successfully!";
      }
    } else {
      // 创建新草稿
      const draft = {
        id: Date.now(),
        userId: currentUserId,
        ...formData,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      allDrafts.push(draft);
      localStorage.setItem("event_drafts", JSON.stringify(allDrafts));
      loadedDraftId.value = draft.id;
      draftMessage.value = "Draft saved successfully!";
    }

    setTimeout(() => {
      draftMessage.value = "";
    }, 3000);

    loadDraftList();
  } catch (error) {
    console.error("Failed to save draft:", error);
    errorMessage.value = "Failed to save draft";
  }
};

// 加载草稿到表单
const loadDraft = (draft) => {
  formData.name = draft.name || "";
  formData.description = draft.description || "";
  formData.location = draft.location || "";
  formData.startDateTime = draft.startDateTime || "";
  formData.closeDateTime = draft.closeDateTime || "";
  formData.max_attendees = draft.max_attendees || 50;
  formData.category_ids = Array.isArray(draft.category_ids)
    ? [...draft.category_ids]
    : [];

  loadedDraftId.value = draft.id;
  showDrafts.value = false;
  draftMessage.value = "Draft loaded successfully!";
  setTimeout(() => {
    draftMessage.value = "";
  }, 3000);
};

// ✅ 提交表单
const handleSubmit = async () => {
  loading.value = true;
  errorMessage.value = "";

  try {
    const startTimestamp = new Date(formData.startDateTime).getTime();
    const closeTimestamp = new Date(formData.closeDateTime).getTime();

    const eventData = {
      name: formData.name,
      description: formData.description,
      location: formData.location,
      start: startTimestamp,
      close_registration: closeTimestamp,
      max_attendees: formData.max_attendees,
    };

    // ✅ 只在有选择分类时才添加 category_ids
    if (formData.category_ids.length > 0) {
      eventData.category_ids = formData.category_ids;
    }

    console.log("📤 Submitting event data:", eventData);
    console.log("📊 Categories selected:", formData.category_ids.length);

    await api.createEvent(eventData);

    // ✅ 发布成功后，通知父组件删除草稿
    if (loadedDraftId.value) {
      emit("draft-used", loadedDraftId.value);
    }

    emit("created");
  } catch (error) {
    console.error("❌ Failed to create event:", error);
    errorMessage.value =
      error.response?.data?.error_message || "Failed to create event";
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadDraftList();
});

// 如果通过 prop 传入 draft，则加载到表单
const applyDraftToForm = (d) => {
  if (!d) {
    loadedDraftId.value = null;
    return;
  }

  formData.name = d.name || "";
  formData.description = d.description || "";
  formData.location = d.location || "";
  formData.startDateTime = d.startDateTime || "";
  formData.closeDateTime = d.closeDateTime || "";
  formData.max_attendees = d.max_attendees ?? 50;
  formData.category_ids = Array.isArray(d.category_ids)
    ? [...d.category_ids]
    : [];

  loadedDraftId.value = d.id;
  console.log("✅ Draft loaded from prop:", d.id);
};

watch(
  () => props.draft,
  (d) => {
    if (d) applyDraftToForm(d);
  },
  { immediate: true }
);
</script>
