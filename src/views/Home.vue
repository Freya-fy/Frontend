<template>
  <div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Hero Section with Glassmorphism -->
      <div class="relative overflow-hidden rounded-3xl mb-12 group">
        <!-- Animated gradient background -->
        <div
          class="absolute inset-0 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 opacity-90"
        ></div>
        <div
          class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-30"
        ></div>

        <!-- Floating orbs -->
        <div
          class="absolute top-0 right-0 w-96 h-96 bg-white rounded-full opacity-10 blur-3xl animate-float"
        ></div>
        <div
          class="absolute bottom-0 left-0 w-80 h-80 bg-blue-400 rounded-full opacity-10 blur-3xl animate-float-delayed"
        ></div>

        <div class="relative z-10 px-8 md:px-16 py-12 md:py-20">
          <!-- Status badge -->
          <div
            class="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 mb-6 hover:bg-white/30 transition-all duration-300 cursor-default"
          >
            <span class="relative flex h-3 w-3">
              <span
                class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
              ></span>
              <span
                class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"
              ></span>
            </span>
            <span class="text-sm font-medium text-white"
              >Live Events Available</span
            >
          </div>

          <!-- Main heading -->
          <h1
            class="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight tracking-tight"
          >
            Discover<br />Amazing Events
          </h1>

          <p
            class="text-xl md:text-2xl text-blue-50/90 mb-10 max-w-2xl leading-relaxed font-light"
          >
            Connect with your community through exciting events, workshops, and
            gatherings. Create memories that last forever.
          </p>

          <!-- Action buttons -->
          <div v-if="authStore.isAuthenticated" class="flex flex-wrap gap-4">
            <button
              @click="handleCreateNew"
              class="btn-premium group relative overflow-hidden"
            >
              <!-- Animated background gradient on hover -->
              <span
                class="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
              ></span>

              <!-- Shadow layer -->
              <span
                class="absolute inset-0 w-full h-full transition-all duration-300 ease-out transform translate-x-1 translate-y-1 bg-white/20 rounded-xl group-hover:translate-x-0 group-hover:translate-y-0"
              ></span>

              <!-- Main button background -->
              <span
                class="absolute inset-0 w-full h-full bg-white rounded-xl border-2 border-white/20 group-hover:border-white/40 transition-all duration-300"
              ></span>

              <!-- Shine effect on hover -->
              <span
                class="absolute inset-0 w-full h-full rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                <span
                  class="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"
                ></span>
              </span>

              <!-- Content -->
              <span
                class="relative flex items-center text-blue-600 font-semibold group-hover:text-indigo-700 transition-colors duration-300"
              >
                <svg
                  class="w-5 h-5 mr-2 group-hover:rotate-90 group-hover:scale-110 transition-all duration-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.5"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                <span
                  class="group-hover:tracking-wide transition-all duration-300"
                  >Create Event</span
                >
              </span>

              <!-- Ripple effect -->
              <span
                class="absolute inset-0 rounded-xl opacity-0 group-active:opacity-100"
              >
                <span
                  class="absolute inset-0 bg-indigo-300 rounded-xl animate-ping-once"
                ></span>
              </span>
            </button>

            <button
              @click="showDraftsModal = true"
              class="btn-glass group relative overflow-hidden"
            >
              <!-- Animated particles background -->
              <span
                class="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                <span
                  class="absolute top-2 right-4 w-1 h-1 bg-white rounded-full animate-float-particle-1"
                ></span>
                <span
                  class="absolute top-4 right-8 w-1 h-1 bg-white rounded-full animate-float-particle-2"
                ></span>
                <span
                  class="absolute bottom-3 right-6 w-1 h-1 bg-white rounded-full animate-float-particle-3"
                ></span>
              </span>

              <!-- Border glow effect -->
              <span
                class="absolute inset-0 rounded-xl border-2 border-white/30 group-hover:border-white/60 transition-all duration-300"
              ></span>

              <!-- Background with pulse -->
              <span
                class="absolute inset-0 bg-white/20 backdrop-blur-md rounded-xl group-hover:bg-white/30 transition-all duration-300"
              ></span>

              <!-- Content -->
              <span class="relative flex items-center text-white font-semibold">
                <svg
                  class="w-5 h-5 mr-2 group-hover:scale-110 group-hover:-rotate-12 transition-all duration-300"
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
                <span
                  class="group-hover:tracking-wide transition-all duration-300"
                  >My Drafts</span
                >
                <span
                  v-if="eventDrafts.length > 0"
                  class="ml-2 px-2.5 py-0.5 bg-white/40 backdrop-blur-sm rounded-full text-xs font-bold group-hover:bg-white/60 group-hover:scale-110 transition-all duration-300 animate-bounce-subtle"
                >
                  {{ eventDrafts.length }}
                </span>
              </span>

              <!-- Click ripple -->
              <span
                class="absolute inset-0 rounded-xl opacity-0 group-active:opacity-100"
              >
                <span
                  class="absolute inset-0 bg-white/30 rounded-xl animate-ping-once"
                ></span>
              </span>
            </button>
          </div>
        </div>
      </div>

      <!-- Tabs Navigation -->
      <div class="mb-8 w-full">
        <div class="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            v-for="tab in tabs"
            :key="tab.value"
            @click="handleTabChange(tab.value)"
            :class="[
              'w-full sm:flex-1 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl font-semibold transition-all duration-200',
              'text-sm sm:text-base text-center',
              'overflow-hidden',
              activeTab === tab.value
                ? 'bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white shadow-lg sm:transform sm:scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md border border-gray-200',
              !authStore.isAuthenticated && tab.requiresAuth ? 'hidden' : '',
            ]"
          >
            <span class="block truncate px-1">
              {{ tab.label }}
            </span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Left sidebar: Category filter -->
        <div class="lg:col-span-1">
          <div class="sticky top-8">
            <CategoryFilter
              :selected-category="selectedCategory"
              :event-counts="eventCounts"
              @select="handleCategorySelect"
            />
          </div>
        </div>

        <!-- Main content area -->
        <div class="lg:col-span-3 space-y-8">
          <!-- Search and Filter Card -->
          <div
            class="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300"
          >
            <div class="space-y-6">
              <!-- Search bar -->
              <div class="flex gap-3">
                <div class="relative flex-1 group">
                  <div
                    class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"
                  >
                    <svg
                      class="w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors"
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
                  </div>
                  <input
                    v-model="searchQuery"
                    @keyup.enter="handleSearch"
                    type="text"
                    placeholder="Search events, keywords, or locations..."
                    class="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
                  />
                </div>
                <button
                  @click="handleSearch"
                  class="px-8 py-4 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center whitespace-nowrap"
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
            </div>
          </div>

          <!-- Results info -->
          <div
            v-if="!loading && events.length > 0"
            class="bg-white/50 backdrop-blur-sm rounded-xl shadow-md border border-white/20 px-6 py-4"
          >
            <div class="flex items-center justify-between">
              <p class="text-gray-700 font-medium">
                Showing
                <span class="text-blue-800 font-bold"
                  >{{ startIndex + 1 }}-{{
                    Math.min(endIndex, events.length)
                  }}</span
                >
                of
                <span class="text-blue-800 font-bold">{{ events.length }}</span>
                events
                <span
                  v-if="activeTab === 'past'"
                  class="text-gray-500 text-sm ml-2"
                >
                  (Archived events are only visible to their creators)
                </span>
              </p>
              <div class="flex items-center gap-2 text-sm text-gray-500">
                <svg
                  class="w-4 h-4"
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
                <span>Updated just now</span>
              </div>
            </div>
          </div>

          <!-- Loading state -->
          <div
            v-if="loading"
            class="flex flex-col items-center justify-center py-20"
          >
            <div class="relative w-20 h-20 mb-6">
              <div
                class="absolute inset-0 border-4 border-indigo-200 rounded-full"
              ></div>
              <div
                class="absolute inset-0 border-4 border-transparent border-t-indigo-600 rounded-full animate-spin"
              ></div>
            </div>
            <p class="text-lg text-gray-600 font-medium">
              Discovering amazing events...
            </p>
            <p class="text-sm text-gray-400 mt-2">This won't take long</p>
          </div>

          <!-- Empty state -->
          <div v-else-if="events.length === 0" class="text-center py-20">
            <div
              class="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full mb-6"
            >
              <svg
                class="w-12 h-12 text-gray-400"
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
            <h3 class="text-2xl font-bold text-gray-900 mb-2">
              No events found
            </h3>
            <p class="text-gray-500 mb-8">
              <span v-if="activeTab === 'past'">
                You don't have any archived events yet.
              </span>
              <span v-else>
                Try adjusting your search or filters to find more events
              </span>
            </p>
            <button
              @click="
                () => {
                  searchQuery = '';
                  selectedCategory = null;
                  handleSearch();
                }
              "
              class="px-6 py-3 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Clear all filters
            </button>
          </div>

          <!-- Events grid -->
          <div v-else>
            <div class="grid md:grid-cols-2 gap-6">
              <EventCard
                v-for="event in paginatedEvents"
                :key="event.event_id"
                :event="event"
                @click="router.push(`/event/${event.event_id}`)"
                class="transform hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <!-- Pagination -->
            <div
              v-if="totalPages > 1"
              class="flex justify-center items-center gap-3 mt-12"
            >
              <button
                @click="handlePageChange(currentPage - 1)"
                :disabled="currentPage === 1"
                class="p-3 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-white hover:border-indigo-500 hover:text-indigo-600 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:border-gray-300 disabled:hover:text-gray-700"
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
                  v-for="page in displayedPages"
                  :key="page"
                  @click="handlePageChange(page)"
                  :class="[
                    'min-w-[3rem] h-12 rounded-xl font-semibold transition-all duration-200',
                    currentPage === page
                      ? 'bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white shadow-lg scale-110'
                      : 'border-2 border-gray-300 text-gray-700 hover:bg-white hover:border-indigo-500 hover:text-indigo-600 hover:scale-105',
                  ]"
                >
                  {{ page }}
                </button>
              </div>

              <button
                @click="handlePageChange(currentPage + 1)"
                :disabled="currentPage === totalPages"
                class="p-3 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-white hover:border-indigo-500 hover:text-indigo-600 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:border-gray-300 disabled:hover:text-gray-700"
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
  </div>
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
import { filterVisibleEvents } from "../utils/eventFilters";

