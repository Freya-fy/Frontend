<template>
  <!-- Loading Spinner -->
  <div v-if="loading" class="flex justify-center items-center py-24">
    <div
      class="animate-spin rounded-full h-16 w-16 border-t-4 border-primary-600"
    ></div>
  </div>

  <!-- Event Content -->
  <div v-else-if="event" class="max-w-5xl mx-auto px-4 md:px-0 fade-in">
    <!-- Back Button -->
    <button
      @click="router.go(-1)"
      class="flex items-center text-gray-600 hover:text-primary-700 transition-colors mb-6 group"
    >
      <svg
        class="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform"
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
      <span class="font-medium">Back to Events</span>
    </button>

    <!-- Event Header Card -->
    <div
      class="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300"
    >
      <!-- Header Accent -->
      <div
        class="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600"
      ></div>

      <!-- Header Content -->
      <div class="p-8 md:p-10">
        <div class="flex justify-between items-start mb-6">
          <h1
            class="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight"
          >
            {{ event.name }}
          </h1>

          <!-- ✅ 优化后的状态标签 -->
          <span
            :class="[
              'px-5 py-2 rounded-full text-sm font-semibold shadow-sm whitespace-nowrap',
              statusConfig.class,
            ]"
          >
            {{ statusConfig.text }}
          </span>
        </div>

        <!-- Category Chips -->
        <div v-if="event.categories?.length" class="flex flex-wrap gap-2 mb-8">
          <span
            v-for="category in event.categories"
            :key="category.category_id"
            class="px-4 py-1.5 bg-primary-100 text-primary-800 rounded-full text-sm font-medium"
          >
            {{ category.name }}
          </span>
        </div>

        <!-- Event Info Grid -->
        <div class="grid md:grid-cols-2 gap-8 mb-8">
          <InfoItem
            icon="calendar"
            label="Event Date"
            :value="formatDate(event.start)"
          />
          <InfoItem icon="map-pin" label="Location" :value="event.location" />
          <InfoItem
            icon="user"
            label="Organized by"
            :value="`${event.creator?.first_name} ${event.creator?.last_name}`"
          />
          <InfoItem
            icon="users"
            label="Attendees"
            :value="`${event.number_attending} / ${event.max_attendees}`"
          />
          <InfoItem
            icon="clock"
            label="Registration Closes"
            :value="registrationCloseText"
          />
        </div>

        <!-- Description -->
        <div
          class="border-t border-gray-200 pt-6 text-gray-700 leading-relaxed whitespace-pre-wrap"
        >
          <h3 class="text-xl font-semibold text-gray-900 mb-3">
            About this event
          </h3>
          <p>{{ event.description }}</p>
        </div>

        <!-- Action Buttons -->
        <div
          v-if="authStore.isAuthenticated"
          class="flex flex-col sm:flex-row gap-4 mt-8"
        >
          <!-- ✅ 手动归档状态 - 非创建者不显示任何操作按钮 -->
          <div
            v-if="!isCreator && isManuallyArchived"
            class="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium text-center"
          >
            <svg
              class="w-5 h-5 inline-block mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
              />
            </svg>
            This event has been archived
          </div>

          <!-- ✅ 事件已过期 -->
          <div
            v-else-if="!isCreator && isEventPast"
            class="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium text-center"
          >
            <svg
              class="w-5 h-5 inline-block mr-2"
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
            This event has ended
          </div>

          <!-- ✅ 已注册 -->
          <div
            v-else-if="!isCreator && isRegistered"
            class="flex-1 px-6 py-3 bg-green-100 text-green-700 rounded-xl font-medium text-center flex items-center justify-center"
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

          <!-- ✅ 满员 -->
          <div
            v-else-if="!isCreator && isAtCapacity"
            class="flex-1 px-6 py-3 bg-red-100 text-red-700 rounded-xl font-medium text-center"
          >
            <svg
              class="w-5 h-5 inline-block mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            Event is at full capacity
          </div>

          <!-- ✅ 注册已关闭 -->
          <div
            v-else-if="!isCreator && isRegistrationClosed"
            class="flex-1 px-6 py-3 bg-orange-100 text-orange-700 rounded-xl font-medium text-center"
          >
            <svg
              class="w-5 h-5 inline-block mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            Registration is closed
          </div>

          <!-- ✅ 注册按钮 -->
          <button
            v-else-if="!isCreator && isRegistrationOpen"
            @click="handleRegister"
            :disabled="registering"
            class="flex-1 px-6 py-3 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-60"
          >
            {{ registering ? "Registering..." : "Register for Event" }}
          </button>

          <!-- ✅ 创建者操作按钮 -->
          <template v-if="isCreator">
            <!-- 未归档：显示编辑和归档按钮 -->
            <template v-if="!isManuallyArchived">
              <button
                @click="showEditModal = true"
                class="flex-1 px-6 py-3 border-2 border-primary-600 text-primary-700 rounded-xl font-semibold hover:bg-primary-50 transition-all"
              >
                Edit Event
              </button>

              <button
                @click="handleArchive"
                :disabled="deleting"
                class="flex-1 px-6 py-3 border-2 border-red-600 text-red-600 rounded-xl font-semibold hover:bg-red-50 transition-all disabled:opacity-60"
              >
                {{ deleting ? "Archiving..." : "Archive Event" }}
              </button>
            </template>

            <!-- 已归档：显示已归档状态 -->
            <div
              v-else
              class="flex-1 px-6 py-3 bg-gray-400 text-white rounded-xl font-semibold text-center cursor-not-allowed"
            >
              <svg
                class="w-5 h-5 inline-block mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                />
              </svg>
              Event Archived
            </div>
          </template>
        </div>

        <!-- ✅ 未登录用户提示 -->
        <div
          v-else-if="
            !authStore.isAuthenticated && !isManuallyArchived && !isEventPast
          "
          class="mt-8 text-center"
        >
          <router-link
            to="/login"
            class="inline-block px-8 py-3 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] transition-all"
          >
            Login to Register
          </router-link>
        </div>
      </div>
    </div>

    <!-- Attendees List -->
    <div
      v-if="isCreator && event.attendees?.length"
      class="bg-white rounded-3xl shadow-lg p-8 mt-10 border border-gray-100"
    >
      <h3 class="text-2xl font-bold text-gray-900 mb-5">
        Attendees ({{ event.attendees.length }})
      </h3>
      <div class="grid md:grid-cols-2 gap-4">
        <div
          v-for="attendee in event.attendees"
          :key="attendee.user_id"
          class="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <div
            class="w-12 h-12 bg-gradient-to-br from-primary-100 to-purple-100 rounded-full flex items-center justify-center text-primary-700 font-semibold"
          >
            {{ attendee.first_name[0] }}{{ attendee.last_name[0] }}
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
      class="mt-10"
      :event-id="event.event_id"
      :questions="event.questions || []"
      :is-creator="isCreator"
      :is-registered="isRegistered"
      @question-added="fetchEvent"
      @question-deleted="fetchEvent"
    />
  </div>

  <!-- Edit Modal -->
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
import InfoItem from "../components/InfoItem.vue";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const event = ref(null);
const loading = ref(false);
const registering = ref(false);
const deleting = ref(false);
const showEditModal = ref(false);

