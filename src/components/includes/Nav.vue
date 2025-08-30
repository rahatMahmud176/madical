<template>
  <nav id="navmenu" class="navmenu">
    <ul>
      <li>
        <router-link v-on:click="myScrollTop()" to="/" class="active"
          >Home</router-link
        >
      </li>
      <li><a href="about.html">About</a></li>
      <li><a href="departments.html">Departments</a></li>
      <li><a href="services.html">Services</a></li>
      <li>
        <router-link to="/doctors" v-on:click="myScrollTop()" class="abc"
          >Doctors</router-link
        >
      </li>
      <li class="dropdown">
        <a href="#"
          ><span>More Pages</span>
          <i class="bi bi-chevron-down toggle-dropdown"></i
        ></a>
        <ul>
          <li><a href="department-details.html">Department Details</a></li>
          <li><a href="service-details.html">Service Details</a></li>
          <li><a href="appointment.html">Appointment</a></li>
          <li><a href="testimonials.html">Testimonials</a></li>
          <li><a href="faq.html">Frequently Asked Questions</a></li>
          <li><a href="gallery.html">Gallery</a></li>
          <li><a href="terms.html">Terms</a></li>
          <li><a href="privacy.html">Privacy</a></li>
          <li><a href="404.html">404</a></li>
        </ul>
      </li>
      <li class="dropdown">
        <a href="#"
          ><span>Dropdown</span>
          <i class="bi bi-chevron-down toggle-dropdown"></i
        ></a>
        <ul>
          <li><a href="#">Dropdown 1</a></li>
          <li class="dropdown">
            <a href="#"
              ><span>Deep Dropdown</span>
              <i class="bi bi-chevron-down toggle-dropdown"></i
            ></a>
            <ul>
              <li><a href="#">Deep Dropdown 1</a></li>
              <li><a href="#">Deep Dropdown 2</a></li>
              <li><a href="#">Deep Dropdown 3</a></li>
              <li><a href="#">Deep Dropdown 4</a></li>
              <li><a href="#">Deep Dropdown 5</a></li>
            </ul>
          </li>
          <li><a href="#">Dropdown 2</a></li>
          <li><a href="#">Dropdown 3</a></li>
          <li><a href="#">Dropdown 4</a></li>
        </ul>
      </li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <i class="mobile-nav-toggle d-xl-none bi bi-list"></i>
  </nav>
</template>

<script>
export default {
  methods: {
    myScrollTop() {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      const mobileNavToggleBtn = document.querySelector(
        ".mobile-nav-toggle, .abc"
      );
      if (mobileNavToggleBtn) {
        mobileNavToggleBtn.addEventListener("click", this.mobileNavToogle);
      }
    },

    mobileNavToogle() {
      document.querySelector("body").classList.toggle("mobile-nav-active");
      mobileNavToggleBtn.classList.toggle("bi-list");
      mobileNavToggleBtn.classList.toggle("bi-x");
    },
  },

  mounted() {},
};
</script>

<style></style>
