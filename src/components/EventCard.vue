<template>
  <div
    class="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 overflow-hidden"
  >
    <!-- Header with gradient -->
    <div
      class="h-2 bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600"
    ></div>

    <div class="p-6">
      <!-- Title -->
      <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
        {{ event.name }}
      </h3>

      <!-- Description -->
      <p class="text-gray-600 text-sm mb-4 line-clamp-2">
        {{ event.description }}
      </p>

      <!-- Categories -->
      <div
        v-if="event.categories && event.categories.length"
        class="flex flex-wrap gap-2 mb-4"
      >
        <span
          v-for="category in event.categories.slice(0, 2)"
          :key="category.category_id"
          class="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium"
        >
          {{ category.name }}
        </span>
        <span
          v-if="event.categories.length > 2"
          class="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium"
        >
          +{{ event.categories.length - 2 }}
        </span>
      </div>

      <!-- Details Grid -->
      <div class="space-y-3 text-sm">
        <!-- Location -->
        <div class="flex items-center text-gray-700">
          <svg
            class="w-5 h-5 mr-2 text-gray-400"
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
          <span class="truncate">{{ event.location }}</span>
        </div>

        <!-- Date -->
        <div class="flex items-center text-gray-700">
          <svg
            class="w-5 h-5 mr-2 text-gray-400"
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
          <span>{{ formatDate(event.start) }}</span>
        </div>

        <!-- Creator -->
        <div v-if="event.creator" class="flex items-center text-gray-700">
          <svg
            class="w-5 h-5 mr-2 text-gray-400"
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
          <span class="truncate"
            >{{ event.creator.first_name }} {{ event.creator.last_name }}</span
          >
        </div>

        <!-- Attendees -->
        <div class="flex items-center justify-between pt-3 border-t">
          <div class="flex items-center text-gray-700">
            <svg
              class="w-5 h-5 mr-2 text-gray-400"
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
            <span class="font-medium"
              >{{ event.number_attending || 0 }} /
              {{ event.max_attendees }}</span
            >
          </div>

          <!-- ✅ 修复后的状态显示 -->
          <span
            :class="[
              'px-3 py-1 rounded-full text-xs font-medium',
              eventStatus.class,
            ]"
          >
            {{ eventStatus.label }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  event: {
    type: Object,
    required: true,
  },
});

// ✅ 修复：正确判断事件状态（基于毫秒）
const eventStatus = computed(() => {
  const nowMs = Date.now();
  const startMs = props.event.start; // 毫秒
  const closeMs = props.event.close_registration; // 毫秒

  // 1. Archived：手动归档 OR 活动已过期
  if (closeMs === -1 || startMs < nowMs) {
    return { label: "Archived", class: "bg-gray-100 text-gray-600" };
  }

  // 2. Closed：注册已关闭但活动未开始
  if (closeMs !== 0 && closeMs <= nowMs && startMs >= nowMs) {
    return { label: "Closed", class: "bg-orange-100 text-orange-700" };
  }

  // 3. Open：注册开放中
  if (closeMs === 0 || closeMs > nowMs) {
    return { label: "Open", class: "bg-green-100 text-green-700" };
  }

  // 默认
  return { label: "Unknown", class: "bg-gray-100 text-gray-600" };
});

// ✅ 修复：格式化时间（timestamp 是毫秒）
const formatDate = (timestamp) => {
  if (!timestamp || timestamp <= 0) {
    return "TBD";
  }

  // timestamp 已经是毫秒，直接使用
  const date = new Date(timestamp);

  // 检查日期是否有效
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
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
