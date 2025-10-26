<template>
  <div class="bg-white rounded-2xl shadow-lg p-6">
    <h3 class="text-xl font-bold text-gray-900 mb-4">Questions</h3>

    <!-- Ask Question Form -->
    <div v-if="authStore.isAuthenticated && canAskQuestion" class="mb-6">
      <form @submit.prevent="handleAskQuestion" class="space-y-3">
        <div class="flex gap-3">
          <input
            v-model="newQuestion"
            type="text"
            placeholder="Ask a question..."
            class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <button
            type="submit"
            :disabled="!newQuestion.trim() || submitting"
            class="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50"
          >
            {{ submitting ? "Posting..." : "Ask" }}
          </button>
        </div>

        <div class="flex justify-between items-center">
          <button
            v-if="newQuestion.trim()"
            type="button"
            @click="handleSaveDraft"
            class="text-sm text-primary-600 hover:text-primary-700 flex items-center"
          >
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
                d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
              />
            </svg>
            {{ currentDraftId ? "Update Draft" : "Save as Draft" }}
          </button>

          <button
            v-if="questionDrafts.length > 0"
            type="button"
            @click="showDrafts = !showDrafts"
            class="text-sm text-gray-600 hover:text-gray-800 flex items-center"
          >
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
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Drafts ({{ questionDrafts.length }})
          </button>
        </div>
      </form>

      <!-- 草稿列表 -->
      <div
        v-if="showDrafts && questionDrafts.length > 0"
        class="mt-4 border rounded-lg p-4 bg-gray-50"
      >
        <h4 class="text-sm font-medium text-gray-700 mb-3">Saved Drafts</h4>
        <div class="space-y-2">
          <div
            v-for="draft in questionDrafts"
            :key="draft.id"
            :class="[
              'flex items-center justify-between p-3 rounded-lg border',
              currentDraftId === draft.id
                ? 'bg-blue-50 border-blue-300'
                : 'bg-white',
            ]"
          >
            <div class="flex-1 mr-3">
              <p class="text-sm text-gray-900">{{ draft.question }}</p>
              <p class="text-xs text-gray-500 mt-1">
                {{ formatDraftTime(draft.updatedAt || draft.createdAt) }}
                <span v-if="draft.updatedAt" class="text-blue-600 ml-1"
                  >(edited)</span
                >
              </p>
            </div>
            <div class="flex space-x-2">
              <button
                @click="loadDraft(draft)"
                class="p-1 text-primary-600 hover:bg-primary-50 rounded"
                title="Load draft"
              >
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
                    d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                  />
                </svg>
              </button>
              <button
                @click="deleteDraft(draft.id)"
                class="p-1 text-red-600 hover:bg-red-50 rounded"
                title="Delete draft"
              >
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
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <p v-if="questionError" class="mt-2 text-sm text-red-600">
        {{ questionError }}
      </p>
      <p v-if="draftMessage" class="mt-2 text-sm text-green-600">
        {{ draftMessage }}
      </p>
    </div>

    <!-- 提示未注册用户 -->
    <div
      v-else-if="authStore.isAuthenticated && !canAskQuestion"
      class="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg"
    >
      <p class="text-sm text-blue-700">
        <svg
          class="w-4 h-4 inline mr-1"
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
        Register for this event to ask questions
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
        <div class="flex items-start gap-4">
          <div class="flex flex-col items-center space-y-2">
            <button
              @click="handleUpvote(question.question_id)"
              :disabled="voting"
              :class="[
                'p-2 rounded-lg transition-colors',
                userVotes[question.question_id] === 'up'
                  ? 'bg-primary-100 text-primary-600'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
              ]"
              title="Upvote"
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
                  d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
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
              :disabled="voting"
              :class="[
                'p-2 rounded-lg transition-colors',
                userVotes[question.question_id] === 'down'
                  ? 'bg-red-100 text-red-600'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
              ]"
              title="Downvote"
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
                  d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5"
                />
              </svg>
            </button>
          </div>

          <div class="flex-1">
            <p class="text-gray-900 mb-2">{{ question.question }}</p>
            <div class="flex items-center justify-between">
              <p class="text-sm text-gray-500">
                Asked by {{ question.asked_by?.first_name }}
              </p>
              <button
                v-if="canDelete(question)"
                @click="handleDeleteQuestion(question.question_id)"
                class="text-sm text-red-600 hover:text-red-700"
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
  eventId: { type: Number, required: true },
  questions: { type: Array, default: () => [] },
  isCreator: { type: Boolean, default: false },
  isRegistered: { type: Boolean, default: false },
});

const emit = defineEmits(["question-added", "question-deleted"]);
const authStore = useAuthStore();