const router = useRouter();
const authStore = useAuthStore();
const categoryStore = useCategoryStore();

const events = ref([]);
const loading = ref(false);
const searchQuery = ref("");
const selectedCategory = ref(null);
const activeTab = ref("all"); // 默认显示所有事件
const showCreateModal = ref(false);
const showDraftsModal = ref(false);

// 草稿相关状态
const selectedDraft = ref(null);
const eventDrafts = ref([]);

// 分页状态
const currentPage = ref(1);
const itemsPerPage = 20;

// 选项卡定义
const tabs = [
  { value: "all", label: "All Events", requiresAuth: false },
  { value: "open", label: "Open", requiresAuth: false },
  { value: "closed", label: "Closed", requiresAuth: false },
  { value: "my", label: "My Events", requiresAuth: true },
  { value: "attending", label: "Attending", requiresAuth: true },
  { value: "past", label: "Archived", requiresAuth: true },
];

// ✅ 获取当前用户ID
const currentUserId = computed(() => authStore.user?.user_id || null);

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

// 拉取事件列表 - 使用循环分批获取所有数据
// 在 Home.vue 的 fetchEvents 方法中修改过滤逻辑
const fetchEvents = async () => {
  loading.value = true;
  try {
    const allEvents = [];
    let offset = 0;
    const limit = 20;
    let hasMore = true;

    console.log("Starting to fetch all events...");

    // 根据当前选项卡设置不同的搜索参数
    while (hasMore) {
      const params = { limit, offset };
      if (searchQuery.value) params.q = searchQuery.value;
      if (selectedCategory.value) params.category_id = selectedCategory.value;

      // 根据选项卡设置不同的状态参数
      if (activeTab.value === "open") {
        params.status = "OPEN";
      } else if (activeTab.value === "closed") {
        params.status = "CLOSED";
      } else if (activeTab.value === "my") {
        params.status = "MY_EVENTS";
      } else if (activeTab.value === "attending") {
        params.status = "ATTENDING";
      } else if (activeTab.value === "past") {
        params.status = "ARCHIVE";
      }
      // "all" 选项卡不设置 status 参数

      console.log(
        `Fetching batch: offset=${offset}, limit=${limit}, status=${params.status}`
      );
      const response = await api.searchEvents(params);
      const batch = response.data;

      allEvents.push(...batch);

      if (batch.length < limit) {
        hasMore = false;
      } else {
        offset += limit;
      }
    }

    // ✅ 严格的前端过滤逻辑 - 确保归档事件只对创建者可见
    let filteredEvents = allEvents;

    if (activeTab.value === "all") {
      // All Events 选项卡：应用严格的可见性规则
      filteredEvents = filterVisibleEvents(allEvents, currentUserId.value);
    } else if (activeTab.value === "past") {
      // Past Events 选项卡：只显示当前用户的归档事件
      filteredEvents = allEvents.filter((event) => {
        const isArchived =
          event.close_registration === -1 ||
          (event.start && event.start <= Date.now());
        return isArchived && event.creator?.creator_id === currentUserId.value;
      });
    } else if (activeTab.value === "my") {
      // My Events 选项卡：只显示当前用户创建的事件
      filteredEvents = allEvents.filter(
        (event) => event.creator?.creator_id === currentUserId.value
      );
    } else if (activeTab.value === "attending") {
      // Attending 选项卡：显示用户参加的事件，但要过滤掉不可见的归档事件
      filteredEvents = filterVisibleEvents(allEvents, currentUserId.value);
    } else {
      // OPEN 和 CLOSED 选项卡：应用严格的可见性规则
      filteredEvents = filterVisibleEvents(allEvents, currentUserId.value);
    }

    events.value = filteredEvents;
    currentPage.value = 1;
    console.log(
      `Successfully loaded ${events.value.length} events from API (filtered from ${allEvents.length}) for tab: ${activeTab.value}`
    );
  } catch (error) {
    console.error("Failed to fetch events:", error);
    events.value = [];
  } finally {
    loading.value = false;
  }
};

