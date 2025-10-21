<template>
  <div
    class="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 animate-pulse"
  >
    <!-- Header -->
    <div class="h-3 bg-gradient-to-r from-gray-200 to-gray-300"></div>

    <div class="p-6">
      <!-- Title -->
      <div class="flex items-start justify-between mb-3">
        <div class="flex-1">
          <div class="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div class="h-6 bg-gray-200 rounded w-1/2"></div>
        </div>
        <div class="w-10 h-10 bg-gray-200 rounded-full ml-2"></div>
      </div>

      <!-- Description -->
      <div class="space-y-2 mb-4">
        <div class="h-4 bg-gray-200 rounded w-full"></div>
        <div class="h-4 bg-gray-200 rounded w-5/6"></div>
      </div>

      <!-- Categories -->
      <div class="flex gap-2 mb-4">
        <div class="h-6 bg-gray-200 rounded-full w-20"></div>
        <div class="h-6 bg-gray-200 rounded-full w-24"></div>
      </div>

      <!-- Divider -->
      <div class="border-t border-gray-100 my-4"></div>

      <!-- Details -->
      <div class="space-y-3">
        <div class="flex items-center">
          <div class="w-8 h-8 bg-gray-200 rounded-lg mr-3"></div>
          <div class="h-4 bg-gray-200 rounded w-32"></div>
        </div>
        <div class="flex items-center">
          <div class="w-8 h-8 bg-gray-200 rounded-lg mr-3"></div>
          <div class="h-4 bg-gray-200 rounded w-40"></div>
        </div>
        <div class="flex items-center">
          <div class="w-8 h-8 bg-gray-200 rounded-lg mr-3"></div>
          <div class="h-4 bg-gray-200 rounded w-36"></div>
        </div>
      </div>

      <!-- Footer -->
      <div
        class="flex items-center justify-between pt-4 mt-4 border-t border-gray-100"
      >
        <div class="flex items-center">
          <div class="w-8 h-8 bg-gray-200 rounded-lg mr-2"></div>
          <div>
            <div class="h-3 bg-gray-200 rounded w-16 mb-1"></div>
            <div class="h-4 bg-gray-200 rounded w-12"></div>
          </div>
        </div>
        <div class="h-8 bg-gray-200 rounded-full w-16"></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>
