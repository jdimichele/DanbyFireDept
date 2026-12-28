<template>
<<<<<<< HEAD
  <div class="py-10">
    <div class="flex justify-center items-center">
      <router-link to="/">
        <img
          class="h-40"
=======
  <div>
    <div class="flex md:flex justify-center md:justify-center items-center md:items-center">
      <router-link to="/">
        <img
          class="sm:h-40 m-3"
>>>>>>> 277b28f75b44926e78e683e44012a80e8f3af2fa
          :src="'../assets/danbybadge.png'"
          alt="Image of the Danby Volunteer Fire Company badge."
        />
      </router-link>
    </div>
    <div class="overflow-hidden flex h-1/2 justify-center self-center m-auto w-11/12">
      <form class="flex relative px-10 py-0 flex-col items-center justify-center flex-1">
        <div class="w-11/12 max-w-2xl">
          <div class="relative flex justify-center items-center m-3">
            <input
              class="w-full rounded-md border-none"
              type="text"
              placeholder="Email"
              v-model="email"
            />
            <Email class="w-3 absolute left-1" />
          </div>
          <div class="relative flex justify-center items-center m-3">
            <input
              class="w-full rounded-md border-none py-4 pr-4 pl-8"
              type="password"
              placeholder="Password"
              v-model="password"
            />
            <Password class="w-3 absolute left-1" />
          </div>
          <p class=" text-red-600" v-show="error">{{ errorMsg }}</p>
        </div>
        <div class="flex items-center justify-center pb-3">
          <button
            @click.prevent="login"
            type="submit"
            value="Submit"
            class="btn btn-ghost font-sans text-black bg-slate-500 hover:bg-danby-yellow"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
<<<<<<< HEAD
import Email from '../assets/icons/envelope-regular.vue'
import Password from '../assets/icons/lock-alt-solid.vue'
import { signInWithEmailAndPassword } from 'firebase/auth'
=======
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import Email from '../assets/icons/envelope-regular.vue'
import Password from '../assets/icons/lock-alt-solid.vue'
>>>>>>> 277b28f75b44926e78e683e44012a80e8f3af2fa

export default {
  components: {
    Email,
    Password
  },
  data() {
    return {
      email: '',
      password: '',
      error: null,
      errorMsg: ''
    }
  },
  methods: {
<<<<<<< HEAD
    login() {
      signInWithEmailAndPassword(this.email, this.password)
=======
    async login() {
      const auth = getAuth();
      await signInWithEmailAndPassword(auth, this.email, this.password)
>>>>>>> 277b28f75b44926e78e683e44012a80e8f3af2fa
        .then(() => {
          this.$router.push({ name: 'AdminDash' })
          this.error = false
          this.errorMsg = ''
        })
        .catch((err) => {
          this.error = true
          this.errorMsg = err.message
        })
    }
  }
}
</script>
