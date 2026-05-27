<script setup>
import { ref, onMounted } from 'vue'
import {
  getProductos,
  createProducto,
  updateProducto,
  deleteProducto
} from './services/productoService'

const productos = ref([])
const mensaje = ref('')
const editando = ref(false)
const productoId = ref(null)

const form = ref({
  nombre: '',
  descripcion: '',
  precio: '',
  stock: ''
})

const cargarProductos = async () => {
  try {
    const respuesta = await getProductos()
    productos.value = respuesta.data
  } catch (error) {
    mensaje.value = 'Error al cargar productos'
  }
}

const guardarProducto = async () => {
  try {
    if (editando.value) {
      await updateProducto(productoId.value, form.value)
      mensaje.value = 'Producto actualizado'
    } else {
      await createProducto(form.value)
      mensaje.value = 'Producto creado'
    }

    limpiarFormulario()
    cargarProductos()
 } catch (error) {
  console.log(error.response?.data)
  mensaje.value = 'Error al guardar: ' + JSON.stringify(error.response?.data)
}
}

const editarProducto = (producto) => {
  editando.value = true
  productoId.value = producto.id
  form.value = { ...producto }
}

const eliminarProducto = async (id) => {
  if (confirm('¿Eliminar producto?')) {
    await deleteProducto(id)
    cargarProductos()
  }
}

const limpiarFormulario = () => {
  editando.value = false
  productoId.value = null

  form.value = {
    nombre: '',
    descripcion: '',
    precio: '',
    stock: ''
  }
}

onMounted(cargarProductos)
</script>

<template>
  <div class="container">
    <h1>CRUD de Productos</h1>

    <p>{{ mensaje }}</p>

    <form @submit.prevent="guardarProducto">
      <input v-model="form.nombre" placeholder="Nombre" required />
      <input v-model="form.descripcion" placeholder="Descripción" />
      <input v-model="form.precio" type="number" placeholder="Precio" required />
      <input v-model="form.stock" type="number" placeholder="Stock" required />

      <button type="submit">
        {{ editando ? 'Actualizar' : 'Crear' }}
      </button>

      <button v-if="editando" type="button" @click="limpiarFormulario">
        Cancelar
      </button>
    </form>

    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="producto in productos" :key="producto.id">
          <td>{{ producto.id }}</td>
          <td>{{ producto.nombre }}</td>
          <td>{{ producto.descripcion }}</td>
          <td>${{ producto.precio }}</td>
          <td>{{ producto.stock }}</td>
          <td>
            <button @click="editarProducto(producto)">Editar</button>
            <button @click="eliminarProducto(producto.id)">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.container {
  width: 80%;
  margin: auto;
  padding: 20px;
  font-family: Arial;
}

input, button {
  display: block;
  margin: 10px 0;
  padding: 8px;
}

table {
  width: 100%;
  margin-top: 20px;
}
</style>