<template>
  <nav
    class="backdrop-blur-xl bg-white/80 dark:bg-gray-900/90 shadow-2xl shadow-primary-500/5 sticky top-0 z-50 border-b border-white/20 dark:border-gray-800/50"
  >
    <div class="container mx-auto px-6">
      <div class="flex justify-between items-center h-20">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-3 group relative">
          <div class="relative">
            <div
              class="absolute inset-0 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300"
            ></div>
            <svg
              class="relative w-9 h-9 text-white group-hover:scale-110 transition-all duration-300"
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
          <div class="flex flex-col">
            <span
              class="text-2xl font-black bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 bg-clip-text text-transparent tracking-tight"
            >
              Eventitude
            </span>
            <span
              class="text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wide"
            >
              Discover Experiences
            </span>
          </div>
        </router-link>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex items-center space-x-10">
          <router-link to="/" class="nav-link-desktop">
            <span class="relative z-10">Explore</span>
          </router-link>

          <template v-if="authStore.isAuthenticated">
            <router-link to="/my-events" class="nav-link-desktop">
              <span class="relative z-10">My Events</span>
            </router-link>
            <router-link to="/attending" class="nav-link-desktop">
              <span class="relative z-10">Attending</span>
            </router-link>

            <div
              class="flex items-center space-x-6 border-l border-gray-200/50 dark:border-gray-700/50 pl-8 ml-4"
            >
              <!-- Enhanced Avatar -->
              <div class="flex items-center space-x-4 group cursor-pointer">
                <div class="relative">
                  <div
                    class="absolute inset-0 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity duration-300"
                  ></div>
                  <div
                    class="relative w-11 h-11 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-xl ring-2 ring-white/50 group-hover:ring-white/70 transition-all duration-300"
                  >
                    {{ authStore.currentUser?.first_name?.[0] }}
                    {{ authStore.currentUser?.last_name?.[0] }}
                  </div>
                </div>
                <div class="hidden xl:block leading-tight">
                  <p
                    class="text-sm font-bold text-gray-900 dark:text-white tracking-tight"
                  >
                    {{ authStore.currentUser?.first_name }}
                    {{ authStore.currentUser?.last_name }}
                  </p>
                  <p
                    class="text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wide"
                  >
                    {{ authStore.currentUser?.email }}
                  </p>
                </div>
              </div>

              <button @click="handleLogout" class="btn-logout">
                <svg
                  class="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                Logout
              </button>
            </div>
          </template>

          <template v-else>
            <div class="flex items-center space-x-4">
              <router-link to="/login" class="btn-secondary-enhanced">
                Sign In
              </router-link>
              <router-link to="/register" class="btn-primary-enhanced">
                <span class="relative z-10">Get Started</span>
              </router-link>
            </div>
          </template>
        </div>

        <!-- Enhanced Mobile Menu Button -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="lg:hidden p-3 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/30 dark:border-gray-700/30 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <svg
            class="w-6 h-6 text-gray-700 dark:text-gray-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              v-if="!mobileMenuOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Enhanced Mobile Menu -->
      <transition name="slide-down">
        <div
          v-if="mobileMenuOpen"
          class="lg:hidden py-6 border-t border-gray-200/30 dark:border-gray-700/30 bg-white/90 dark:bg-gray-900/95 backdrop-blur-xl rounded-b-3xl shadow-2xl mt-2"
        >
          <div class="flex flex-col space-y-2">
            <router-link
              to="/"
              class="mobile-nav-link-enhanced"
              @click="mobileMenuOpen = false"
            >
              <svg
                class="w-5 h-5 mr-3"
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
              Explore Events
            </router-link>

            <template v-if="authStore.isAuthenticated">
              <router-link
                to="/my-events"
                class="mobile-nav-link-enhanced"
                @click="mobileMenuOpen = false"
              >
                <svg
                  class="w-5 h-5 mr-3"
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
                My Events
              </router-link>
              <router-link
                to="/attending"
                class="mobile-nav-link-enhanced"
                @click="mobileMenuOpen = false"
              >
                <svg
                  class="w-5 h-5 mr-3"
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
                Attending
              </router-link>
              <button
                @click="handleLogout"
                class="mobile-nav-link-enhanced text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <svg
                  class="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                Logout
              </button>
            </template>

            <template v-else>
              <router-link
                to="/login"
                class="mobile-nav-link-enhanced"
                @click="mobileMenuOpen = false"
              >
                <svg
                  class="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                  />
                </svg>
                Sign In
              </router-link>
              <router-link
                to="/register"
                class="mobile-nav-link-enhanced border-transparent"
                @click="mobileMenuOpen = false"
              >
                <svg
                  class="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                  />
                </svg>
                Create Account
              </router-link>
            </template>
          </div>
        </div>
      </transition>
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
/* Enhanced Desktop Navigation Links */
.nav-link-desktop {
  @apply relative px-1 py-2 text-gray-700 dark:text-gray-200 font-semibold text-[15px] tracking-wide transition-all duration-300;
}

.nav-link-desktop::before {
  content: "";
  @apply absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-primary-500 to-fuchsia-500 rounded-full transform scale-x-0 transition-transform duration-300;
}

.nav-link-desktop:hover::before {
  @apply scale-x-100;
}

.nav-link-desktop.router-link-active::before {
  @apply scale-x-100;
}

/* Enhanced Buttons */
.btn-primary-enhanced {
  @apply relative px-8 py-3 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 text-white rounded-2xl font-bold shadow-2xl shadow-primary-500/25 hover:shadow-primary-500/40 hover:scale-105 transition-all duration-300 overflow-hidden;
}

.btn-primary-enhanced::before {
  content: "";
  @apply absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300;
}

.btn-secondary-enhanced {
  @apply px-7 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-2xl font-bold hover:border-primary-400 dark:hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-300 hover:scale-105;
}

.btn-logout {
  @apply flex items-center px-5 py-2.5 text-red-600 dark:text-red-400 border-2 border-red-200 dark:border-red-800 rounded-xl font-semibold hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300;
}

/* Enhanced Mobile Navigation */
.mobile-nav-link-enhanced {
  @apply flex items-center mx-4 px-5 py-4 text-gray-700 dark:text-gray-200 hover:bg-gradient-to-r hover:from-primary-50 hover:to-fuchsia-50 dark:hover:from-gray-800 dark:hover:to-gray-800 rounded-2xl transition-all duration-300 font-semibold border-2 border-transparent hover:border-primary-100 dark:hover:border-gray-700;
}

/* Enhanced Animations */
.slide-down-enter-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.slide-down-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 1, 1);
}
.slide-down-enter-from {
  opacity: 0;
  transform: translateY(-10px) scale(0.98);
}
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.98);
}

/* Glass morphism enhancement */
nav {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.8) 0%,
    rgba(255, 255, 255, 0.6) 100%
  );
  backdrop-filter: blur(20px) saturate(180%);
}

.dark nav {
  background: linear-gradient(
    135deg,
    rgba(17, 24, 39, 0.9) 0%,
    rgba(17, 24, 39, 0.7) 100%
  );
}
</style>
