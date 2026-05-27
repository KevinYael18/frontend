<script setup>
import { ref, computed, onMounted } from 'vue'
import { getProductos } from '../services/productoService'

const productos = ref([])
const busqueda = ref('')

const productosFiltrados = computed(() =>
  productos.value.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
  )
)

onMounted(async () => {
  const res = await getProductos()
  productos.value = res.data
})
</script>

<template>
  <div class="container">
    <h1>Catálogo</h1>

    <router-link to="/">Inicio</router-link>

    <br><br>

    <input v-model="busqueda" placeholder="Buscar producto..." />

    <div v-for="producto in productosFiltrados" :key="producto.id" class="card">
      <h3>{{ producto.nombre }}</h3>
      <p>{{ producto.descripcion }}</p>
      <p>${{ producto.precio }}</p>
      <router-link :to="`/catalogo/${producto.id}`">Ver detalle</router-link>
    </div>
  </div>
</template>