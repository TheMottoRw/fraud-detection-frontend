<template>
  <div class="container d-flex justify-content-center align-items-center vh-100">

    <div class="card shadow p-4" style="width: 400px;">

      <h3 class="text-center mb-4">Fraud System Login</h3>

      <div class="mb-3">
        <label>Email</label>
        <input v-model="email" type="email" class="form-control" placeholder="Enter email">
      </div>

      <div class="mb-3">
        <label>Password</label>
        <input v-model="password" type="password" class="form-control" placeholder="Enter password">
      </div>

      <button @click="loginUser" class="btn btn-primary w-100">
        Login
      </button>

      <p class="text-center mt-3">
        No account?
        <router-link to="/register">Register</router-link>
      </p>

    </div>

  </div>
</template>
<script setup>
import { ref } from "vue"
import { useAuthStore } from "../store/auth"
import { useRouter } from "vue-router"

const email = ref("")
const password = ref("")

const auth = useAuthStore()
const router = useRouter()

const loginUser = async () => {
  try {
    await auth.login(email.value, password.value)
    router.push("/dashboard")
  } catch (err) {
    alert("Login failed")
  }
}
</script>