// 选项卡切换
const handleTabChange = (tabValue) => {
  activeTab.value = tabValue;
  handleSearch();
};

// 搜索、筛选、分页逻辑
const handleSearch = () => fetchEvents();

const handleEventCreated = () => {
  showCreateModal.value = false;
  selectedDraft.value = null;
  loadDraftList();
  fetchEvents();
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

// 加载草稿列表（只加载当前用户的）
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

// 草稿被使用后删除（只删除属于当前用户的）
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

<!-- 保持原有的样式不变 -->
<style scoped>
/* 保持所有原有的样式 */
.btn-premium {
  @apply relative inline-flex items-center px-8 py-4 overflow-hidden rounded-xl transition-all duration-300 
         hover:shadow-2xl hover:-translate-y-1 active:translate-y-0 active:shadow-lg;
}

.btn-glass {
  @apply inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-md border-2 border-white/30 text-white rounded-xl font-semibold 
         hover:bg-white/30 hover:border-white/50 transition-all duration-300 shadow-lg hover:shadow-2xl 
         hover:-translate-y-1 active:translate-y-0 active:shadow-lg;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
}

@keyframes float-delayed {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-30px) rotate(-5deg);
  }
}

.animate-float {
  animation: float 8s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float-delayed 10s ease-in-out infinite;
  animation-delay: 1s;
}

