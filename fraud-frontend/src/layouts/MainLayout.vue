<template>
  <div>

    <!-- TOP NAVBAR -->
    <nav class="navbar navbar-dark bg-dark px-3">

      <a class="navbar-brand" href="#">
        Fraud System
      </a>

      <div class="text-white">
        {{ auth.user?.full_name }}
      </div>

    </nav>

    <div class="d-flex">

      <!-- SIDEBAR -->
      <div class="bg-light border-end vh-100 p-3" style="width: 220px;">

        <h6 class="text-muted">MENU</h6>

        <ul class="nav flex-column">

          <li class="nav-item">
            <router-link class="nav-link" to="/dashboard">
              Dashboard
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link" to="/users">
              Users
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link" to="/transactions">
              Transactions
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link text-danger" to="/admin/fraud">
              Fraud Review
            </router-link>
          </li>

        </ul>

        <hr>

        <button class="btn btn-sm btn-outline-danger w-100" @click="logout">
          Logout
        </button>

      </div>

      <!-- PAGE CONTENT -->
      <div class="p-4 w-100">

        <router-view />

      </div>

    </div>

  </div>
</template>

<script setup>
import { useAuthStore } from "../store/auth"
import { useRouter } from "vue-router"

const auth = useAuthStore()
const router = useRouter()

const logout = () => {
  auth.logout()
  router.push("/login")
}
</script>