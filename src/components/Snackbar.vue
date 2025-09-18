<template>
  <v-snackbar
    top
    :timeout="timeout"
    :success="context === 'success'"
    :info="context === 'info'"
    :warning="context === 'warning'"
    :error="context === 'error'"
    :primary="context === 'primary'"
    :secondary="context === 'secondary'"
    v-model="show"
  >
    {{ text }}
    <v-btn flat class="pink--text" @click.native="show= false">Close</v-btn>
  </v-snackbar>
</template>
<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  data () {
    return {
      timeout: 5000,
      context: '',
      text: null,
      show: false 
    }
  },
  watch: {
    show(value) {
      if(value === false) {
        this.removeFromStore()
      }
    },
    notifications (value) {
      if(this.notifications.length !== 0) {
        this.text = this.notifications[0].text
        this.context = this.notifications[0].context
        this.show = true
      }
    }
  },
  computed: mapGetters([
    'notifications'
  ]),
  methods: {
    ...mapActions([
      'removeNotification'
    ]),
    removeFromStore () {
      this.removeNotification()
      if(this.notifications.length) {
        setTimeout(() => {
          this.text = this.notifications[0].text 
          this.show = true
        }, 750)
      }
    }
  }
}
</script>