// ✅ 状态计算属性 - 按优先级定义

// 手动归档状态
const isManuallyArchived = computed(() => {
  return event.value?.close_registration === -1;
});

// 事件已过期
const isEventPast = computed(() => {
  if (!event.value) return false;
  return event.value.start <= Date.now();
});

// 注册已关闭（但不是手动归档）
const isRegistrationClosed = computed(() => {
  if (!event.value || isManuallyArchived.value) return false;
  const closeTime = event.value.close_registration;
  return closeTime > 0 && closeTime <= Date.now();
});

// 满员
const isAtCapacity = computed(() => {
  if (!event.value) return false;
  return event.value.number_attending >= event.value.max_attendees;
});

// 注册开放
const isRegistrationOpen = computed(() => {
  if (!event.value || isManuallyArchived.value || isEventPast.value)
    return false;
  if (isRegistrationClosed.value || isAtCapacity.value) return false;
  const closeTime = event.value.close_registration;
  return closeTime === 0 || closeTime > Date.now();
});

// 是否已注册
const isRegistered = computed(() => {
  if (!authStore.currentUser || !event.value) return false;
  return event.value.is_registered === true;
});

// 是否是创建者
const isCreator = computed(() => {
  return (
    authStore.currentUser &&
    event.value &&
    authStore.currentUser.user_id === event.value.creator?.creator_id
  );
});

