import axios from "axios";

const API_BASE_URL = "http://localhost:3333";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("session_token");
    if (token) {
      config.headers["X-Authorization"] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("session_token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default {
  register(userData) {
    return api.post("/users", userData);
  },

  login(credentials) {
    return api.post("/login", credentials);
  },

  logout() {
    return api.post("/logout");
  },

  getCategories() {
    return api.get("/categories");
  },

  createCategory(categoryData) {
    return api.post("/categories", categoryData);
  },

  createEvent(eventData) {
    return api.post("/events", eventData);
  },

  getEvent(eventId) {
    return api.get(`/event/${eventId}`);
  },

  updateEvent(eventId, eventData) {
    return api.patch(`/event/${eventId}`, eventData);
  },

  deleteEvent(eventId) {
    return api.delete(`/event/${eventId}`);
  },

  registerForEvent(eventId) {
    return api.post(`/event/${eventId}`);
  },

  searchEvents(params) {
    return api.get("/search", { params });
  },

  askQuestion(eventId, question) {
    return api.post(`/event/${eventId}/question`, { question });
  },

  deleteQuestion(questionId) {
    return api.delete(`/question/${questionId}`);
  },

  upvoteQuestion(questionId) {
    return api.post(`/question/${questionId}/vote`);
  },

  downvoteQuestion(questionId) {
    return api.delete(`/question/${questionId}/vote`);
  },
};
