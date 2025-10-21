<template>
  <nav class="bg-white shadow-lg sticky top-0 z-50">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-2">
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
          <span
            class="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent"
          >
            Eventitude
          </span>
        </router-link>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-6">
          <router-link to="/" class="nav-link"> Explore Events </router-link>

          <template v-if="authStore.isAuthenticated">
            <router-link to="/my-events" class="nav-link">
              My Events
            </router-link>
            <router-link to="/attending" class="nav-link">
              Attending
            </router-link>

            <div class="flex items-center space-x-4 border-l pl-6">
              <!-- User Avatar and Info -->
              <div class="flex items-center space-x-3">
                <div
                  class="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white"
                >
                  {{ authStore.currentUser?.first_name?.[0]
                  }}{{ authStore.currentUser?.last_name?.[0] }}
                </div>
                <div class="hidden xl:block">
                  <p class="text-sm font-medium text-gray-900">
                    {{ authStore.currentUser?.first_name }}
                    {{ authStore.currentUser?.last_name }}
                  </p>
                  <p class="text-xs text-gray-500">
                    {{ authStore.currentUser?.email }}
                  </p>
                </div>
              </div>
              <button @click="handleLogout" class="btn-secondary">
                Logout
              </button>
            </div>
          </template>

          <template v-else>
            <router-link to="/login" class="btn-secondary"> Login </router-link>
            <router-link to="/register" class="btn-primary">
              Sign Up
            </router-link>
          </template>
        </div>

        <!-- Mobile Menu Button -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden p-2 rounded-lg hover:bg-gray-100"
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
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" class="md:hidden py-4 border-t">
        <div class="flex flex-col space-y-3">
          <router-link
            to="/"
            class="mobile-nav-link"
            @click="mobileMenuOpen = false"
          >
            Explore Events
          </router-link>

          <template v-if="authStore.isAuthenticated">
            <router-link
              to="/my-events"
              class="mobile-nav-link"
              @click="mobileMenuOpen = false"
            >
              My Events
            </router-link>
            <router-link
              to="/attending"
              class="mobile-nav-link"
              @click="mobileMenuOpen = false"
            >
              Attending
            </router-link>
            <button
              @click="handleLogout"
              class="mobile-nav-link text-left text-red-600"
            >
              Logout
            </button>
          </template>

          <template v-else>
            <router-link
              to="/login"
              class="mobile-nav-link"
              @click="mobileMenuOpen = false"
            >
              Login
            </router-link>
            <router-link
              to="/register"
              class="mobile-nav-link"
              @click="mobileMenuOpen = false"
            >
              Sign Up
            </router-link>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../store";

const router = useRouter();
const authStore = useAuthStore();
const mobileMenuOpen = ref(false);

const handleLogout = async () => {
  await authStore.logout();
  mobileMenuOpen.value = false;
  router.push("/login");
};
</script>

<style scoped>
.nav-link {
  @apply text-gray-700 hover:text-primary-600 font-medium transition-colors;
}

.mobile-nav-link {
  @apply px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors;
}

.btn-primary {
  @apply px-6 py-2 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-medium 
         hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200;
}

.btn-secondary {
  @apply px-6 py-2 border-2 border-primary-600 text-primary-600 rounded-lg font-medium 
         hover:bg-primary-50 transition-all duration-200;
}
</style>
