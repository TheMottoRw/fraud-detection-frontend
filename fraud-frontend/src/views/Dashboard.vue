<template>
  <div class="container mt-4">

    <!-- HEADER -->
    <div class="d-flex justify-content-between align-items-center mb-4">

      <h3>Fraud Detection Dashboard</h3>

      <button class="btn btn-danger" @click="logout">
        Logout
      </button>

    </div>

    <!-- USER INFO -->
    <div class="card shadow p-3 mb-4">
      <h5>Welcome</h5>
      <p class="mb-0">
        {{ auth.user?.full_name }}
      </p>
    </div>

    <!-- TRANSACTION FORM -->
    <div class="card shadow p-4">

      <h5 class="mb-3">Test Transaction</h5>

      <div class="row">

        <div class="col-md-6 mb-3">
          <label>Amount</label>
          <input v-model="amount" class="form-control" placeholder="Amount">
        </div>

        <div class="col-md-6 mb-3">
          <label>Receiver</label>
          <input v-model="receiver" class="form-control" placeholder="Receiver name">
        </div>

      </div>

      <button @click="predict" class="btn btn-primary">
        Predict Fraud
      </button>

      <!-- RESULT -->
      <div v-if="result" class="mt-4">

        <div
            class="alert"
            :class="result.fraud ? 'alert-danger' : 'alert-success'"
        >

          <strong>
            Fraud:
          </strong>
          {{ result.fraud }}

          <br>

          <strong>
            Risk Score:
          </strong>
          {{ result.risk_score }}

        </div>

      </div>

    </div>

  </div>
</template><script setup>
import { ref } from "vue"
import { useAuthStore } from "../store/auth"
import { useRouter } from "vue-router"
import api from "../services/api"

const auth = useAuthStore()
const router = useRouter()

const amount = ref("")
const result = ref(null)

const predict = async () => {
  const payload = {
    Time: 10000,
    Amount: parseFloat(amount.value),
    V1: -1.35, V2: -0.07, V3: 2.53, V4: 1.37, V5: -0.33,
    V6: 0.46, V7: 0.23, V8: 0.09, V9: 0.36, V10: 0.09,
    V11: -0.55, V12: -0.61, V13: -0.99, V14: -0.31, V15: 1.46,
    V16: -0.47, V17: 0.20, V18: 0.02, V19: 0.40, V20: 0.25,
    V21: -0.01, V22: 0.27, V23: -0.11, V24: 0.06, V25: 0.12,
    V26: -0.18, V27: 0.13, V28: -0.02
  }

  const response = await api.post("/predict", payload)
  result.value = response.data
}

const logout = () => {
  auth.logout()
  router.push("/login")
}
</script>