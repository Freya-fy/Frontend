<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[60]"
  >
    <div
      class="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
    >
      <!-- Header -->
      <div
        class="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center"
      >
        <div>
          <h2 class="text-2xl font-bold text-gray-900">Event Drafts</h2>
          <p class="text-sm text-gray-500 mt-1">
            Manage your saved event drafts
          </p>
        </div>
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

      <!-- Drafts List -->
      <div class="p-6">
        <div v-if="drafts.length === 0" class="text-center py-12">
          <svg
            class="w-16 h-16 mx-auto mb-3 text-gray-300"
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
          <p class="text-gray-500">No drafts saved</p>
          <p class="text-sm text-gray-400 mt-1">
            Your saved drafts will appear here
          </p>
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="draft in sortedDrafts"
            :key="draft.id"
            class="border border-gray-200 rounded-lg p-5 hover:border-primary-300 hover:shadow-md transition-all"
          >
            <!-- Draft Header -->
            <div class="flex justify-between items-start mb-3">
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-gray-900">
                  {{ draft.name || "Untitled Event" }}
                </h3>
                <div
                  class="flex items-center space-x-3 mt-1 text-xs text-gray-500"
                >
                  <span class="flex items-center">
                    <svg
                      class="w-3 h-3 mr-1"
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
                    Created: {{ formatDate(draft.createdAt) }}
                  </span>
                  <span class="flex items-center">
                    <svg
                      class="w-3 h-3 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                    Updated: {{ formatDate(draft.updatedAt) }}
                  </span>
                </div>
              </div>
              <div class="flex space-x-2 ml-4">
                <button
                  @click="$emit('load', draft)"
                  class="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  title="Load draft"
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
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                    />
                  </svg>
                </button>
                <button
                  @click="handleDelete(draft.id)"
                  class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete draft"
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
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <!-- Draft Details -->
            <div class="space-y-2">
              <p
                v-if="draft.description"
                class="text-sm text-gray-600 line-clamp-2"
              >
                {{ draft.description }}
              </p>

              <div class="flex flex-wrap gap-4 text-sm text-gray-500">
                <span v-if="draft.location" class="flex items-center">
                  <svg
                    class="w-4 h-4 mr-1"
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
                  </svg>
                  {{ draft.location }}
                </span>

                <span v-if="draft.max_attendees" class="flex items-center">
                  <svg
                    class="w-4 h-4 mr-1"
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
                  Max: {{ draft.max_attendees }}
                </span>

                <span v-if="draft.startDateTime" class="flex items-center">
                  <svg
                    class="w-4 h-4 mr-1"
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
                  {{ formatEventDate(draft.startDateTime) }}
                </span>
              </div>

              <!-- Categories -->
              <div
                v-if="draft.category_ids && draft.category_ids.length > 0"
                class="flex flex-wrap gap-2 mt-2"
              >
                <span
                  v-for="categoryId in draft.category_ids.slice(0, 3)"
                  :key="categoryId"
                  class="px-2 py-1 bg-primary-50 text-primary-700 rounded-full text-xs"
                >
                  {{ getCategoryName(categoryId) }}
                </span>
                <span
                  v-if="draft.category_ids.length > 3"
                  class="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                >
                  +{{ draft.category_ids.length - 3 }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Clear All Button -->
        <div v-if="drafts.length > 0" class="mt-6 pt-6 border-t">
          <button
            @click="handleClearAll"
            class="w-full px-4 py-2 border-2 border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors font-medium"
          >
            Clear All Drafts
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useCategoryStore, useAuthStore } from "../store";

const emit = defineEmits(["close", "load"]);
const categoryStore = useCategoryStore();
const authStore = useAuthStore();

const drafts = ref([]);

// 按更新时间排序
const sortedDrafts = computed(() => {
  return [...drafts.value].sort((a, b) => b.updatedAt - a.updatedAt);
});

// ✅ 加载草稿（只加载当前用户的）
const loadDrafts = () => {
  try {
    const currentUserId = authStore.user?.user_id;

    if (!currentUserId) {
      console.warn("⚠️ No user logged in, cannot load drafts");
      drafts.value = [];
      return;
    }

    const allDrafts = JSON.parse(localStorage.getItem("event_drafts") || "[]");
    const userDrafts = allDrafts.filter(
      (draft) => draft.userId === currentUserId
    );

    drafts.value = userDrafts;
    console.log(
      `✅ Loaded ${userDrafts.length} drafts for user ${currentUserId}`
    );
  } catch (error) {
    console.error("Failed to load drafts:", error);
    drafts.value = [];
  }
};

// ✅ 删除草稿（只能删除自己的）
const handleDelete = (draftId) => {
  if (confirm("Are you sure you want to delete this draft?")) {
    try {
      const currentUserId = authStore.user?.user_id;
      if (!currentUserId) return;

      const allDrafts = JSON.parse(
        localStorage.getItem("event_drafts") || "[]"
      );
      const updatedDrafts = allDrafts.filter(
        (d) => !(d.id === draftId && d.userId === currentUserId)
      );

      localStorage.setItem("event_drafts", JSON.stringify(updatedDrafts));
      loadDrafts();
      console.log(`✅ Deleted draft ${draftId}`);
    } catch (error) {
      console.error("Failed to delete draft:", error);
    }
  }
};

// ✅ 清空所有草稿（只清空自己的）
const handleClearAll = () => {
  if (
    confirm(
      "Are you sure you want to delete all your drafts? This action cannot be undone."
    )
  ) {
    try {
      const currentUserId = authStore.user?.user_id;
      if (!currentUserId) return;

      const allDrafts = JSON.parse(
        localStorage.getItem("event_drafts") || "[]"
      );
      const otherUsersDrafts = allDrafts.filter(
        (d) => d.userId !== currentUserId
      );

      localStorage.setItem("event_drafts", JSON.stringify(otherUsersDrafts));
      drafts.value = [];
      console.log(`✅ Cleared all drafts for user ${currentUserId}`);
    } catch (error) {
      console.error("Failed to clear drafts:", error);
    }
  }
};

// 格式化日期
const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// 格式化事件日期
const formatEventDate = (dateTimeString) => {
  if (!dateTimeString) return "Not set";
  const date = new Date(dateTimeString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// 获取分类名称
const getCategoryName = (categoryId) => {
  const category = categoryStore.categories.find(
    (c) => c.category_id === categoryId
  );
  return category ? category.name : "Unknown";
};

onMounted(() => {
  loadDrafts();
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
