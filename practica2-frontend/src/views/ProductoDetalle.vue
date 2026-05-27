<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getProducto } from '../services/productoService'

const props = defineProps({
  id: String
})

const router = useRouter()
const producto = ref(null)

onMounted(async () => {
  const res = await getProducto(props.id)
  producto.value = res.data
})
</script>

<template>
  <div class="container">
    <div v-if="producto">
      <h1>{{ producto.nombre }}</h1>
      <p>{{ producto.descripcion }}</p>
      <p>Precio: ${{ producto.precio }}</p>
      <p>Stock: {{ producto.stock }}</p>

      <button @click="router.back()">Volver al catálogo</button>
    </div>
  </div>
</template>