const newQuestion = ref("");
const submitting = ref(false);
const voting = ref(false);
const questionError = ref("");
const draftMessage = ref("");
const showDrafts = ref(false);
const currentDraftId = ref(null);
const userVotes = ref({});
const questionDrafts = ref([]);

const canAskQuestion = computed(() => props.isRegistered && !props.isCreator);
const sortedQuestions = computed(() =>
  [...props.questions].sort((a, b) => b.votes - a.votes)
);

const canDelete = (question) => {
  return (
    props.isCreator ||
    (authStore.currentUser &&
      question.asked_by?.user_id === authStore.currentUser.user_id)
  );
};

const loadQuestionDrafts = () => {
  try {
    const drafts = JSON.parse(localStorage.getItem("question_drafts") || "{}");
    questionDrafts.value = drafts[props.eventId] || [];
  } catch (error) {
    console.error("Failed to load drafts:", error);
    questionDrafts.value = [];
  }
};

const handleSaveDraft = () => {
  if (!newQuestion.value.trim()) return;

  try {
    const drafts = JSON.parse(localStorage.getItem("question_drafts") || "{}");
    if (!drafts[props.eventId]) drafts[props.eventId] = [];

    if (currentDraftId.value !== null) {
      const draftIndex = drafts[props.eventId].findIndex(
        (d) => d.id === currentDraftId.value
      );
      if (draftIndex !== -1) {
        drafts[props.eventId][draftIndex] = {
          id: currentDraftId.value,
          question: newQuestion.value.trim(),
          createdAt: drafts[props.eventId][draftIndex].createdAt,
          updatedAt: Date.now(),
        };
        draftMessage.value = "Draft updated successfully!";
      }
    } else {
      drafts[props.eventId].push({
        id: Date.now(),
        question: newQuestion.value.trim(),
        createdAt: Date.now(),
      });
      draftMessage.value = "Draft saved successfully!";
    }

    localStorage.setItem("question_drafts", JSON.stringify(drafts));
    questionDrafts.value = drafts[props.eventId];
    setTimeout(() => {
      draftMessage.value = "";
    }, 3000);
    newQuestion.value = "";
    currentDraftId.value = null;
  } catch (error) {
    console.error("Failed to save draft:", error);
  }
};

const loadDraft = (draft) => {
  newQuestion.value = draft.question;
  currentDraftId.value = draft.id;
  showDrafts.value = false;
  draftMessage.value = "Draft loaded. Publish to remove it from drafts.";
  setTimeout(() => {
    draftMessage.value = "";
  }, 3000);
};

const deleteDraft = (draftId) => {
  try {
    const drafts = JSON.parse(localStorage.getItem("question_drafts") || "{}");
    if (drafts[props.eventId]) {
      drafts[props.eventId] = drafts[props.eventId].filter(
        (d) => d.id !== draftId
      );
      localStorage.setItem("question_drafts", JSON.stringify(drafts));
      questionDrafts.value = drafts[props.eventId];
      if (currentDraftId.value === draftId) {
        currentDraftId.value = null;
        newQuestion.value = "";
      }
    }
  } catch (error) {
    console.error("Failed to delete draft:", error);
  }
};

const formatDraftTime = (timestamp) => {
  const now = Date.now();
  const diffMs = now - timestamp;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? "s" : ""} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;

  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const handleAskQuestion = async () => {
  if (!newQuestion.value.trim()) return;

  submitting.value = true;
  questionError.value = "";

  try {
    await api.askQuestion(props.eventId, newQuestion.value.trim());

    if (currentDraftId.value !== null) {
      deleteDraft(currentDraftId.value);
      draftMessage.value = "Question published and draft removed!";
      setTimeout(() => {
        draftMessage.value = "";
      }, 3000);
    }

    newQuestion.value = "";
    currentDraftId.value = null;
    emit("question-added");
  } catch (error) {
    questionError.value =
      error.response?.data?.error_message || "Failed to post question";
  } finally {
    submitting.value = false;
  }
};

const handleUpvote = async (questionId) => {
  voting.value = true;
  try {
    await api.upvoteQuestion(questionId);
    userVotes.value[questionId] = "up";
    emit("question-added");
  } catch (error) {
    if (error.response?.status !== 403) questionError.value = "Failed to vote";
  } finally {
    voting.value = false;
  }
};

const handleDownvote = async (questionId) => {
  voting.value = true;
  try {
    await api.downvoteQuestion(questionId);
    userVotes.value[questionId] = "down";
    emit("question-added");
  } catch (error) {
    if (error.response?.status !== 403) questionError.value = "Failed to vote";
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
      questionError.value = "Failed to delete question";
    }
  }
};

onMounted(() => {
  loadQuestionDrafts();
});
</script>
