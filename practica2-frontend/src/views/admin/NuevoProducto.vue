<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createProducto } from '../../services/productoService'

const router = useRouter()
const mensaje = ref('')

const form = ref({
  nombre: '',
  descripcion: '',
  precio: '',
  stock: ''
})

const guardar = async () => {
  try {
    mensaje.value = 'Guardando...'

    const datos = {
      nombre: form.value.nombre,
      descripcion: form.value.descripcion,
      precio: Number(form.value.precio),
      stock: Number(form.value.stock)
    }

    await createProducto(datos)

    mensaje.value = 'Producto guardado correctamente'
    router.push('/admin/productos')
  } catch (error) {
    console.log(error)
    mensaje.value =
      error.response?.data?.message ||
      JSON.stringify(error.response?.data) ||
      'Error desconocido'
  }
}
</script>

<template>
  <div class="container">
    <h1>Nuevo Producto</h1>

    <p>{{ mensaje }}</p>

    <form @submit.prevent="guardar">
      <input v-model="form.nombre" placeholder="Nombre" required />
      <input v-model="form.descripcion" placeholder="Descripción" />
      <input v-model="form.precio" type="number" placeholder="Precio" required />
      <input v-model="form.stock" type="number" placeholder="Stock" required />

      <button type="submit">Guardar</button>
    </form>
  </div>
</template>