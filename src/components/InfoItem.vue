<template>
  <div class="flex items-start space-x-3">
    <div
      class="w-10 h-10 flex items-center justify-center rounded-xl bg-primary-50 text-primary-600"
    >
      <i
        :class="['fa-solid', iconMap[icon] || 'fa-circle-info', 'text-lg']"
      ></i>
    </div>
    <div>
      <p class="text-sm text-gray-500">{{ label }}</p>
      <p class="text-gray-900 font-medium">{{ value }}</p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  icon: String,
  label: String,
  value: String,
});

const iconMap = {
  calendar: "fa-calendar-days",
  map: "fa-map-marker-alt",
  "map-pin": "fa-map-pin",
  user: "fa-user",
  users: "fa-users",
  clock: "fa-clock",
};
</script>