@keyframes float-particle-1 {
  0%,
  100% {
    transform: translate(0, 0);
    opacity: 0.3;
  }
  50% {
    transform: translate(-10px, -15px);
    opacity: 1;
  }
}

@keyframes float-particle-2 {
  0%,
  100% {
    transform: translate(0, 0);
    opacity: 0.4;
  }
  50% {
    transform: translate(-15px, -10px);
    opacity: 1;
  }
}

@keyframes float-particle-3 {
  0%,
  100% {
    transform: translate(0, 0);
    opacity: 0.5;
  }
  50% {
    transform: translate(-8px, 12px);
    opacity: 1;
  }
}

.animate-float-particle-1 {
  animation: float-particle-1 2s ease-in-out infinite;
}

.animate-float-particle-2 {
  animation: float-particle-2 2.5s ease-in-out infinite;
  animation-delay: 0.2s;
}

.animate-float-particle-3 {
  animation: float-particle-3 3s ease-in-out infinite;
  animation-delay: 0.4s;
}

@keyframes ping-once {
  0% {
    transform: scale(1);
    opacity: 0.5;
  }
  100% {
    transform: scale(2);
    opacity: 0;
  }
}

.animate-ping-once {
  animation: ping-once 0.6s cubic-bezier(0, 0, 0.2, 1);
}

@keyframes bounce-subtle {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2px);
  }
}

.animate-bounce-subtle {
  animation: bounce-subtle 2s ease-in-out infinite;
}

html {
  scroll-behavior: smooth;
}

::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  @apply bg-gray-100;
}

::-webkit-scrollbar-thumb {
  @apply bg-gradient-to-b from-indigo-400 to-purple-500 rounded-full;
}

::-webkit-scrollbar-thumb:hover {
  @apply from-indigo-500 to-purple-600;
}
</style>
