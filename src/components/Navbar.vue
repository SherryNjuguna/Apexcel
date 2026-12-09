<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute();

/**
 * Function to check if the current route matches the given path
 */
const isActive = (path) => computed(() => route.path.startsWith(path));

const navLinks = [
  { label: "HOME", to: "/", icon: "fas fa-home" },
  { label: "ABOUT US", to: "/about", icon: "fas fa-info-circle" },
  { label: "PROGRAMS", to: "/programs", icon: "fas fa-graduation-cap" },
  { label: "IMPACT", to: "/impact", icon: "fas fa-chart-line" },
  { label: "CONTACT US", to: "/contact", icon: "fas fa-envelope" }
];

</script>

<template>
    <nav class="navbar navbar-expand-lg sticky-top" style="background-color: rgb(12, 65, 107)">
      <!-- Logo -->
      <a class="navbar-brand ms-4" href="#">
        <img src="/Apexcellogo.png" alt="Logo" class="logo-image" style="width: 90px; height:50px;">
      </a>
  
      <!-- Blue toggler button -->
      <button class="navbar-toggler px-4 ms-5 border-0 custom-toggler" type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
  
      <!-- Nav links -->
      <div class="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
        <ul class="navbar-nav px-5 text-center text-lg-end w-100 justify-content-end">
          <li class="nav-item mx-lg-3 my-2 my-lg-0" v-for="(link, i) in navLinks" :key="i">
            <router-link
  :to="link.to"
  class="nav-link custom-link  gap-2"
  active-class="active-link"
  exact
>
  <i :class="link.icon"></i>
  {{ link.label }}
</router-link>
          </li>
        </ul>
      </div>
    </nav>
  </template>
  
  <style scoped>

.active-link {
  color: #f8f9fa;
}

.active-link::after {
  transform: scaleX(1);
}

/* Make toggler icon blue */
.custom-toggler .navbar-toggler-icon {
  background-image: url("data:image/svg+xml;charset=utf8,%3Csvg viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath stroke='white' stroke-width='2' stroke-linecap='round' stroke-miterlimit='10' d='M4 7h22M4 15h22M4 23h22'/%3E%3C/svg%3E");
}

/* Make nav links black & bold */
.custom-link {
  color: white;
  font-weight: bold;
  position: relative;
  transition: color 0.3s;
}

/* Hover effect with blue text and underline */
.custom-link:hover {
  color: #d8f4fa; /* Bootstrap blue */
}

.custom-link::after {
  content: '';
  display: block;
  height: 2px;
  background-color: #d8f4fa;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
  margin-top: 5px;
}

.custom-link:hover::after {
  transform: scaleX(1);
}
/* Fix spacing on mobile and desktop */
.nav-item {
  margin-left: 0.5rem;
  margin-right: 0.5rem;
}

/* Remove default padding on mobile collapse if needed */
@media (max-width: 991.98px) {
  .navbar-nav {
    padding-top: 1rem;
    padding-bottom: 1rem;
  }
}

  </style>
  