<template>
  <div class="profile-dropdown mr-4" @keydown.esc="closeDropdown">
    <button
      type="button"
      class="profile-trigger"
      :aria-expanded="String(isDropdownOpen)"
      aria-haspopup="menu"
      aria-label="Account menu"
      @click="toggleDropdown">
      <img :src="profile_picture_url" alt="Profile" class="profile-image" />
    </button>
    <transition name="fade">
      <div v-if="isDropdownOpen" class="dropdown-content" role="menu">
        <ul>
          <router-link
            class="dropdown-element"
            tag="li"
            role="menuitem"
            :to="{ name: 'SelectSession' }"
            @click.native="closeDropdown">
            Signed in as: {{ username }}
          </router-link>
        </ul>
        <hr>
        <ul>
          <router-link
            class="dropdown-element"
            tag="li"
            role="menuitem"
            :to="{ name: 'ProfilePage', params: { username: username } }"
            @click.native="closeDropdown">
              <i class="mdi mdi-account inline-icon" aria-hidden="true"></i>
              Your Profile
          </router-link>
          <router-link
            class="dropdown-element"
            tag="li"
            role="menuitem"
            :to="{ name: 'SelectSession' }"
            @click.native="closeDropdown">
              <i class="mdi mdi-magnify inline-icon" aria-hidden="true"></i>
              Your Sessions
          </router-link>
        </ul>
        <hr>
        <ul>
          <li role="menuitem">
            <a target="_blank" rel="noopener noreferrer" href="https://simtk.org/plugins/phpBB/indexPhpbb.php?group_id=2385&pluginname=phpBB">
              <i class="mdi mdi-forum inline-icon" aria-hidden="true"></i>
              Forum
            </a>
          </li>
          <li role="menuitem">
            <a target="_blank" rel="noopener noreferrer" href="https://github.com/stanfordnmbl/opencap-core">
              <i class="mdi mdi-source-repository inline-icon" aria-hidden="true"></i>
              Find on GitHub
            </a>
          </li>
          <li role="menuitem">
            <a target="_blank" rel="noopener noreferrer" href="https://github.com/stanfordnmbl/opencap-processing">
              <i class="mdi mdi-file-chart inline-icon" aria-hidden="true"></i>
              Data Analysis and Processing
            </a>
          </li>
          <li role="menuitem">
            <a target="_blank" rel="noopener noreferrer" href="https://www.opencap.ai/best-practices">
              <i class="mdi mdi-help inline-icon" aria-hidden="true"></i>
              Best Practices
            </a>
          </li>
          <li role="menuitem">
            <a target="_blank" rel="noopener noreferrer" href="https://mobilize.stanford.edu/wp-content/uploads/2022/12/OpenCap-QA-Final.pdf">
              <i class="mdi mdi-frequently-asked-questions inline-icon" aria-hidden="true"></i>
              FAQ
            </a>
          </li>
          <li role="menuitem">
            <a target="_blank" rel="noopener noreferrer" href="https://www.opencap.ai/terms-conditions">
              <i class="mdi mdi-file-document-edit inline-icon" aria-hidden="true"></i>
              Terms and Conditions
            </a>
          </li>
          <li role="menuitem">
            <a target="_blank" rel="noopener noreferrer" href="https://docs.google.com/document/d/1DBw9LVAuUwgz713037VQjsaD8sj2-AN_hzga_7kXtXI/edit">
              <i class="mdi mdi-eye inline-icon" aria-hidden="true"></i>
              Data Privacy and Security
            </a>
          </li>
          <li role="menuitem">
            <a target="_blank" rel="noopener noreferrer" href="https://github.com/stanfordnmbl/opencap-core/issues">
              <i class="mdi mdi-bug inline-icon" aria-hidden="true"></i>
              Bug Report
            </a>
          </li>
        </ul>
        <hr>
        <ul>
          <li role="menuitem" tabindex="0" @click="logoutAction" @keydown.enter="logoutAction">
            <i class="mdi mdi-logout inline-icon" aria-hidden="true"></i>
            Logout
          </li>
        </ul>
      </div>
    </transition>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'

export default {
  computed: {
    ...mapState({
      username: state => state.auth.username,
      profile_picture_url: state => state.auth.profile_picture_url
    }),
  },
  data() {
    return {
      isDropdownOpen: false,
      profileImage: '/images/Default_pfp.svg',
    };
  },
  methods: {
    ...mapActions('auth', ['logout']),
    toggleDropdown() {
      this.isDropdownOpen = !this.isDropdownOpen;

      if (this.isDropdownOpen) {
        document.body.addEventListener('click', this.closeDropdownOnClickOutside);
      } else {
        document.body.removeEventListener('click', this.closeDropdownOnClickOutside);
      }
    },
    closeDropdown() {
      this.isDropdownOpen = false;
      document.body.removeEventListener('click', this.closeDropdownOnClickOutside);
    },
    closeDropdownOnClickOutside(event) {
      if (!this.$el.contains(event.target)) {
        this.closeDropdown();
      }
    },
    logoutAction() {
      this.closeDropdown();
      this.logout();
    }
  },
  beforeDestroy() {
    document.body.removeEventListener('click', this.closeDropdownOnClickOutside);
  }
};
</script>

<style scoped>
.profile-dropdown {
  position: relative;
}

.profile-trigger {
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  border-radius: 50%;
}

.profile-trigger:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 2px;
}

.profile-image {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.dropdown-content {
  position: absolute;
  top: 50px;
  right: 0;
  background-color: #111111;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  border-radius: 8px;
  padding: 8px;
  z-index: 100;
  width: auto;
  min-width: 22em;
}

ul {
  list-style-type: none;
  padding: 0 !important;
  margin: 0;
}

li {
  padding: 8px;
  cursor: pointer;
  user-select: none;
  vertical-align: middle;
  border-radius: 4px;
}

li a {
  display: block;
  width: 100%;
  color: inherit;
  text-decoration: none;
}

li:hover {
  background-color: #333333;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter, .fade-leave-to {
  opacity: 0;
}

.profile-image:hover {
  border: 2px solid #666666;
}

.inline-icon {
   vertical-align: bottom;
   margin-right: 0.5em;
}
</style>
