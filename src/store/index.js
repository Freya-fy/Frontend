import { defineStore } from "pinia";
import api from "../services/api";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: JSON.parse(localStorage.getItem("user")) || null,
    token: localStorage.getItem("session_token") || null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    currentUser: (state) => state.user,
  },

  actions: {
    async login(credentials) {
      try {
        const response = await api.login(credentials);
        this.user = response.data.user;
        this.token = response.data.session_token;
        localStorage.setItem("user", JSON.stringify(response.data.user));
        localStorage.setItem("session_token", response.data.session_token);
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    async register(userData) {
      try {
        await api.register(userData);
      } catch (error) {
        throw error;
      }
    },

    async logout() {
      try {
        await api.logout();
      } catch (error) {
        console.error("Logout error:", error);
      } finally {
        this.user = null;
        this.token = null;
        localStorage.removeItem("user");
        localStorage.removeItem("session_token");
      }
    },
  },
});

export const useCategoryStore = defineStore("category", {
  state: () => ({
    categories: [],
    loading: false,
  }),

  actions: {
    async fetchCategories() {
      this.loading = true;
      try {
        const response = await api.getCategories();
        this.categories = response.data;
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        this.loading = false;
      }
    },
  },
});
