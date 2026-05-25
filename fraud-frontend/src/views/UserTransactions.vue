<template>
  <div class="container mt-4">

    <h3 class="mb-4">My Transactions</h3>

    <div class="card shadow">

      <div class="card-body">

        <table class="table table-striped">

          <thead>
          <tr>
            <th>Amount</th>
            <th>Receiver</th>
            <th>Status</th>
            <th>Risk Score</th>
            <th>Date</th>
          </tr>
          </thead>

          <tbody>

          <tr v-for="t in transactions" :key="t.id">

            <td>{{ t.amount }}</td>

            <td>{{ t.receiver_name }}</td>

            <td>
                <span
                    class="badge"
                    :class="statusClass(t.status)"
                >
                  {{ t.status }}
                </span>
            </td>

            <td>
              {{ t.risk_score }}
            </td>

            <td>
              {{ new Date(t.created_at).toLocaleString() }}
            </td>

          </tr>

          </tbody>

        </table>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "../services/api"

const transactions = ref([])

const loadTransactions = async () => {
  const res = await api.get("/transactions")
  transactions.value = res.data
}

const statusClass = (status) => {
  return {
    "bg-success": status === "approved",
    "bg-danger": status === "blocked",
    "bg-warning": status === "pending"
  }
}

onMounted(loadTransactions)
</script>