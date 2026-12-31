import { createRouter, createWebHistory } from 'vue-router'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { db, auth } from '../firebase.js'

import HomePage from '../pages/HomePage.vue'
import AboutPage from '../pages/AboutPage.vue'
import SafetyInfoPage from '../pages/SafetyInfoPage.vue'
import VolunteerPage from '../pages/VolunteerPage.vue'
import LinksPage from '../pages/LinksPage.vue'
import ContactPage from '../pages/ContactPage.vue'
import CalendarPage from '../pages/CalendarPage.vue'
import AdminPage from '../pages/AdminPage.vue'


/* Breaking out subpages into lazy loaded routes. */
const VolunteerRoles = () => import('../components/subpages/VolunteerRoles.vue')
const VolunteerApplication = () => import('../components/subpages/VolunteerApplication.vue')
const HouseSignForm = () => import('../components/subpages/HouseSignForm.vue')
const HouseSignInfo = () => import('../components/subpages/HouseSignInfo.vue')
const NYBurnBanInfo = () => import('../components/subpages/NYBurnBanInfo.vue')
const AdminDashboard = () => import('../components/subpages/admin/AdminDashboard.vue')
const BlogList = () => import('../components/subpages/BlogList.vue')
const NotFound = () => import('../components/interactive/NotFound.vue')

const routes = [
  {
    path: '/home',
    redirect: '/'
  },
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: {
      title: 'Home',
      requiresAuth: false
    }
  },
  {
    path: '/about',
    name: 'about',
    component: AboutPage,
    meta: {
      title: 'About Us',
      requiresAuth: false
    }
  },
  {
    path: '/blog',
    name: 'blog',
    component: BlogList,
    meta: {
      title: 'Blog',
      requiresAuth: false
    }
  },
  {
    path: '/safety',
    name: 'safety',
    component: SafetyInfoPage,
    meta: {
      title: 'Safety Info',
      requiresAuth: false
    }
  },
  {
    path: '/safety/house-sign-form',
    name: 'house-sign',
    component: HouseSignForm,
    meta: {
      title: 'House Sign',
      requiresAuth: false
    }
  },
  {
    path: '/safety/house-info',
    name: 'house-info',
    component: HouseSignInfo,
    meta: {
      title: 'House Sign Info',
      requiresAuth: false
    }
  },
  {
    path: '/safety/new-york-annual-burn-ban',
    name: 'new-york-annual-burn-ban',
    component: NYBurnBanInfo,
    meta: {
      title: 'New York Annual Burn Ban',
      requiresAuth: false
    }
  },
  {
    path: '/volunteer',
    name: 'volunteer',
    component: VolunteerPage,
    meta: {
      title: 'Volunteer',
      requiresAuth: false
    }
  },
  {
    path: '/volunteer/roles',
    name: 'roles',
    component: VolunteerRoles,
    meta: {
      title: 'Roles',
      requiresAuth: false
    }
  },
  {
    path: '/volunteer/join',
    name: 'join',
    component: VolunteerApplication,
    meta: {
      title: 'Apply',
      requiresAuth: false
    }
  },
  {
    path: '/join',
    redirect: '/volunteer/join'
  },
  {
    path: '/links',
    name: 'links',
    component: LinksPage,
    meta: {
      title: 'Links',
      requiresAuth: false
    }
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactPage,
    meta: {
      title: 'Contact Us',
      requiresAuth: false
    }
  },
  {
    path: '/calendar',
    name: 'calendar',
    component: CalendarPage,
    meta: {
      title: 'Calendar',
      requiresAuth: false
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFound,
    meta: {
      requiresAuth: false
    }
  },
  {
    path: '/dvfcadmin',
    name: 'admin',
    component: AdminPage,
    meta: {
      title: 'Admin',
      requiresAuth: false
    }
  },
  {
    path: '/dashboard',
    name: 'AdminDash',
    component: AdminDashboard,
    meta: {
      title: 'Dashboard',
      requiresAuth: true
    }
  }
]

let authReadyPromise

function waitForAuthUser() {
  if (!authReadyPromise) {
    authReadyPromise = new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        unsubscribe()
        resolve(user)
      })
    })
  }
  return authReadyPromise
}

async function isAdminUser(user) {
  if (!user) {
    return false
  }
  const adminSnap = await getDoc(doc(db, 'admins', user.uid))
  return adminSnap.exists()
}

const router = createRouter({
  history: createWebHistory(),
  base: '/',
  routes
})

router.beforeEach(async (to) => {
  document.title = `${to.meta.title} | DVFC`

  if (to.meta?.requiresAuth) {
    const user = await waitForAuthUser()
    if (!user) {
      return { name: 'admin', query: { redirect: to.fullPath } }
    }

    const admin = await isAdminUser(user)
    if (!admin) {
      return { name: 'home' }
    }
  }
})

export default router
