<template>
  
      <div id="register-container" class="register-container d-flex justify-center text-center pa-3">
        <div class="register-card mx-auto">
          <h1 class="white--text text-center mb-4">Register</h1>

            <ValidationObserver
              tag="form"
              class="d-flex flex-column"
              ref="observer"
              @submit.prevent="onRegister"
              v-slot="{ invalid }">

              <div class="row">

                <div class="col-md-12">
                  <div class="form-outline">
                      <ValidationProvider rules="required" v-slot="{ errors }" name="Login">
                        <v-text-field
                          label="Username"
                          v-model="username"
                          class="ma-0"
                          dark
                          :error="errors.length > 0"
                          :error-messages="errors[0]"
                        />
                      </ValidationProvider>
                  </div>
                </div>

              </div>
              <div class="row">
                <div class="col-md-6">
                  <div class="form-outline">
                    <ValidationProvider
                      rules="required"
                      v-slot="{ errors }"
                      name="First name">
                      <v-text-field
                        label="First name"
                        v-model="first_name"
                        class="ma-0"
                        dark
                        :error="errors.length > 0"
                        :error-messages="errors[0]"/>
                    </ValidationProvider>
                  </div>
                </div>

                <div class="col-md-6">

                  <div class="form-outline">
                    <ValidationProvider
                      rules="required"
                      v-slot="{ errors }"
                      name="Last name">
                      <v-text-field
                        label="Last name"
                        v-model="last_name"
                        class="ma-0"
                        dark
                        :error="errors.length > 0"
                        :error-messages="errors[0]"/>
                    </ValidationProvider>

                  </div>

                </div>
              </div>

              <div class="row">
                <div class="col-md-6 d-flex align-items-center">
                  <div class="form-outline datepicker w-100">
                    <ValidationProvider
                      rules="required|email"
                      v-slot="{ errors }"
                      name="Email">
                      <v-text-field
                        label="Email (will be used for two-factor authentication)"
                        v-model="email"
                        class="ma-0"
                        dark
                        :error="errors.length > 0"
                        :error-messages="errors[0]"/>
                    </ValidationProvider>
                  </div>

                </div>
                <div class="col-md-6">
                 <vue-country-dropdown
                    ref="vcd"
                    @onSelect="onSelectCountry"
                    :preferredCountries="['US']"
                    :defaultCountry="'US'"
                    :immediateCallSelectEvent="true"
                    :enabledFlags="true"
                    :enabledCountryCode="false"
                    :showNameInput="true">
                  </vue-country-dropdown>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 pb-2">

                  <div class="form-outline">
                    <ValidationProvider
                      rules="required"
                      v-slot="{ errors }"
                      name="Institution">
                      <v-text-field
                        label="Institution"
                        v-model="institution"
                        class="ma-0"
                        dark
                        :error="errors.length > 0"
                        :error-messages="errors[0]"/>
                    </ValidationProvider>
                  </div>

                </div>
                <div class="col-md-6 pb-2">

                  <div class="form-outline">
                    <ValidationProvider
                      rules="required"
                      v-slot="{ errors }"
                      name="Profession">
                      <v-text-field
                        label="Profession"
                        v-model="profession"
                        class="ma-0"
                        dark
                        :error="errors.length > 0"
                        :error-messages="errors[0]"/>
                    </ValidationProvider>
                  </div>

                </div>
              </div>

              <div class="row">
                <div class="col-12">
                  <ValidationProvider rules="required" v-slot="{ errors }" name="Reason">
                  <v-text-field
                    label="Reason for use"
                    v-model="reason"
                    class="ma-0"
                    dark
                    :error="errors.length > 0"
                    :error-messages="errors[0]"/>
                </ValidationProvider>
                </div>
              </div>

              <div class="row">
                <div class="col-12">
                  <ValidationProvider v-slot="{ errors }" name="Website">
                  <v-text-field
                    label="Website"
                    v-model="website"
                    class="ma-0"
                    dark
                    :error="errors.length > 0"
                    :error-messages="errors[0]"/>
                </ValidationProvider>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 pb-2">

                  <div class="form-outline">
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
                        class="ma-0"
                        dark
                        :error="errors.length > 0"
                        :error-messages="errors[0]"
                        :type="show_password ? 'text' : 'password'">
                        <template v-slot:append>
                          <v-icon
                            class="show-pass-icon"
                            :tabindex="-1"
                            @click="show_password = !show_password"
                          >
                            {{ show_password ? 'mdi-eye' : 'mdi-eye-off' }}
                          </v-icon>
                        </template>
                       </v-text-field>
                    </ValidationProvider>
                  </div>

                </div>
                <div class="col-md-6 pb-2">

                  <div class="form-outline">
                    <ValidationProvider
                      rules="required|confirmed:password"
                      v-slot="{ errors }"
                      name="Confirm password">
                      <v-text-field
                        v-model="confirmPassword"
                        label="Confirm password"
                        autocomplete="new-password"
                        class="ma-0"
                        dark
                        :error="errors.length > 0"
                        :error-messages="errors[0]"
                        :type="show_confirm_password ? 'text' : 'password'">
                        <template v-slot:append>
                          <v-icon
                            class="show-pass-icon"
                            :tabindex="-1"
                            @click="show_confirm_password = !show_confirm_password"
                          >
                            {{ show_confirm_password ? 'mdi-eye' : 'mdi-eye-off' }}
                          </v-icon>
                        </template>
                       </v-text-field>
                    </ValidationProvider>
                  </div>

                </div>
              </div>

              <div class="row">
                <div class="col-12">
                  <v-checkbox
                    v-model="newsletter"
                    label="Sign up to receive our newsletter"
                  ></v-checkbox>
                </div>
                <div class="col-12 pb-0">
                  <ValidationProvider :rules="{ required: {allowFalse: false}}" v-slot="{ errors }" name="Terms and Conditions agreement selection">
                    <v-checkbox v-model="terms" class="mt-0 mb-0"
                                :error="errors.length > 0"
                                :error-messages="errors[0]">
                      <template v-slot:label>
                        <div>I confirm that I have read and agree to the
                          <v-tooltip bottom>
                            <template v-slot:activator="{ on, attrs }">
                              <a href="https://www.opencap.ai/terms-conditions"
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 v-bind="attrs"
                                 v-on="on"
                                 @click.stop>Terms and Conditions</a>
                            </template>
                            Opens in new window
                          </v-tooltip>
                          of OpenCap.
                        </div>
                      </template>
                    </v-checkbox>
                  </ValidationProvider>
                </div>
                <div class="col-12 pt-0 pb-0">
                  <ValidationProvider :rules="{ required: {allowFalse: false}}" v-slot="{ errors }" name="Privacy Policy agreement selection">
                    <v-checkbox v-model="privacy" class="mt-0 mb-0"
                                :error="errors.length > 0"
                                :error-messages="errors[0]">
                      <template v-slot:label>
                        <div>I confirm that I have read and agree to the
                          <v-tooltip bottom>
                            <template v-slot:activator="{ on, attrs }">
                              <a href="https://docs.google.com/document/d/1DBw9LVAuUwgz713037VQjsaD8sj2-AN_hzga_7kXtXI"
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 v-bind="attrs"
                                 v-on="on"
                                 @click.stop>Privacy Policy</a>
                            </template>
                            Opens in new window
                          </v-tooltip>
                          of OpenCap.
                        </div>
                      </template>
                    </v-checkbox>
                  </ValidationProvider>
                </div>
                <div class="col-12 pt-0">
                  <ValidationProvider :rules="{ required: {allowFalse: false}}" v-slot="{ errors }" name="Non-profit use agreement selection">
                    <v-checkbox v-model="nonprofit" class="mt-0 mb-0"
                                :error="errors.length > 0"
                                :error-messages="errors[0]">
                      <template v-slot:label>
                        <div>I confirm that I am using OpenCap for academic or non-profit organization non-commercial research or educational use only and that my use of OpenCap is in compliance with the relevant privacy, security, and human subjects research regulations in my location.</div>
                      </template>
                    </v-checkbox>
                  </ValidationProvider>
                </div>
              </div>

              <div class="pt-2">
                <v-btn
                  type="submit"
                  class="submit-btn white--text mx-0 align-self-center mb-6"
                  :loading="loading"
                  :disabled="(submitted && invalid) || loading"
                  >Register</v-btn
                >
              </div>
            </ValidationObserver>

            <router-link class="text-center mt-6" :to="{ name: 'Login' }"
              >Back to Login</router-link
            >
        </div>
      </div>

