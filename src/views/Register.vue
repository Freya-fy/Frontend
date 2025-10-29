<template>
  <div
    class="min-h-screen flex items-center justify-center relative overflow-hidden"
  >
    <!-- Background Elements -->
    <div class="absolute inset-0 -z-10">
      <!-- Animated Gradient Orbs -->
      <div
        class="absolute -top-40 -right-32 w-80 h-80 bg-gradient-to-r from-primary-500/20 to-purple-600/20 rounded-full blur-3xl animate-pulse-slow"
      ></div>
      <div
        class="absolute -bottom-40 -left-32 w-80 h-80 bg-gradient-to-r from-fuchsia-500/20 to-primary-600/20 rounded-full blur-3xl animate-pulse-slower"
      ></div>
      <div
        class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-fuchsia-500/10 rounded-full blur-3xl"
      ></div>

      <!-- Grid Pattern -->
      <div
        class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"
      ></div>
    </div>

    <div class="max-w-lg w-full mx-4">
      <!-- Enhanced Card -->
      <div
        class="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-800/50 p-8 relative overflow-hidden"
      >
        <!-- Card Background Elements -->
        <div
          class="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary-500/5 to-purple-600/5 rounded-full -translate-y-20 translate-x-20"
        ></div>
        <div
          class="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-fuchsia-500/5 to-primary-600/5 rounded-full translate-y-16 -translate-x-16"
        ></div>

        <!-- Header -->
        <div class="text-center mb-10 relative z-10">
          <!-- Animated Logo -->
          <div class="flex justify-center mb-6">
            <div class="relative">
              <div
                class="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl blur opacity-75 animate-pulse"
              ></div>
              <div
                class="relative bg-white dark:bg-gray-900 p-3 rounded-2xl shadow-lg"
              >
                <svg
                  class="w-8 h-8 text-primary-600"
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
            </div>
          </div>

          <h2
            class="text-4xl font-black bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-3 tracking-tight"
          >
            Join Eventitude
          </h2>
          <p class="text-gray-600 dark:text-gray-400 font-medium tracking-wide">
            Create your account and start exploring events
          </p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleRegister" class="space-y-6 relative z-10">
          <!-- Name Fields -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <!-- First Name -->
            <div class="group">
              <label
                class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 tracking-wide"
              >
                First Name
              </label>
              <div class="relative">
                <div
                  class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"
                >
                  <svg
                    class="w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors"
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
                <input
                  v-model="formData.first_name"
                  type="text"
                  required
                  class="input-field-enhanced pl-12 pr-4"
                  placeholder="John"
                />
                <div
                  class="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 opacity-0 group-focus-within:opacity-100 transition-opacity -z-10 blur-sm"
                ></div>
              </div>
            </div>

            <!-- Last Name -->
            <div class="group">
              <label
                class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 tracking-wide"
              >
                Last Name
              </label>
              <div class="relative">
                <div
                  class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"
                >
                  <svg
                    class="w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors"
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
                <input
                  v-model="formData.last_name"
                  type="text"
                  required
                  class="input-field-enhanced pl-12 pr-4"
                  placeholder="Doe"
                />
                <div
                  class="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 opacity-0 group-focus-within:opacity-100 transition-opacity -z-10 blur-sm"
                ></div>
              </div>
            </div>
          </div>

          <!-- Email Field -->
          <div class="group">
            <label
              class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 tracking-wide"
            >
              Email Address
            </label>
            <div class="relative">
              <div
                class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"
              >
                <svg
                  class="w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                  />
                </svg>
              </div>
              <input
                v-model="formData.email"
                type="email"
                required
                class="input-field-enhanced pl-12 pr-4"
                placeholder="your@email.com"
              />
              <div
                class="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 opacity-0 group-focus-within:opacity-100 transition-opacity -z-10 blur-sm"
              ></div>
            </div>
          </div>

          <!-- Password Field -->
          <div class="group">
            <label
              class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 tracking-wide"
            >
              Password
            </label>
            <div class="relative">
              <div
                class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"
              >
                <svg
                  class="w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors"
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
              </div>
              <input
                v-model="formData.password"
                :type="showPassword ? 'text' : 'password'"
                required
                class="input-field-enhanced pl-12 pr-12"
                placeholder="••••••••"
                minlength="8"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    v-if="showPassword"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    v-if="showPassword"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                  <path
                    v-if="!showPassword"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.59 6.59m9.02 9.02l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              </button>
              <div
                class="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500 to-purple-600 opacity-0 group-focus-within:opacity-100 transition-opacity -z-10 blur-sm"
              ></div>
            </div>

            <!-- Password Requirements -->
            <div
              class="mt-4 p-4 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900/50 rounded-2xl border border-gray-200/50 dark:border-gray-700/50"
            >
              <p
                class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center"
              >
                <svg
                  class="w-4 h-4 mr-2 text-primary-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                Password Requirements
              </p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                <div
                  class="flex items-center"
                  :class="
                    passwordRequirements.length
                      ? 'text-green-600'
                      : 'text-gray-500'
                  "
                >
                  <span class="w-2 h-2 rounded-full bg-current mr-2"></span>
                  At least 8 characters
                </div>
                <div
                  class="flex items-center"
                  :class="
                    passwordRequirements.uppercase
                      ? 'text-green-600'
                      : 'text-gray-500'
                  "
                >
                  <span class="w-2 h-2 rounded-full bg-current mr-2"></span>
                  1 uppercase letter
                </div>
                <div
                  class="flex items-center"
                  :class="
                    passwordRequirements.lowercase
                      ? 'text-green-600'
                      : 'text-gray-500'
                  "
                >
                  <span class="w-2 h-2 rounded-full bg-current mr-2"></span>
                  1 lowercase letter
                </div>
                <div
                  class="flex items-center"
                  :class="
                    passwordRequirements.number
                      ? 'text-green-600'
                      : 'text-gray-500'
                  "
                >
                  <span class="w-2 h-2 rounded-full bg-current mr-2"></span>
                  1 number
                </div>
                <div
                  class="flex items-center"
                  :class="
                    passwordRequirements.special
                      ? 'text-green-600'
                      : 'text-gray-500'
                  "
                >
                  <span class="w-2 h-2 rounded-full bg-current mr-2"></span>
                  1 special character
                </div>
              </div>

              <div
                class="mt-3 pt-3 border-t border-gray-200/50 dark:border-gray-700/50"
              >
                <p class="text-xs text-gray-600 dark:text-gray-400">
                  <span class="font-medium">Example:</span>
                  <code
                    class="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-lg ml-2 font-mono text-green-600"
                    >Hello123!</code
                  >
                </p>
              </div>
            </div>
          </div>

          <!-- Messages -->
          <transition name="slide-fade">
            <div
              v-if="errorMessage"
              class="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl flex items-start space-x-3"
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
              <p class="text-red-700 dark:text-red-400 text-sm font-medium">
                {{ errorMessage }}
              </p>
            </div>
          </transition>

          <transition name="slide-fade">
            <div
              v-if="successMessage"
              class="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-2xl flex items-start space-x-3"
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
              <p class="text-green-700 dark:text-green-400 text-sm font-medium">
                {{ successMessage }}
              </p>
            </div>
          </transition>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full py-4 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-2xl font-bold shadow-2xl shadow-primary-500/25 hover:shadow-primary-500/40 transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:transform-none disabled:hover:shadow-none relative overflow-hidden group"
          >
            <div
              class="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            ></div>
            <span class="relative z-10 flex items-center justify-center">
              <svg
                v-if="loading"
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
              {{ loading ? "Creating your account..." : "Create Account" }}
            </span>
          </button>
        </form>

        <!-- Login Link -->
        <p
          class="text-center mt-8 text-gray-600 dark:text-gray-400 font-medium"
        >
          Already have an account?
          <router-link
            to="/login"
            class="text-primary-600 font-bold hover:text-primary-700 transition-colors ml-1"
          >
            Sign in here
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../store";

