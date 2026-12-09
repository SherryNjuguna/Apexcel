import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

import Contact from '../views/Contact.vue'
import About from '../views/About.vue'
import Programs from '../views/Programs.vue'
import Tech from '../views/Tech.vue'
import Entrepreneurship from '../views/Entrepreneurship.vue'


const routes = [
  { path: '/', 
    component: Home, },

  {
    path: '/contact',
    component:Contact,
    }, 
    {
        path: '/about',
        component:About,
        }, 
        {
            path: '/programs',
            component:Programs,
            }, 
            {
              path: '/tech',
              component:Tech,
              }, 
              {
                path: '/entrepreneurship',
                component:Entrepreneurship,
                }, 
                { 
                  path: "/impact/:slug", 
                  component: () => import("../views/EventRecap.vue") 
                },
                { 
                  path: "/impact", 
                  component: () => import("../views/Impact.vue") 
                },

]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
