<template>
    <v-layout class="login-main" ma-0 pa-3 row justify-center align-center fill-height>
      <v-flex
        xs12 sm6 md4 lg3 xl2 pa-3
        class="wrapper-box d-flex flex-column align-stretch scroll-y">
  
        <h1 class="white--text text-center">New Password</h1>
     
        <span 
        class="text-center mt-2">Please, insert a new password.</span>
      
        <ValidationObserver
        tag="form"
        class="d-flex flex-column"
        ref="observer"
        @submit.prevent="onNewPassword"
        v-slot="{ invalid }">
        
        <ValidationProvider
          rules="required|min:20"
          v-slot="{ errors }"
          name="Password"
          vid="password"
        >
          <v-text-field
            v-model="password"
            label="Password (20+ characters)"
            autocomplete="new-password"
            dark
            :error="errors.length > 0"
            :error-messages="errors[0]"
            :append-icon="show_password ? 'mdi-eye' : 'mdi-eye-off'"
            :type="show_password ? 'text' : 'password'"
            @click:append="show_password = !show_password"
          />
        </ValidationProvider>

        <ValidationProvider
          rules="required|confirmed:password"
          v-slot="{ errors }"
          name="Confirm password"
        >
          <v-text-field
            v-model="confirmPassword"
            label="Confirm password"
            autocomplete="new-password"
            dark
            :error="errors.length > 0"
            :error-messages="errors[0]"
            :append-icon="show_confirm_password ? 'mdi-eye' : 'mdi-eye-off'"
            :type="show_confirm_password ? 'text' : 'password'"
            @click:append="show_confirm_password = !show_confirm_password"
          />
        </ValidationProvider>
        <v-btn
          type="submit" 
          class="submit-btn white--text mx-0 align-self-center"
          :loading="loading"
          :disabled="(submitted && invalid) || loading">Submit</v-btn>            
      </ValidationObserver>

        <router-link class="mt-4 text-center" :to="{ name: 'Login' }"
          >Back to Login</router-link
        >
        
      </v-flex>
    </v-layout>
  </template>


<script>
import { mapActions, mapState } from "vuex";
import { apiSuccess, apiError } from "@/util/ErrorMessage.js";

export default {
  name: "NewPassword",
  data() {
    return {
      loading: false,
      submitted: false,
      password: "",
      confirmPassword: "",
      show_password: false,
      show_confirm_password: false,
    };
  },
  methods: {
    ...mapActions("auth", ["new_password"]),
    async onNewPassword() {
      this.loading = true;

      try {
          this.submitted = true;

          if (await this.$refs.observer.validate()) {
            const token = this.$route.params.token;

            await this.new_password({
              token: token,
              password: this.password
            });

            apiSuccess("Password changed successfully.");
            this.$router.push({ name: 'Login'})
          }

      } catch (error) {
        apiError(error, 'changing your password.')
      }

      this.loading = false;
    },
  },
}
</script>

<style lang="scss" scoped>
.login-main {
  .submit-btn {
    width: 200px;
  }
}
</style>