// ✅ 统一的状态配置
const statusConfig = computed(() => {
  if (!event.value) return { text: "", class: "" };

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

  // 优先级3: 满员
  if (isAtCapacity.value) {
    return {
      text: "🔴 Full",
      class: "bg-red-500 text-white",
    };
  }

  // 优先级4: 注册已关闭
  if (isRegistrationClosed.value) {
    return {
      text: "🔴 Registration Closed",
      class: "bg-red-100 text-red-700",
    };
  }

  // 优先级5: 注册开放
  return {
    text: "🟢 Open for Registration",
    class: "bg-green-100 text-green-700",
  };
});

// ✅ 注册关闭时间文本
const registrationCloseText = computed(() => {
  if (!event.value) return "TBD";

  if (isManuallyArchived.value) {
    return "Archived by creator";
  }

  if (event.value.close_registration === 0) {
    return "Open until event starts";
  }

  return formatDate(event.value.close_registration);
});

// 获取事件详情
const fetchEvent = async () => {
  loading.value = true;
  try {
    const response = await api.getEvent(route.params.id);
    console.log(`✅ API 响应成功: GET /events/${route.params.id}`);
    console.log("事件详情数据:", response.data);
    event.value = response.data;
  } catch (error) {
    console.error("❌ Failed to fetch event:", error);
    if (error.response?.status === 404) {
      alert("Event not found");
      router.push("/");
    } else {
      alert("Failed to load event details");
    }
  } finally {
    loading.value = false;
  }
};

// 注册事件
const handleRegister = async () => {
  registering.value = true;
  try {
    await api.registerForEvent(event.value.event_id);
    await fetchEvent();
    alert("Successfully registered for the event!");
  } catch (error) {
    console.error("❌ Registration error:", error);
    if (error.response?.status === 403) {
      await fetchEvent();
      alert("You are already registered for this event!");
    } else {
      alert(error.response?.data?.error_message || "Failed to register");
    }
  } finally {
    registering.value = false;
  }
};

// ✅ 归档事件（修改为 Archive 而不是 Delete）
const handleArchive = async () => {
  if (
    !confirm(
      "Are you sure you want to archive this event? This action cannot be undone."
    )
  ) {
    return;
  }

  deleting.value = true;
  try {
    await api.deleteEvent(event.value.event_id);
    alert("Event archived successfully");
    // 刷新页面以显示归档状态
    await fetchEvent();
  } catch (error) {
    console.error("❌ Archive error:", error);
    alert(error.response?.data?.error_message || "Failed to archive event");
  } finally {
    deleting.value = false;
  }
};

// 事件更新后刷新
const handleEventUpdated = async () => {
  showEditModal.value = false;
  await fetchEvent();
  alert("Event updated successfully!");
};

// 格式化日期
const formatDate = (timestamp) => {
  if (!timestamp || timestamp <= 0) return "TBD";
  const date = new Date(timestamp);
  if (isNaN(date.getTime())) return "TBD";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

onMounted(fetchEvent);
</script>

<style scoped>
.fade-in {
  animation: fadeIn 0.5s ease-in-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
