import { createRouter, createWebHistory } from "vue-router"

import MainLayout from "../layouts/MainLayout.vue"
import Login from "../views/Login.vue"
import Register from "../views/Register.vue"
import Dashboard from "../views/Dashboard.vue"
import UserTransactions from "../views/UserTransactions.vue"
import AdminFraudPanel from "../views/AdminFraudPanel.vue"
import Users from "../views/Users.vue";


const routes = [
    { path: "/", redirect: "/login" },
    { path: "/login", component: Login },
    { path: "/register", component: Register },

    {
        path: "/",
        component: MainLayout,
        meta: { requiresAuth: true },
        children: [

            { path: "dashboard", component: Dashboard },

            { path: "users", component: Users },

            { path: "transactions", component: UserTransactions },

            { path: "admin/fraud", component: AdminFraudPanel }

        ]
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// AUTH GUARD
router.beforeEach((to, from, next) => {

    const token = localStorage.getItem("token")

    if (to.meta.requiresAuth && !token) {
        next("/login")
    } else {
        next()
    }
})

export default router