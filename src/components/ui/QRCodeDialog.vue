<template>
    <div v-if="showSessionQR">
        <v-btn
            class="text-center"
            @click="loadQRCode"
            text
        >
            <span class="mr-2">Reconnect phone</span>
            <v-icon>mdi-qrcode</v-icon>
        </v-btn>
        <v-dialog
            v-model="dialog"
            max-width="320"
        >
            <v-card>
                <v-card-text class="d-flex justify-center pt-6">
                    <v-progress-circular
                        v-if="loading"
                        indeterminate
                        color="grey"
                        size="32"
                        width="5"/>
                    <img
                        v-else
                        class="w-100 h-100"
                        :src="qrSrc"
                        alt="Session reconnect QR code">
                </v-card-text>
                <v-card-actions>
                    <v-btn block @click="dialog = false">Close</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<script>
import axios from 'axios'
import { mapState } from 'vuex'
import { apiError } from '@/util/ErrorMessage.js'

export default {
    name: 'QRCodeDialog',
    computed: {
        ...mapState({
            session: state => state.data.session
        }),
        qrSrc() {
            return this.localQr || (this.session && this.session.qrcode) || ''
        }
    },
    methods: {
        setShowSessionQR(){
            this.showSessionQR = ['Calibration', 'Neutral', 'Session'].includes(this.$route.name)
        },

        async loadQRCode(){
            if (!this.session || !this.session.id) return
            this.loading = true;
            this.dialog = true;
            try {
                const res = await axios.get(`/sessions/${this.session.id}/get_qr/`)
                this.localQr = res.data['qr']
            } catch (error) {
                apiError(error, 'loading QR code')
                this.dialog = false
            } finally {
                this.loading = false
            }
        }
    },
    watch:{
        $route(){
            this.setShowSessionQR()
        }
    },
    data() {
        return {
            loading: false,
            dialog: false,
            showSessionQR: false,
            localQr: ''
        }
    },
    mounted(){
        this.setShowSessionQR()
    },

}
</script>
