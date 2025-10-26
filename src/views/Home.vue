<template>
  <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
    <!-- 左侧：分类筛选 -->
    <div class="lg:col-span-1">
      <CategoryFilter
        :selected-category="selectedCategory"
        :event-counts="eventCounts"
        @select="handleCategorySelect"
      />
    </div>

    <!-- 右侧：主内容区 -->
    <div class="lg:col-span-3 space-y-6">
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
        <div v-if="authStore.isAuthenticated" class="flex flex-wrap gap-3">
          <button @click="handleCreateNew" class="btn-white">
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
          <button @click="showDraftsModal = true" class="btn-white-outline">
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
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            My Drafts
          </button>
        </div>
      </div>

      <!-- Search and Filter -->
      <div class="bg-white rounded-xl shadow-md p-6">
        <div class="space-y-4">
          <div class="flex gap-3">
            <div class="relative flex-1">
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
                placeholder="Search events..."
                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <button
              @click="handleSearch"
              class="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors flex items-center"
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
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              Search
            </button>
          </div>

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
      </div>

      <!-- 分页信息 -->
      <div
        v-if="!loading && events.length > 0"
        class="bg-white rounded-xl shadow-md p-4"
      >
        <p class="text-gray-600 text-sm">
          Showing {{ startIndex + 1 }}-{{
            Math.min(endIndex, events.length)
          }}
          of {{ events.length }} events
        </p>
      </div>

      <!-- Events Grid -->
      <div v-if="loading" class="text-center py-12">
        <div
          class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"
        ></div>
        <p class="mt-4 text-gray-600">Loading events...</p>
      </div>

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
        <p class="mt-4 text-xl text-gray-600">No events found</p>
        <p class="text-gray-500">Try adjusting your search or filters</p>
      </div>

      <div v-else>
        <div class="grid md:grid-cols-2 gap-6">
          <EventCard
            v-for="event in paginatedEvents"
            :key="event.event_id"
            :event="event"
            @click="router.push(`/event/${event.event_id}`)"
          />
        </div>

        <!-- 分页控件 -->
        <div
          v-if="totalPages > 1"
          class="flex justify-center items-center space-x-2 mt-8"
        >
          <button
            @click="handlePageChange(currentPage - 1)"
            :disabled="currentPage === 1"
            class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <div class="flex space-x-2">
            <button
              v-for="page in displayedPages"
              :key="page"
              @click="handlePageChange(page)"
              :class="[
                'px-4 py-2 rounded-lg transition-colors',
                currentPage === page
                  ? 'bg-primary-600 text-white'
                  : 'border border-gray-300 text-gray-700 hover:bg-gray-50',
              ]"
            >
              {{ page }}
            </button>
          </div>

          <button
            @click="handlePageChange(currentPage + 1)"
            :disabled="currentPage === totalPages"
            class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Create Event Modal -->
  <CreateEventModal
    v-if="showCreateModal"
    :draft="selectedDraft"
    @close="handleCloseCreateModal"
    @created="handleEventCreated"
    @draft-used="handleDraftUsed"
  />

  <!-- Drafts Modal -->
  <DraftsModal
    v-if="showDraftsModal"
    :show="showDraftsModal"
    :drafts="eventDrafts"
    @close="showDraftsModal = false"
    @load="handleLoadDraft"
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
import DraftsModal from "../components/DraftsModal.vue";

const router = useRouter();
const authStore = useAuthStore();
const categoryStore = useCategoryStore();

const events = ref([]);
const loading = ref(false);
const searchQuery = ref("");
const selectedCategory = ref(null);
const selectedStatus = ref("");
const showCreateModal = ref(false);
const showDraftsModal = ref(false);

// 草稿相关状态
const selectedDraft = ref(null);
const eventDrafts = ref([]);

// 分页状态
const currentPage = ref(1);
const itemsPerPage = 20;

const statuses = [
  { value: "", label: "All Events" },
  { value: "OPEN", label: "Open for Registration" },
  { value: "ARCHIVE", label: "Past Events" },
];

// 计算分页数据
const totalPages = computed(() =>
  Math.ceil(events.value.length / itemsPerPage)
);
const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage);
const endIndex = computed(() => startIndex.value + itemsPerPage);
const paginatedEvents = computed(() =>
  events.value.slice(startIndex.value, endIndex.value)
);

// 显示页码
const displayedPages = computed(() => {
  const total = totalPages.value;
  const current = currentPage.value;
  const pages = [];

  if (total <= 5) {
    for (let i = 1; i <= total; i++) pages.push(i);
  } else if (current <= 3) {
    pages.push(1, 2, 3, 4, 5);
  } else if (current >= total - 2) {
    pages.push(total - 4, total - 3, total - 2, total - 1, total);
  } else {
    pages.push(current - 2, current - 1, current, current + 1, current + 2);
  }

  return pages;
});

