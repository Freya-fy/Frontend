<template>
  <div
    class="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8"
  >
    <!-- Section Header -->
    <div class="flex items-center justify-between mb-8">
      <div class="flex items-center space-x-4">
        <div
          class="w-12 h-12 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg"
        >
          <svg
            class="w-6 h-6 text-white"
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
        </div>
        <div>
          <h3 class="text-2xl font-bold text-gray-900">
            Questions & Discussions
          </h3>
          <p class="text-gray-600 mt-1">
            Get your questions answered by the community
          </p>
        </div>
      </div>
      <div class="text-right">
        <div class="text-2xl font-black text-primary-600">
          {{ questions.length }}
        </div>
        <div class="text-sm text-gray-500">Total Questions</div>
      </div>
    </div>

    <!-- Ask Question Form -->
    <div v-if="authStore.isAuthenticated && canAskQuestion" class="mb-8">
      <div
        class="bg-gradient-to-br from-primary-50 to-purple-50 rounded-2xl border border-primary-200/50 p-6"
      >
        <h4 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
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
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          Ask a Question
        </h4>

        <form @submit.prevent="handleAskQuestion" class="space-y-4">
          <!-- Input Field -->
          <div class="relative">
            <textarea
              v-model="newQuestion"
              rows="3"
              placeholder="What would you like to know about this event?"
              class="w-full px-4 py-3 bg-white/80 border-2 border-gray-300/50 rounded-2xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-300 resize-none placeholder-gray-400 font-medium"
            ></textarea>
            <div
              class="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 opacity-0 focus-within:opacity-5 transition-opacity -z-10 blur-sm"
            ></div>
          </div>

          <!-- Action Buttons -->
          <div
            class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <!-- Draft Actions -->
            <div class="flex items-center space-x-4">
              <!-- Save Draft -->
              <button
                v-if="newQuestion.trim()"
                type="button"
                @click="handleSaveDraft"
                class="group flex items-center text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
              >
                <div
                  class="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center mr-2 group-hover:bg-primary-200 transition-colors"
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
                      d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                    />
                  </svg>
                </div>
                {{ currentDraftId ? "Update Draft" : "Save as Draft" }}
              </button>

              <!-- Toggle Drafts -->
              <button
                v-if="questionDrafts.length > 0"
                type="button"
                @click="showDrafts = !showDrafts"
                class="group flex items-center text-sm text-gray-600 hover:text-gray-800 font-medium transition-colors"
              >
                <div
                  class="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-2 group-hover:bg-gray-200 transition-colors"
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
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                Drafts ({{ questionDrafts.length }})
              </button>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              :disabled="!newQuestion.trim() || submitting"
              class="group relative overflow-hidden bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-2xl font-semibold py-3 px-8 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:transform-none"
            >
              <div
                class="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              ></div>
              <span class="relative z-10 flex items-center">
                <svg
                  v-if="submitting"
                  class="w-5 h-5 mr-2 animate-spin"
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
                {{ submitting ? "Posting Question..." : "Ask Question" }}
              </span>
            </button>
          </div>
        </form>

        <!-- Drafts Panel -->
        <transition name="slide-fade">
          <div
            v-if="showDrafts && questionDrafts.length > 0"
            class="mt-6 bg-white/80 rounded-2xl border border-gray-200/50 p-4 backdrop-blur-sm"
          >
            <h5
              class="text-sm font-semibold text-gray-700 mb-3 flex items-center"
            >
              <svg
                class="w-4 h-4 mr-2 text-primary-600"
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
              Your Drafts
            </h5>

            <div class="space-y-3">
              <div
                v-for="draft in questionDrafts"
                :key="draft.id"
                :class="[
                  'group flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer',
                  currentDraftId === draft.id
                    ? 'bg-primary-50 border-primary-300 shadow-md'
                    : 'bg-white border-gray-200/50 hover:border-primary-300 hover:shadow-md',
                ]"
                @click="loadDraft(draft)"
              >
                <div class="flex-1 mr-4">
                  <p class="text-sm font-medium text-gray-900 mb-1">
                    {{ draft.question }}
                  </p>
                  <p class="text-xs text-gray-500 flex items-center">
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
                    {{ formatDraftTime(draft.updatedAt || draft.createdAt) }}
                    <span v-if="draft.updatedAt" class="text-primary-600 ml-1"
                      >(edited)</span
                    >
                  </p>
                </div>

                <div
                  class="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <button
                    @click.stop="loadDraft(draft)"
                    class="p-2 text-primary-600 hover:bg-primary-100 rounded-lg transition-colors"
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
                    @click.stop="deleteDraft(draft.id)"
                    class="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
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
        </transition>

        <!-- Messages -->
        <transition name="slide-fade">
          <div
            v-if="questionError"
            class="mt-4 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start space-x-3"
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
            <p class="text-red-700 text-sm font-medium">{{ questionError }}</p>
          </div>
        </transition>

        <transition name="slide-fade">
          <div
            v-if="draftMessage"
            class="mt-4 p-4 bg-green-50 border border-green-200 rounded-2xl flex items-start space-x-3"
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
            <p class="text-green-700 text-sm font-medium">{{ draftMessage }}</p>
          </div>
        </transition>
      </div>
    </div>

    <!-- Registration Required Message -->
    <div
      v-else-if="authStore.isAuthenticated && !canAskQuestion"
      class="mb-8 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200/50 backdrop-blur-sm"
    >
      <div class="flex items-center space-x-4">
        <div
          class="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center"
        >
          <svg
            class="w-6 h-6 text-blue-600"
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
        </div>
        <div>
          <h4 class="text-lg font-semibold text-blue-900">
            Registration Required
          </h4>
          <p class="text-blue-700 mt-1">
            Register for this event to participate in discussions and ask
            questions.
          </p>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="questions.length === 0" class="text-center py-12">
      <div
        class="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner"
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
            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h4 class="text-xl font-semibold text-gray-900 mb-2">No Questions Yet</h4>
      <p class="text-gray-600 max-w-md mx-auto">
        Be the first to start a discussion! Ask a question to get helpful
        answers from the event organizer and community.
      </p>
    </div>

    <!-- Questions List -->
    <div v-else class="space-y-6">
      <div
        v-for="question in sortedQuestions"
        :key="question.question_id"
        class="group bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-gray-200/50 p-6 hover:border-primary-300/50 hover:shadow-xl transition-all duration-300"
      >
        <div class="flex items-start gap-6">
          <!-- Voting Controls -->
          <div class="flex flex-col items-center space-y-3">
            <!-- Upvote -->
            <button
              @click="handleUpvote(question.question_id)"
              :disabled="voting"
              :class="[
                'p-2 rounded-xl transition-all duration-300 transform hover:scale-110',
                userVotes[question.question_id] === 'up'
                  ? 'bg-gradient-to-br from-primary-500 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:shadow-md',
              ]"
              title="Upvote"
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
                  d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                />
              </svg>
            </button>

            <!-- Vote Count -->
            <span
              :class="[
                'text-lg font-black px-3 py-1 rounded-lg',
                question.votes > 0
                  ? 'text-primary-600 bg-primary-50'
                  : question.votes < 0
                  ? 'text-red-600 bg-red-50'
                  : 'text-gray-600 bg-gray-100',
              ]"
            >
              {{ question.votes }}
            </span>

            <!-- Downvote -->
            <button
              @click="handleDownvote(question.question_id)"
              :disabled="voting"
              :class="[
                'p-2 rounded-xl transition-all duration-300 transform hover:scale-110',
                userVotes[question.question_id] === 'down'
                  ? 'bg-gradient-to-br from-red-500 to-orange-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:shadow-md',
              ]"
              title="Downvote"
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
                  d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5"
                />
              </svg>
            </button>
          </div>

          <!-- Question Content -->
          <div class="flex-1 min-w-0">
            <p class="text-lg text-gray-900 mb-4 leading-relaxed font-medium">
              {{ question.question }}
            </p>

            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2 text-sm text-gray-500">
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
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <span
                  >{{ question.asked_by?.first_name }}
                  {{ question.asked_by?.last_name }}</span
                >
              </div>

              <!-- Delete Button -->
              <button
                v-if="canDelete(question)"
                @click="handleDeleteQuestion(question.question_id)"
                class="opacity-0 group-hover:opacity-100 p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all duration-300 flex items-center space-x-2"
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
                <span class="text-sm font-medium">Delete</span>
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

