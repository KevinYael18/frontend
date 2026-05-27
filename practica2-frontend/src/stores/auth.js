import { defineStore } from 'pinia'
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8001/api'
})

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null
  }),

  getters: {
    isAuthenticated: (state) => !!state.token
  },

  actions: {
    async login(credentials) {
      const res = await api.post('/login', credentials)
      this.token = res.data.token
      this.user = res.data.user
      localStorage.setItem('token', res.data.token)
    },

    async register(data) {
      const res = await api.post('/register', data)
      this.token = res.data.token
      this.user = res.data.user
      localStorage.setItem('token', res.data.token)
    },

    async logout() {
      localStorage.removeItem('token')
      this.token = null
      this.user = null
    }
  }
})