// 分类事件数量统计
const eventCounts = computed(() => {
  const counts = {};
  events.value.forEach((event) => {
    if (event.categories) {
      event.categories.forEach((category) => {
        counts[category.category_id] = (counts[category.category_id] || 0) + 1;
      });
    }
  });
  return counts;
});

// // 加载草稿列表
// const loadDraftList = () => {
//   try {
//     const currentUserId = authStore.user?.user_id;

//     if (!currentUserId) {
//       eventDrafts.value = [];
//       return;
//     }

//     const allDrafts = JSON.parse(localStorage.getItem("event_drafts") || "[]");
//     const userDrafts = allDrafts.filter(
//       (draft) => draft.userId === currentUserId
//     );

//     eventDrafts.value = userDrafts;
//   } catch (error) {
//     console.error("Failed to load drafts:", error);
//     eventDrafts.value = [];
//   }
// };

// 拉取事件列表 - 使用循环分批获取所有数据
const fetchEvents = async () => {
  loading.value = true;
  try {
    const allEvents = [];
    let offset = 0;
    const limit = 20;
    let hasMore = true;

    console.log("Starting to fetch all events...");

    // 循环获取所有数据
    while (hasMore) {
      const params = { limit, offset };
      if (searchQuery.value) params.q = searchQuery.value;
      if (selectedCategory.value) params.category_id = selectedCategory.value;
      if (selectedStatus.value) params.status = selectedStatus.value;

      console.log(`Fetching batch: offset=${offset}, limit=${limit}`);
      const response = await api.searchEvents(params);
      const batch = response.data;

      allEvents.push(...batch);

      if (batch.length < limit) {
        hasMore = false;
      } else {
        offset += limit;
      }
    }

    events.value = allEvents;
    currentPage.value = 1;
    console.log(`Successfully loaded ${events.value.length} events from API`);
  } catch (error) {
    console.error("Failed to fetch events:", error);
    events.value = [];
  } finally {
    loading.value = false;
  }
};

// 搜索、筛选、分页逻辑
const handleSearch = () => fetchEvents();

const handleEventCreated = () => {
  showCreateModal.value = false;
  selectedDraft.value = null;
  loadDraftList();
  fetchEvents();
};

const handleStatusChange = (statusValue) => {
  selectedStatus.value = statusValue;
  handleSearch();
};

const handleCategorySelect = (categoryId) => {
  selectedCategory.value = categoryId;
  handleSearch();
};

const handlePageChange = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

// 创建新事件（清空草稿）
const handleCreateNew = () => {
  selectedDraft.value = null;
  showCreateModal.value = true;
};

// 从草稿箱加载草稿后打开编辑弹窗
const handleLoadDraft = (draft) => {
  console.log("Loading draft in Home.vue:", draft);
  showDraftsModal.value = false;
  selectedDraft.value = draft;
  showCreateModal.value = true;
};

// 关闭创建弹窗时清除草稿并刷新草稿列表
const handleCloseCreateModal = () => {
  showCreateModal.value = false;
  selectedDraft.value = null;
  loadDraftList();
};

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

// ✅ 草稿被使用后删除（只删除属于当前用户的）
const handleDraftUsed = (draftId) => {
  if (!draftId) return;

  try {
    const currentUserId = authStore.user?.user_id;
    if (!currentUserId) return;

    const allDrafts = JSON.parse(localStorage.getItem("event_drafts") || "[]");

    // 只删除属于当前用户的草稿
    const updatedDrafts = allDrafts.filter(
      (d) => !(d.id === draftId && d.userId === currentUserId)
    );

    localStorage.setItem("event_drafts", JSON.stringify(updatedDrafts));
    loadDraftList();
    console.log(`✅ Draft ${draftId} deleted after successful creation`);
  } catch (error) {
    console.error("Failed to delete draft:", error);
  }
};

onMounted(() => {
  fetchEvents();
  loadDraftList();
});
</script>

<style scoped>
.btn-white {
  @apply inline-flex items-center px-6 py-3 bg-white text-primary-600 rounded-lg font-medium 
         hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200;
}

.btn-white-outline {
  @apply inline-flex items-center px-6 py-3 bg-transparent border-2 border-white text-white rounded-lg font-medium 
         hover:bg-white hover:text-primary-600 hover:-translate-y-0.5 transition-all duration-200;
}
</style>