</template>

<script>
import { mapActions, mapState } from "vuex";
import { apiSuccess, apiError } from "@/util/ErrorMessage.js";
import VueCountryDropdown from 'vue-country-dropdown'

export default {
  name: "Register",
  components: {
    VueCountryDropdown
  },
  data() {
    return {
      loading: false,
      submitted: false,
      username: "",
      first_name: "",
      last_name: "",
      country: "",
      email: "",
      institution: "",
      profession: "",
      reason: "",
      website: "",
      password: "",
      confirmPassword: "",
      newsletter: true,
      terms: false,
      privacy: false,
      nonprofit: false,
      show_password: false,
      show_confirm_password: false,
    };
  },
  computed: {
    ...mapState({
      sessions: (state) => state.data.sessions,
    }),
  },
  methods: {
    ...mapActions("auth", ["register"]),
    async onRegister() {
      this.loading = true;

      try {
        this.submitted = true;

        if (await this.$refs.observer.validate()) {
          await this.register({
            username: this.username,
            email: this.email,
            password: this.password,
            institution: this.institution,
            reason: this.reason,
            website: this.website,
            first_name: this.first_name,
            last_name: this.last_name,
            newsletter: this.newsletter,
            country: this.country,
            profession: this.profession
          });

          apiSuccess("New user successfully created");

          this.$router.push({ name: "Login" });
        }
      } catch (error) {
        apiError(error, "registering new user");
      }

      this.loading = false;
    },
    onSelectCountry({name, iso2, dialCode}) {
        this.country = name;
    },
  },
};
</script>

<style lang="scss" scoped>
.register-container {
  overflow-y: auto;
  max-height: calc(100vh - 64px);
  width: 100%;
}

.register-card {
  width: 100%;
  max-width: 720px;
}

.submit-btn {
  width: 200px;
}

::v-deep .vue-country-select {
  width: 100%;
  border-color: hsla(0, 0%, 100%, 0.7) !important;

  &:hover,
  &:focus,
  &:active {
    border-color: white !important;
  }

  .country-name,
  .country-name:hover {
    color: hsla(0, 0%, 100%, 0.7) !important;
  }

  div.dropdown.open,
  .dropdown:hover {
    background-color: black !important;
  }

  li.dropdown-item {
    background-color: black !important;

    &:hover {
      background-color: rgb(46, 46, 46) !important;
    }

    > strong {
      font-weight: normal !important;
      color: hsla(0, 0%, 100%, 0.7);
    }

    > span {
      display: none;
    }
  }
}

.show-pass-icon {
  width: auto;
  cursor: pointer;
}
</style>