// ... rest of the JavaScript logic remains the same as your original code
// (loadQuestionDrafts, handleSaveDraft, loadDraft, deleteDraft, formatDraftTime,
//  handleAskQuestion, handleUpvote, handleDownvote, handleDeleteQuestion, onMounted)

// 为了保持完整性，这里保留所有原有的 JavaScript 逻辑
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
      const index = drafts[props.eventId].findIndex(
        (d) => d.id === currentDraftId.value
      );
      if (index !== -1) {
        drafts[props.eventId][index] = {
          id: currentDraftId.value,
          question: newQuestion.value.trim(),
          createdAt: drafts[props.eventId][index].createdAt,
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

    setTimeout(() => (draftMessage.value = ""), 3000);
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
  setTimeout(() => (draftMessage.value = ""), 3000);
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
  const mins = Math.floor(diffMs / 60000);
  const hours = Math.floor(diffMs / 3600000);
  const days = Math.floor(diffMs / 86400000);

  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min${mins > 1 ? "s" : ""} ago`;
  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;

  return new Date(timestamp).toLocaleDateString("en-US", {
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
      setTimeout(() => (draftMessage.value = ""), 3000);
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

onMounted(loadQuestionDrafts);
</script>

<style scoped>
.slide-fade-enter-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.slide-fade-leave-active {
  transition: all 0.2s cubic-bezier(0.4, 0, 1, 1);
}
.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
