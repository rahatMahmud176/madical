<template>
  
  <Header></Header>

  <main class="main">

<router-view></router-view>

  </main>

  <Footer></Footer>
</template>

<script>

import Header from './components/includes/Header.vue';
import Footer from './components/includes/Footer.vue';

export default {
 
  components:{Header,Footer},

  methods:{
    myScrollTop(){    
      window.scrollTo({
          top: 0,
          behavior: 'smooth'
        }); 
    }

  },




mounted () {
   const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

    document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });




}


}
</script>

<style>

</style>