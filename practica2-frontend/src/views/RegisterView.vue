<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const mensaje = ref('')

const form = ref({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const register = async () => {
  try {
    mensaje.value = 'Registrando...'
    await auth.register(form.value)
    router.push('/admin')
  } catch (error) {
    console.log(error)
    mensaje.value = error.response?.data?.message || 'Error al registrar'
  }
}
</script>

<template>
  <div>
    <h1>Registro</h1>

    <p>{{ mensaje }}</p>

    <form @submit.prevent="register">
      <input v-model="form.name" placeholder="Nombre" required />
      <input v-model="form.email" type="email" placeholder="Email" required />
      <input v-model="form.password" type="password" placeholder="Password" required />
      <input v-model="form.password_confirmation" type="password" placeholder="Confirmar Password" required />

      <button type="submit">Registrarse</button>
    </form>
  </div>
</template>