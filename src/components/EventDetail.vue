<template>
  <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
    <!-- Header Banner -->
    <div
      class="relative h-48 bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500"
    >
      <div class="absolute inset-0 bg-black bg-opacity-20"></div>
      <div class="absolute bottom-0 left-0 right-0 p-6 text-white">
        <div class="flex items-center space-x-2 mb-2">
          <span
            v-for="category in event.categories?.slice(0, 3)"
            :key="category.category_id"
            class="px-3 py-1 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-xs font-medium"
          >
            {{ category.name }}
          </span>
        </div>
        <h2 class="text-3xl font-bold">{{ event.name }}</h2>
      </div>
    </div>

    <!-- Content -->
    <div class="p-6">
      <!-- Status Badge -->
      <div class="flex justify-between items-start mb-6">
        <div class="flex items-center space-x-3">
          <div
            class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center"
          >
            <svg
              class="w-6 h-6 text-primary-600"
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
          </div>
          <div>
            <p class="text-sm text-gray-500">Organized by</p>
            <p class="font-medium text-gray-900">
              {{ event.creator?.first_name }} {{ event.creator?.last_name }}
            </p>
          </div>
        </div>

        <!-- ✅ 优化后的状态标签 - 使用计算属性 -->
        <span
          :class="[
            'px-4 py-2 rounded-full text-sm font-medium',
            statusConfig.class,
          ]"
        >
          {{ statusConfig.text }}
        </span>
      </div>

      <!-- Event Info Grid -->
      <div class="grid md:grid-cols-2 gap-4 mb-6">
        <!-- Date & Time -->
        <div class="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
          <svg
            class="w-6 h-6 text-primary-600 mt-0.5"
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
            <p class="text-xs text-gray-500 uppercase tracking-wide">
              Date & Time
            </p>
            <p class="font-medium text-gray-900">
              {{ formatDate(event.start) }}
            </p>
          </div>
        </div>

        <!-- Location -->
        <div class="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
          <svg
            class="w-6 h-6 text-primary-600 mt-0.5"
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
            <p class="text-xs text-gray-500 uppercase tracking-wide">
              Location
            </p>
            <p class="font-medium text-gray-900">{{ event.location }}</p>
          </div>
        </div>

        <!-- Attendees -->
        <div class="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
          <svg
            class="w-6 h-6 text-primary-600 mt-0.5"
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
            <p class="text-xs text-gray-500 uppercase tracking-wide">
              Attendees
            </p>
            <p class="font-medium text-gray-900">
              {{ event.number_attending }} / {{ event.max_attendees }}
            </p>
            <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div
                class="bg-gradient-to-r from-primary-500 to-purple-500 h-2 rounded-full transition-all"
                :style="{ width: attendancePercentage + '%' }"
              ></div>
            </div>
          </div>
        </div>

        <!-- Registration Deadline -->
        <div class="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
          <svg
            class="w-6 h-6 text-primary-600 mt-0.5"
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
            <p class="text-xs text-gray-500 uppercase tracking-wide">
              Registration Closes
            </p>
            <p class="font-medium text-gray-900">
              {{ registrationCloseText }}
            </p>
          </div>
        </div>
      </div>

      <!-- Description -->
      <div class="mb-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-3 flex items-center">
          <svg
            class="w-5 h-5 mr-2 text-primary-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h7"
            />
          </svg>
          About this event
        </h3>
        <p class="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {{ event.description }}
        </p>
      </div>

      <!-- Categories Detail -->
      <div v-if="event.categories && event.categories.length" class="mb-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-3 flex items-center">
          <svg
            class="w-5 h-5 mr-2 text-primary-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
            />
          </svg>
          Categories
        </h3>
        <div class="flex flex-wrap gap-2">
          <div
            v-for="category in event.categories"
            :key="category.category_id"
            class="px-4 py-2 bg-gradient-to-r from-primary-50 to-purple-50 border border-primary-200 rounded-lg"
          >
            <p class="font-medium text-primary-700">{{ category.name }}</p>
            <p
              v-if="category.description"
              class="text-xs text-primary-600 mt-1"
            >
              {{ category.description }}
            </p>
          </div>
        </div>
      </div>

      <!-- Action Slot -->
      <div v-if="$slots.actions" class="border-t pt-6">
        <slot name="actions"></slot>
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

// ✅ 手动归档状态
const isManuallyArchived = computed(() => {
  return props.event.close_registration === -1;
});

// ✅ 事件已过期
const isEventPast = computed(() => {
  return props.event.start <= Date.now();
});

// ✅ 注册已关闭（但不是手动归档）
const isRegistrationClosed = computed(() => {
  if (isManuallyArchived.value) return false;
  const closeTime = props.event.close_registration;
  return closeTime > 0 && closeTime <= Date.now();
});

// ✅ 注册开放
const isOpen = computed(() => {
  if (isManuallyArchived.value || isEventPast.value) return false;
  const closeTime = props.event.close_registration;
  return closeTime === 0 || closeTime > Date.now();
});

// ✅ 统一的状态配置（按优先级）
const statusConfig = computed(() => {
  // 优先级1: 手动归档
  if (isManuallyArchived.value) {
    return {
      text: "🔒 Archived",
      class: "bg-gray-500 text-white",
    };
  }

  // 优先级2: 事件已过期
  if (isEventPast.value) {
    return {
      text: "⏰ Event Ended",
      class: "bg-gray-400 text-white",
    };
  }

  // 优先级3: 注册已关闭
  if (isRegistrationClosed.value) {
    return {
      text: "🔴 Registration Closed",
      class: "bg-red-100 text-red-700",
    };
  }

  // 优先级4: 注册开放
  return {
    text: "🟢 Open for Registration",
    class: "bg-green-100 text-green-700",
  };
});

// ✅ 注册关闭时间文本
const registrationCloseText = computed(() => {
  if (isManuallyArchived.value) {
    return "Archived by creator";
  }
  if (props.event.close_registration === 0) {
    return "Open until event starts";
  }
  return formatDate(props.event.close_registration);
});

const attendancePercentage = computed(() => {
  const current = props.event.number_attending || 0;
  const max = props.event.max_attendees || 1;
  return Math.min(Math.round((current / max) * 100), 100);
});

const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
</script>
