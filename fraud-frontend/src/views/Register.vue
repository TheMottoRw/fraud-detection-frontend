<template>
  <div class="container d-flex justify-content-center align-items-center vh-100">

    <div class="card shadow p-4" style="width: 400px;">

      <h3 class="text-center mb-4">Create Account</h3>

      <div class="mb-3">
        <label>Full Name</label>
        <input v-model="full_name" class="form-control" placeholder="Full name">
      </div>

      <div class="mb-3">
        <label>Email</label>
        <input v-model="email" class="form-control" placeholder="Email">
      </div>

      <div class="mb-3">
        <label>Password</label>
        <input v-model="password" type="password" class="form-control" placeholder="Password">
      </div>

      <button @click="registerUser" class="btn btn-success w-100">
        Register
      </button>

      <p class="text-center mt-3">
        Already have account?
        <router-link to="/login">Login</router-link>
      </p>

    </div>

  </div>
</template><script setup>
import { ref } from "vue"
import { useAuthStore } from "../store/auth"
import { useRouter } from "vue-router"

const full_name = ref("")
const email = ref("")
const password = ref("")

const auth = useAuthStore()
const router = useRouter()

const registerUser = async () => {
  try {
    await auth.register({
      full_name: full_name.value,
      email: email.value,
      password: password.value
    })

    router.push("/login")

  } catch (err) {
    alert("Registration failed")
  }
}
</script>