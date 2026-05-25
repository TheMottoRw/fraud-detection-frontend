<template>
  <div class="container mt-4">

    <h3 class="mb-4 text-danger">Fraud Review Panel</h3>

    <div class="card shadow">

      <div class="card-body">

        <table class="table table-hover">

          <thead>
          <tr>
            <th>User</th>
            <th>Amount</th>
            <th>Risk Score</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
          </thead>

          <tbody>

          <tr v-for="t in fraudQueue" :key="t.id">

            <td>{{ t.user_id }}</td>
            <td>{{ t.amount }}</td>
            <td>
                <span class="badge bg-danger">
                  {{ t.risk_score }}
                </span>
            </td>

            <td>
                <span class="badge bg-warning">
                  {{ t.status }}
                </span>
            </td>

            <td>

              <button
                  class="btn btn-success btn-sm me-2"
                  @click="review(t.id, 'approved')"
              >
                Approve
              </button>

              <button
                  class="btn btn-danger btn-sm"
                  @click="review(t.id, 'blocked')"
              >
                Block
              </button>

            </td>

          </tr>

          </tbody>

        </table>

      </div>

    </div>

  </div>
</template>
<script setup>
import {ref, onMounted} from "vue"
import api from "../services/api"

const fraudQueue = ref([])

const loadFraud = async () => {
  const res = await api.get("/fraud/queue")
  fraudQueue.value = res.data
}

const review = async (id, action) => {

  await api.post(`/fraud/review/${id}`, {
    action
  })

  loadFraud()
}

onMounted(loadFraud)
</script>