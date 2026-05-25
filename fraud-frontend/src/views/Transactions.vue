<template>
  <div class="container mt-4">

    <div class="d-flex justify-content-between mb-3">

      <h3>Transactions</h3>

      <button class="btn btn-primary" @click="openModal">
        New Transaction
      </button>

    </div>

    <div class="card p-3 shadow">

      <table class="table table-striped">

        <thead>
        <tr>
          <th>Amount</th>
          <th>Receiver</th>
          <th>Status</th>
          <th>Risk</th>
        </tr>
        </thead>

        <tbody>
        <tr v-for="t in transactions" :key="t.id">

          <td>{{ t.amount }}</td>
          <td>{{ t.receiver_name }}</td>

          <td>
              <span class="badge"
                    :class="statusClass(t.status)">
                {{ t.status }}
              </span>
          </td>

          <td>{{ t.risk_score }}</td>

        </tr>
        </tbody>

      </table>

    </div>

    <TransactionModal
        v-if="showModal"
        @close="showModal = false"
        @refresh="loadTransactions"
    />

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "../services/api"
import TransactionModal from "../components/TransactionModal.vue"

const transactions = ref([])
const showModal = ref(false)

const loadTransactions = async () => {
  const res = await api.get("/transactions")
  transactions.value = res.data
}

const openModal = () => {
  showModal.value = true
}

const statusClass = (status) => ({
  "bg-success": status === "approved",
  "bg-danger": status === "blocked",
  "bg-warning": status === "pending"
})

onMounted(loadTransactions)
</script>