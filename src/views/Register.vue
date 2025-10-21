<template>
  <div class="min-h-[80vh] flex items-center justify-center">
    <div class="max-w-md w-full">
      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <!-- Header -->
        <div class="text-center mb-8">
          <h2
            class="text-3xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent"
          >
            Create Account
          </h2>
          <p class="text-gray-600 mt-2">Join Eventitude today</p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleRegister" class="space-y-6">
          <!-- First Name -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              First Name
            </label>
            <input
              v-model="formData.first_name"
              type="text"
              required
              class="input-field"
              placeholder="John"
            />
          </div>

          <!-- Last Name -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Last Name
            </label>
            <input
              v-model="formData.last_name"
              type="text"
              required
              class="input-field"
              placeholder="Doe"
            />
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              v-model="formData.email"
              type="email"
              required
              class="input-field"
              placeholder="your@email.com"
            />
          </div>

          <!-- Password -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Password *
            </label>
            <input
              v-model="formData.password"
              type="password"
              required
              class="input-field"
              placeholder="••••••••"
              minlength="8"
            />
            <p class="text-xs text-gray-500 mt-2">
              <span class="font-medium">Password must include:</span><br />
              • At least 8 characters<br />
              • 1 uppercase letter (A-Z)<br />
              • 1 lowercase letter (a-z)<br />
              • 1 number (0-9)<br />
              • 1 special character (!@#$%^&*)
            </p>
            <p class="text-xs text-green-600 mt-1">
              Example:
              <code class="bg-gray-100 px-2 py-0.5 rounded">Hello123!</code>
            </p>
          </div>

          <!-- Error Message -->
          <div
            v-if="errorMessage"
            class="p-4 bg-red-50 border border-red-200 rounded-lg"
          >
            <p class="text-red-700 text-sm">{{ errorMessage }}</p>
          </div>

          <!-- Success Message -->
          <div
            v-if="successMessage"
            class="p-4 bg-green-50 border border-green-200 rounded-lg"
          >
            <p class="text-green-700 text-sm">{{ successMessage }}</p>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-50"
          >
            {{ loading ? "Creating account..." : "Create Account" }}
          </button>
        </form>

        <!-- Login Link -->
        <p class="text-center mt-6 text-gray-600">
          Already have an account?
          <router-link
            to="/login"
            class="text-primary-600 font-medium hover:text-primary-700"
          >
            Sign in
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../store";

const router = useRouter();
const authStore = useAuthStore();

const loading = ref(false);
const errorMessage = ref("");
const successMessage = ref("");

const formData = reactive({
  first_name: "",
  last_name: "",
  email: "",
  password: "",
});

const handleRegister = async () => {
  loading.value = true;
  errorMessage.value = "";
  successMessage.value = "";

  // 客户端密码验证
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

  if (!passwordRegex.test(formData.password)) {
    errorMessage.value =
      "Password must be at least 8 characters and include: 1 uppercase, 1 lowercase, 1 number, and 1 special character (!@#$%^&*)";
    loading.value = false;
    return;
  }

  // 验证名字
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

  try {
    await authStore.register(formData);
    successMessage.value =
      "Account created successfully! Redirecting to login...";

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
.input-field {
  @apply w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent;
}
</style>