const router = useRouter();
const authStore = useAuthStore();

const loading = ref(false);
const errorMessage = ref("");
const successMessage = ref("");
const showPassword = ref(false);

const formData = reactive({
  first_name: "",
  last_name: "",
  email: "",
  password: "",
});

// Password requirements checker
const passwordRequirements = computed(() => {
  return {
    length: formData.password.length >= 8,
    uppercase: /[A-Z]/.test(formData.password),
    lowercase: /[a-z]/.test(formData.password),
    number: /\d/.test(formData.password),
    special: /[!@#$%^&*]/.test(formData.password),
  };
});

const handleRegister = async () => {
  loading.value = true;
  errorMessage.value = "";
  successMessage.value = "";

  // Validate names
  if (formData.first_name.trim().length < 1) {
    errorMessage.value = "First name is required";
    loading.value = false;
    return;
  }

  if (formData.last_name.trim().length < 1) {
    errorMessage.value = "Last name is required";
    loading.value = false;
    return;
  }

  // Validate password requirements
  const requirements = passwordRequirements.value;
  if (!Object.values(requirements).every((req) => req)) {
    errorMessage.value = "Please ensure your password meets all requirements";
    loading.value = false;
    return;
  }

  try {
    await authStore.register(formData);
    successMessage.value =
      "🎉 Account created successfully! Redirecting to login...";

    setTimeout(() => {
      router.push("/login");
    }, 2000);
  } catch (error) {
    errorMessage.value =
      error.response?.data?.error_message ||
      "Registration failed. Please try again.";
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.input-field-enhanced {
  @apply w-full px-4 py-4 bg-white/80 dark:bg-gray-800/80 border-2 border-gray-200/60 dark:border-gray-700/60 rounded-2xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 dark:focus:border-primary-500 backdrop-blur-sm transition-all duration-300 font-medium placeholder-gray-400 dark:placeholder-gray-500;
}

/* Custom Animations */
@keyframes pulse-slow {
  0%,
  100% {
    opacity: 0.2;
  }
  50% {
    opacity: 0.3;
  }
}

@keyframes pulse-slower {
  0%,
  100% {
    opacity: 0.15;
  }
  50% {
    opacity: 0.25;
  }
}

.animate-pulse-slow {
  animation: pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.animate-pulse-slower {
  animation: pulse-slower 6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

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
