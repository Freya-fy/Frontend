import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../store";

const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import("../views/Home.vue"),
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("../views/Login.vue"),
  },
  {
    path: "/register",
    name: "Register",
    component: () => import("../views/Register.vue"),
  },
  {
    path: "/my-events",
    name: "MyEvents",
    component: () => import("../views/MyEvents.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/attending",
    name: "AttendingEvents",
    component: () => import("../views/AttendingEvents.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/event/:id",
    name: "EventDetail",
    component: () => import("../views/EventDetailView.vue"),
  },
  {
    path: "/profile",
    name: "Profile",
    component: () => import("../views/Profile.vue"),
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next("/login");
  } else if (
    (to.name === "Login" || to.name === "Register") &&
    authStore.isAuthenticated
  ) {
    next("/");
  } else {
    next();
  }
});

export default router;
