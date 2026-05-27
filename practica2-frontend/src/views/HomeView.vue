<script setup>
import { ref, onMounted } from 'vue'
import { getProductos } from '../services/productoService'

const productos = ref([])

onMounted(async () => {
  const res = await getProductos()
  productos.value = res.data.slice(0, 3)
})
</script>

<template>
  <div class="container">
    <h1>Tienda Online</h1>
    <p>Bienvenido al catálogo de productos.</p>

    <router-link to="/catalogo">Ver catálogo</router-link>
    |
    <router-link to="/login">Login</router-link>
    |
    <router-link to="/admin">Admin</router-link>

    <h2>Últimos productos</h2>

    <div v-for="producto in productos" :key="producto.id" class="card">
      <h3>{{ producto.nombre }}</h3>
      <p>${{ producto.precio }}</p>
      <router-link :to="`/catalogo/${producto.id}`">Ver detalle</router-link>
    </div>
  </div>
</template>