<template>
  <header id="header" class="header d-flex align-items-center fixed-top">
    <div class="container position-relative d-flex align-items-center justify-content-between">

      <router-link v-on:click="myScrollTop()" to="/" class="logo d-flex align-items-center me-auto me-xl-0 ">
        <!-- Uncomment the line below if you also wish to use an image logo -->
        <!-- <img src="../public/assets/img/logo.webp" alt=""> -->
        <h1 class="sitename">Helth<span>Care</span></h1>
      </router-link>

     <Nav></Nav>

      <router-link v-on:click="myScrollTop()" class="btn-getstarted" to="/appointment">Appointment</router-link>

    </div>
  </header>
</template>

<script>

import Nav from './Nav.vue';

export default {
    components:{Nav},

    methods:{
    myScrollTop(){    
      window.scrollTo({
          top: 0,
          behavior: 'smooth'
        }); 
    }

  },

}
</script>

<style>

</style>