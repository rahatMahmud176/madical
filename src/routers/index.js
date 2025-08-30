import {createWebHistory, createRouter} from 'vue-router'

const Home = ()=> import('../views/Home.vue')
const Doctors = ()=> import('../views/Doctors.vue')
const Appointment = ()=> import('../views/Appointment.vue')
const ServiceDetails = ()=> import('../views/ServiceDetails.vue')


const route = [
    {path:'/', component:Home},
    {path:'/doctors', component: Doctors},
    {path:'/appointment', component: Appointment},
    {path: '/service-details', component: ServiceDetails}
]


const router =  createRouter({
    routes:route,
    history: createWebHistory()
})

export default router;