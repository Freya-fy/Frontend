<template>
  <div class="bg-white rounded-2xl shadow-lg p-6">
    <h3 class="text-xl font-bold text-gray-900 mb-4">Questions & Answers</h3>

    <!-- Ask Question Form (if registered and not creator) -->
    <div v-if="canAskQuestion" class="mb-6">
      <form @submit.prevent="handleAskQuestion" class="space-y-3">
        <div class="relative">
          <textarea
            v-model="newQuestion"
            placeholder="Ask a question about this event..."
            rows="3"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
          ></textarea>
        </div>
        <div class="flex justify-end">
          <button
            type="submit"
            :disabled="!newQuestion.trim() || submitting"
            class="px-6 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ submitting ? "Posting..." : "Post Question" }}
          </button>
        </div>
      </form>
      <p v-if="questionError" class="mt-2 text-sm text-red-600">
        {{ questionError }}
      </p>
    </div>

    <!-- Info message if can't ask -->
    <div
      v-else-if="authStore.isAuthenticated && !isCreator && !isRegistered"
      class="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg"
    >
      <p class="text-sm text-blue-800">
        <svg
          class="w-5 h-5 inline mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        You must register for this event to ask questions.
      </p>
    </div>

    <!-- Questions List -->
    <div v-if="questions.length === 0" class="text-center py-8 text-gray-500">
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
          d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <p>No questions yet. Be the first to ask!</p>
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="question in sortedQuestions"
        :key="question.question_id"
        class="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
      >
        <div class="flex items-start justify-between gap-4">
          <!-- Vote Section -->
          <div class="flex flex-col items-center space-y-1">
            <button
              @click="handleUpvote(question.question_id)"
              :disabled="voting || hasVoted(question.question_id)"
              :class="[
                'p-1 transition-colors',
                hasVoted(question.question_id) &&
                userVotes[question.question_id] === 'up'
                  ? 'text-primary-600'
                  : 'text-gray-400 hover:text-primary-600',
              ]"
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
                  d="M5 15l7-7 7 7"
                />
              </svg>
            </button>
            <span
              :class="[
                'text-lg font-bold',
                question.votes > 0
                  ? 'text-primary-600'
                  : question.votes < 0
                  ? 'text-red-600'
                  : 'text-gray-600',
              ]"
            >
              {{ question.votes }}
            </span>
            <button
              @click="handleDownvote(question.question_id)"
              :disabled="voting || hasVoted(question.question_id)"
              :class="[
                'p-1 transition-colors',
                hasVoted(question.question_id) &&
                userVotes[question.question_id] === 'down'
                  ? 'text-red-600'
                  : 'text-gray-400 hover:text-red-600',
              ]"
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
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>

          <!-- Question Content -->
          <div class="flex-1">
            <p class="text-gray-900 mb-2">{{ question.question }}</p>
            <div class="flex items-center justify-between">
              <p class="text-sm text-gray-500">
                Asked by
                <span class="font-medium">{{
                  question.asked_by?.first_name
                }}</span>
              </p>
              <button
                v-if="canDelete(question)"
                @click="handleDeleteQuestion(question.question_id)"
                class="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useAuthStore } from "../store";
import api from "../services/api";

const props = defineProps({
  eventId: {
    type: Number,
    required: true,
  },
  questions: {
    type: Array,
    default: () => [],
  },
  isCreator: {
    type: Boolean,
    default: false,
  },
  isRegistered: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["question-added", "question-deleted"]);
const authStore = useAuthStore();

const newQuestion = ref("");
const submitting = ref(false);
const voting = ref(false);
const questionError = ref("");
const userVotes = ref({});

const canAskQuestion = computed(() => {
  return authStore.isAuthenticated && props.isRegistered && !props.isCreator;
});

const sortedQuestions = computed(() => {
  return [...props.questions].sort((a, b) => b.votes - a.votes);
});

const hasVoted = (questionId) => {
  return userVotes.value[questionId] !== undefined;
};

const canDelete = (question) => {
  return (
    props.isCreator ||
    (authStore.currentUser &&
      question.asked_by?.user_id === authStore.currentUser.user_id)
  );
};

const handleAskQuestion = async () => {
  if (!newQuestion.value.trim()) return;

  submitting.value = true;
  questionError.value = "";

  try {
    await api.askQuestion(props.eventId, newQuestion.value.trim());
    newQuestion.value = "";
    emit("question-added");
  } catch (error) {
    questionError.value =
      error.response?.data?.error_message || "Failed to post question";
  } finally {
    submitting.value = false;
  }
};

const handleUpvote = async (questionId) => {
  if (hasVoted(questionId)) return;

  voting.value = true;
  try {
    await api.upvoteQuestion(questionId);
    userVotes.value[questionId] = "up";
    emit("question-added");
  } catch (error) {
    if (error.response?.status === 403) {
      alert("You have already voted on this question");
    }
  } finally {
    voting.value = false;
  }
};

const handleDownvote = async (questionId) => {
  if (hasVoted(questionId)) return;

  voting.value = true;
  try {
    await api.downvoteQuestion(questionId);
    userVotes.value[questionId] = "down";
    emit("question-added");
  } catch (error) {
    if (error.response?.status === 403) {
      alert("You have already voted on this question");
    }
  } finally {
    voting.value = false;
  }
};

const handleDeleteQuestion = async (questionId) => {
  if (confirm("Are you sure you want to delete this question?")) {
    try {
      await api.deleteQuestion(questionId);
      emit("question-deleted");
    } catch (error) {
      alert("Failed to delete question");
    }
  }
};

onMounted(() => {
  // 从 localStorage 加载投票记录
  const storedVotes = localStorage.getItem(`event_${props.eventId}_votes`);
  if (storedVotes) {
    userVotes.value = JSON.parse(storedVotes);
  }
});

// 保存投票记录到 localStorage
const saveVotes = () => {
  localStorage.setItem(
    `event_${props.eventId}_votes`,
    JSON.stringify(userVotes.value)
  );
};

// 监听 userVotes 变化
import { watch } from "vue";
watch(userVotes, saveVotes, { deep: true });
</script>
