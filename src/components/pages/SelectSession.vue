<template>
  <div class="select-session d-flex flex-column">
    <div class="pa-2 d-flex">
      <v-btn
        @click="$router.push({ name: 'ConnectDevices' })">
        New session
      </v-btn>

      <v-menu offset-y>
        <template v-slot:activator="{ on, attrs }">
          <v-btn dark v-bind="attrs" v-on="on" class="ml-2">
            <span class="mr-2">Dashboards</span>
            <v-icon>mdi-menu</v-icon>
          </v-btn>
        </template>
        <v-list>
            <v-list-item link
                @click="$router.push({ name: 'Dashboard', params: { id: '' } })">
                Kinematics
            </v-list-item>
            <v-list-item
                v-for="dashboard in analysis_dashboards"
                :key="dashboard.id"
                @click="$router.push({ name: 'AnalysisDashboard', params: { id: dashboard.id } })">
              {{ dashboard.title }}</v-list-item>
        </v-list>
      </v-menu>

      <v-btn
        class="ml-2"
        @click="$router.push({ name: 'Subjects' })">
        Subjects
      </v-btn>

      <v-btn
        class="ml-2"
        @click="$router.push({ name: 'RecycleBin' })">
        Recycle Bin
      </v-btn>

      <v-checkbox v-model="show_trashed" class="ml-2 mt-0" label="Show removed sessions"></v-checkbox>
    </div>

    <v-data-table        
      :headers="headers"
      :items="valid_sessions"
      :options.sync="options"
      :item-class="itemClasses"
      :loading="loading"
      :server-items-length="session_total"
      :footer-props="{
        showFirstLastPage: false,
        disableItemsPerPage: true,
        itemsPerPageOptions: [40]
      }"
      fixed-header
      single-select
      class="sessions-table mx-2 mb-4 flex-grow-1"
      @item-selected="onSelect"
      @click:row="onRowClick">
      <template v-slot:item.created_at="{ item }">
        <span>{{ item.created_at|date }}</span>
      </template>
      <template v-slot:item.id="{ item }">
        <div class="float-right">
          <v-menu offset-y>
            <template v-slot:activator="{ on, attrs }">
              <v-btn
                icon
                dark
                aria-label="Session actions"
                v-bind="attrs"
                v-on="on"
                @click.stop
              >
                <v-icon>mdi-menu</v-icon>
              </v-btn>
            </template>
            <v-list>
              <v-list-item link
                @click="$router.push({ name: 'Session', params: { id: item.id }})">
                <v-list-item-title>Load</v-list-item-title>
              </v-list-item>
              <v-list-item link
                @click="$router.push({ name: 'Dashboard', params: { id: item.id } })">
                <v-list-item-title>Dashboard kinematics</v-list-item-title>
              </v-list-item>
              <v-list-item link @click="openRenameDialog(item)">
                <v-list-item-title>Rename</v-list-item-title>
              </v-list-item>
              <v-list-item link v-show="!item.trashed" @click="openRemoveDialog(item)">
                <v-list-item-title>Trash</v-list-item-title>
              </v-list-item>
              <v-list-item link v-show="item.trashed" @click="openRestoreDialog(item)">
                <v-list-item-title>Restore</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </div>
        <div class="mt-2">{{ item.id }}</div>
      </template>
    </v-data-table>

    <v-dialog v-model="rename_dialog" max-width="500">
      <v-card v-if="activeSession">
        <v-card-text class="pt-4">
          <v-row class="m-0">
            <v-col cols="2">
              <v-icon x-large color="orange">mdi-rename-box</v-icon>
            </v-col>
            <v-col cols="10">
              <p class="mb-1">
                Insert a new name for session {{ activeSession.sessionName || activeSession.id }}:
              </p>
              <small class="mt-0">
                Only alphanumeric characters, hyphens, and underscores are allowed.
              </small>
              <ValidationObserver tag="form" class="d-flex flex-column" ref="observer" @submit.prevent="confirmRename" v-slot="{ invalid }">
                <ValidationProvider rules="required|alpha_dash_custom" v-slot="{ errors }" name="Session name">
                  <v-text-field
                    v-model="sessionNewName"
                    label="Session new name"
                    class="flex-grow-0"
                    dark
                    :error="errors.length > 0"
                    :error-messages="errors[0]"
                  />
                </ValidationProvider>
                <div class="d-flex justify-end mt-2">
                  <v-btn text color="blue darken-1" class="mr-2" @click="rename_dialog = false">Cancel</v-btn>
                  <v-btn type="submit" :disabled="invalid">Rename Session</v-btn>
                </div>
              </ValidationObserver>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>

    <v-dialog v-model="remove_dialog" max-width="500">
      <v-card v-if="activeSession">
        <v-card-text class="pt-4">
          <v-row class="m-0">
            <v-col cols="2">
              <v-icon x-large color="red">mdi-close-circle</v-icon>
            </v-col>
            <v-col cols="10">
              <p>
                Do you want to trash session <code>{{ activeSession.id }}</code>?
                You will be able to restore it for 30 days. After that,
                this session will be permanently removed.
              </p>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="remove_dialog = false">No</v-btn>
          <v-btn color="red darken-1" text @click="remove_dialog = false; trashSession(activeSession.id)">Yes</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="restore_dialog" max-width="500">
      <v-card v-if="activeSession">
        <v-card-text class="pt-4">
          <v-row class="m-0">
            <v-col cols="2">
              <v-icon x-large color="green">mdi-undo-variant</v-icon>
            </v-col>
            <v-col cols="10">
              <p>
                Do you want to restore session <code>{{ activeSession.id }}</code>?
              </p>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="restore_dialog = false">No</v-btn>
          <v-btn color="green darken-1" text @click="restore_dialog = false; restoreSession(activeSession.id)">Yes</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'
