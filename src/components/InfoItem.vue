<template>
  <div class="flex items-start space-x-3">
    <div
      class="w-10 h-10 flex items-center justify-center rounded-xl bg-primary-50 text-primary-600"
    >
      <!-- 正确显示 SVG -->
      <component :is="iconMap[icon] || iconMap.default" class="w-5 h-5" />
    </div>

    <div>
      <p class="text-sm text-gray-500">{{ label }}</p>
      <p class="text-gray-900 font-medium">{{ value }}</p>
    </div>
  </div>
</template>

<script setup>
import { h } from "vue";

const props = defineProps({
  icon: String,
  label: String,
  value: String,
});

// ✅ 用函数组件方式定义图标
const iconMap = {
  calendar: () =>
    h(
      "svg",
      {
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 1.5,
        viewBox: "0 0 24 24",
      },
      [
        h("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5",
        }),
      ]
    ),

  "map-pin": () =>
    h(
      "svg",
      {
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 1.5,
        viewBox: "0 0 24 24",
      },
      [
        h("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
        }),
        h("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z",
        }),
      ]
    ),

  user: () =>
    h(
      "svg",
      {
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 1.5,
        viewBox: "0 0 24 24",
      },
      [
        h("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z",
        }),
      ]
    ),

  users: () =>
    h(
      "svg",
      {
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 1.5,
        viewBox: "0 0 24 24",
      },
      [
        h("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z",
        }),
      ]
    ),

  clock: () =>
    h(
      "svg",
      {
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 1.5,
        viewBox: "0 0 24 24",
      },
      [
        h("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
        }),
      ]
    ),

  default: () =>
    h(
      "svg",
      {
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 1.5,
        viewBox: "0 0 24 24",
      },
      [
        h("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M11.25 11.25l.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zm-9-3.75h.008v.008H12V8.25z",
        }),
      ]
    ),
};
</script>
