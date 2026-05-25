<template>
  <div class="container mt-4">

    <h3>Users</h3>

    <div class="card p-3 shadow">

      <table class="table">

        <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
        </tr>
        </thead>

        <tbody>
        <tr v-for="u in users" :key="u.id">
          <td>{{ u.full_name }}</td>
          <td>{{ u.email }}</td>
        </tr>
        </tbody>

      </table>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "../services/api"

const users = ref([])

const loadUsers = async () => {
  const res = await api.get("/users/all")
  users.value = res.data
}

onMounted(loadUsers)
</script>