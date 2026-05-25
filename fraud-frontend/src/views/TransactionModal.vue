<template>
  <div class="modal show d-block" style="background: rgba(0,0,0,0.5);">

    <div class="modal-dialog">

      <div class="modal-content">

        <div class="modal-header">
          <h5>New Transaction</h5>
          <button class="btn-close" @click="$emit('close')"></button>
        </div>

        <div class="modal-body">

          <div class="mb-2">
            <label>Amount</label>
            <input v-model="form.amount" class="form-control">
          </div>

          <div class="mb-2">
            <label>Receiver</label>

            <select v-model="form.receiver_id" class="form-select">

              <option v-for="u in users" :key="u.id" :value="u.id">
                {{ u.full_name }} ({{ u.email }})
              </option>

            </select>

          </div>

          <div class="mb-2">
            <label>Type</label>
            <input v-model="form.transaction_type" class="form-control">
          </div>

        </div>

        <div class="modal-footer">

          <button class="btn btn-secondary" @click="$emit('close')">
            Cancel
          </button>

          <button class="btn btn-primary" @click="createTransaction">
            Send
          </button>

        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "../services/api"

const emit = defineEmits(["close", "refresh"])

const users = ref([])

const form = ref({
  amount: "",
  receiver_id: "",
  transaction_type: "transfer"
})

const loadUsers = async () => {
  const res = await api.get("/users/all")
  users.value = res.data
}

const createTransaction = async () => {

  await api.post("/transactions/create", {
    amount: form.value.amount,
    receiver_account: form.value.receiver_id,
    transaction_type: form.value.transaction_type
  })

  emit("refresh")
  emit("close")
}

onMounted(loadUsers)
</script>