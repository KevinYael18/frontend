<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter, useRoute } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const mensaje = ref('')

const form = ref({
  email: '',
  password: ''
})

const login = async () => {
  try {
    mensaje.value = 'Ingresando...'
    await auth.login(form.value)
    router.push(route.query.redirect || '/admin')
  } catch (error) {
    console.log(error.response?.data)
    mensaje.value = error.response?.data?.message || 'Error al iniciar sesión'
  }
}
</script>

<template>
  <div class="container">
    <h1>Login</h1>

    <p>{{ mensaje }}</p>

    <form @submit.prevent="login">
      <input v-model="form.email" type="email" placeholder="Email" required />
      <input v-model="form.password" type="password" placeholder="Password" required />

      <button type="submit">Ingresar</button>
    </form>

    <router-link to="/register">Crear cuenta</router-link>
  </div>
</template>