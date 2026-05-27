<script setup>
import { ref, onMounted } from 'vue'
import { getProductos, deleteProducto } from '../../services/productoService'

const productos = ref([])

const cargar = async () => {
  const res = await getProductos()
  productos.value = res.data
}

const eliminar = async (id) => {
  if (confirm('¿Eliminar producto?')) {
    await deleteProducto(id)
    cargar()
  }
}

onMounted(cargar)
</script>

<template>
  <div>
    <h1>Gestión de Productos</h1>

    <router-link to="/admin/nuevo">Agregar producto</router-link>

    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Acción</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="producto in productos" :key="producto.id">
          <td>{{ producto.id }}</td>
          <td>{{ producto.nombre }}</td>
          <td>${{ producto.precio }}</td>
          <td>{{ producto.stock }}</td>
          <td>
            <button @click="eliminar(producto.id)">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>