import { apiInfo, apiError } from '@/util/ErrorMessage.js'
import { formatDate } from '@/util/DateFormat.js'
import axios from 'axios'
import router from '@/router'
import Vue from 'vue'

export default {
  name: 'SelectSession',
  created: function () {
      this.loadAnalysisDashboardList()
  },
  mounted() {
      this.$toasted.clear()
  },
  data () {
    return {
      loading: true,
      session_start: 0,
      session_quantity: 40,
      session_total: 0,
      session_sort: [],
      session_sort_desc: [],
      valid_sessions: [],
      options: {},
      remove_dialog: false,
      rename_dialog: false,
      restore_dialog: false,
      activeSession: null,
      sessionName: '',
      sessionNewName: '',
      show_trashed: false,
      headers: [
        {
          text: 'Session ID',
          align: 'start',
          sortable: false,
          value: 'id',
        },
        { text: 'Session Name', value: 'sessionName' },
        { text: 'Subject Name', value: 'name' },
        { text: 'Number of trials', align: 'center', value: 'trials_count' },
        { text: 'Date', value: 'created_at' }
      ],
      selected: null,
      delay: 300,
      clicks: 0,
      timer: null
    }
  },
  watch: {
    options: {
      handler () {
        this.session_start = (this.options.page - 1) * this.options.itemsPerPage
        this.session_sort = this.options.sortBy
        this.session_sort_desc = this.options.sortDesc
        this.loadValidSessions()
      },
      deep: true
    },
    show_trashed: {
      handler () {
        if (this.options.page !== 1) {
          this.options = { ...this.options, page: 1 }
        } else {
          this.loadValidSessions()
        }
      }
    }
  },
  computed: {
    ...mapState({
      analysis_dashboards: state => state.data.analysis_dashboards
    }),
  },
  methods: {
    ...mapActions('data', [
        'trashExistingSession',
        'restoreTrashedSession',
        'loadAnalysisDashboardList',
    ]),
    openRenameDialog (item) {
      this.activeSession = item
      this.sessionNewName = item.sessionName || ''
      this.rename_dialog = true
    },
    openRemoveDialog (item) {
      this.activeSession = item
      this.remove_dialog = true
    },
    openRestoreDialog (item) {
      this.activeSession = item
      this.restore_dialog = true
    },
    async confirmRename () {
      if (this.activeSession && await this.$refs.observer.validate()) {
        this.rename_dialog = false
        await this.renameSession(this.activeSession, this.sessionNewName)
      }
    },
    loadValidSessions () {
      this.loading = true
      let data = {
        start: this.session_start,
        quantity: this.session_quantity,
        include_trashed: this.show_trashed,
        sort: this.session_sort,
        sort_desc: this.session_sort_desc
      }
      axios.post('/sessions/valid/', data).then(response => {
        this.valid_sessions = response.data.sessions
        this.session_total = response.data.total
        this.loading = false
        if (this.session_total === 0 && !this.show_trashed) {
          router.push({ name: 'ConnectDevices' })
        }
      }).catch(error => {
        apiError(error)
        this.loading = false
      })
    },
    onSelect ({ item, value }) {
      this.selected = value ? item : null
    },
    onRowClick (item, params) {
      this.clicks++;
      if (this.clicks === 1) {
        this.timer = setTimeout( () => {
          params.select(!params.isSelected)
          this.clicks = 0
        }, this.delay);
      } else {
         clearTimeout(this.timer);
         this.$router.push({ name: 'Session', params: { id: item.id }})
         this.clicks = 0;
      }
    },
    itemClasses (item) {
      return item.trashed ? 'trashed' : '';
    },
    async trashSession (id) {
      try {
        await axios.post(`/sessions/${id}/trash/`)
        this.loadValidSessions()
      } catch (error) {
        apiError(error)
      }
    },
    async restoreSession (id) {
      try {
        await axios.post(`/sessions/${id}/restore/`)
        this.loadValidSessions()
      } catch (error) {
        apiError(error)
      }
    },
    async renameSession(session, sessionNewName) {
      try {
        const { data } = await axios.post(`/sessions/${session.id}/rename/`, {sessionNewName});
        await this.updateSessionWithData(session, data.data);
      } catch (error) {
        apiError(error)
      }
    },
    async updateSessionWithData(session, data) {
      const index = this.valid_sessions.findIndex(x => x.id === session.id);
      if (index >= 0) {
        if (data && data.created_at) {
          data.created_at = formatDate(data.created_at);
        }
        Vue.set(this.valid_sessions, index, data);
      }
    }

  }
}
</script>

<style lang="scss">
.select-session {
  height: calc(98vh - 64px);

  .sessions-table {
    .v-data-table__wrapper {
      overflow-y: auto;
      height: calc(94vh - 128px);
      position: relative;

      table {
        thead th {
          position: sticky;
          top: 0;
          z-index: 2;
          background-color: rgb(39, 39, 39);
        }
      }
    }    
  }
  .table-info-footer {
    margin-left: auto;
  }
}

.trashed {
  color: gray;
}
</style>
