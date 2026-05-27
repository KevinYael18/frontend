<script setup>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const logout = () => {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <div class="admin">
    <aside>
      <h2>Panel Admin</h2>
      <p>Usuario: {{ auth.user?.name || 'Administrador' }}</p>

      <router-link to="/admin">Dashboard</router-link>
      <br>
      <router-link to="/admin/productos">Productos</router-link>
      <br>
      <router-link to="/admin/nuevo">Nuevo producto</router-link>
      <br><br>

      <button @click="logout">Cerrar sesión</button>
    </aside>

    <main>
      <router-view />
    </main>
  </div>
</template>

<style>
.admin {
  display: flex;
  gap: 30px;
}

aside {
  width: 220px;
  background: #eee;
  padding: 20px;
  min-height: 100vh;
}

main {
  padding: 20px;
}
</style>