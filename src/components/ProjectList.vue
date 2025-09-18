<template>
  <div>
    <v-dialog v-model="dialog" persistent>
      <v-card>
        <v-card-title>
          <span class="headline">进入项目</span>
        </v-card-title>
        <v-card-text>
          <v-text-field 
            v-model="enterPassword" 
            label="项目密码" 
            hint="必须匹配创建项目时密码才能进入项目" 
            :error="enterPasswordErrStatus"
            :error-messages="enterPasswordErr"
            @input="clearInputErr"
            @keyup.enter="enterProject"
            type="password"
            maxlength=6
            required></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn class="blue--text darken-1" flat @click.native="dialog = false">取消</v-btn>
          <v-btn class="blue--text darken-1"
            flat
            :loading="loading"
            :disabled="loading"
            @click.native="enterProject"
          >进入</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-list v-if="listItems != null" three-line subheader>
      <v-subheader inset>{{ subTitle}}</v-subheader>
      <v-list-tile avatar v-for="item in listItems" v-bind:key="item.id" :ptype="item.type" :DBid="item.id" @click="routerTo($event,item.id,item.type, item.updated_at)">
        <v-list-tile-avatar>
          <v-icon v-bind:class="[item.iconClass]">{{ item.icon }}</v-icon>
        </v-list-tile-avatar>
        <v-list-tile-content  >
          <v-list-tile-title>{{ item.name }}</v-list-tile-title> <v-list-tile-sub-title>更新日期：{{ item.updated_at | formatDate }}</v-list-tile-sub-title>
        </v-list-tile-content>
        <v-list-tile-action>
          <v-btn icon ripple>
            <v-icon class="grey--text text--lighten-1">info</v-icon>
          </v-btn>
        </v-list-tile-action>
      </v-list-tile>
    </v-list>
    <p v-else  >没有数据！！！</p>
  </div>
</template>

<script>

import { mapActions } from 'vuex'
export default {
  name: 'projectList',
  data() {
    return {
      loading: false,
      dialog: false,
      enterPassword: '',
      enterPasswordErrStatus: false,
      enterPasswordErr: [],
      currentPid: '',
      currentDBid: '',
      currentType: '',
    }
  },
  props: ['listItems', 'subTitle'],
  filters: {
    formatDate(timestamp) {
      const localTime = new Date(timestamp)
      return localTime.toLocaleString()
    }
  },

  methods: {
    ...mapActions([
      'updateCurrentPid',
      'updateCurrentDBid',
      'updateCurrentType'
    ]),
    routerTo (e, DBid, type, time) {
      this.enterPassword = ''
      this.clearInputErr()
      this.dialog = true

      this.currentDBid = DBid
      this.currentPid = time2cat(time)
      // this.currentPid = pid
      this.currentType = type 
    },

    clearInputErr() {
      this.enterPasswordErr = [] 
      this.enterPasswordErrStatus = false
    },
    async enterProject() {
      const {data:{success, info}} = await this.$http.post('/api/postCheckPassword', {DBid:this.currentDBid,password: this.enterPassword})
      if(success) {
        this.dialog = false
        this.updateCurrentPid({pid: this.currentPid})
        this.updateCurrentType({type: this.currentType})

        this.updateCurrentDBid({DBid: this.currentDBid})
        this.$router.push('detail')
      } else {
        this.enterPasswordErr.push(info) 
        this.enterPasswordErrStatus = true 
      }
    }
  }
}  

function time2cat(time) {
  const projectCreatedTimeDate = new Date(time) 
  const projectCreatedTimeCat = projectCreatedTimeDate.getTime()   
  return projectCreatedTimeCat 
}
</script>

<style lang="stylus">
  
</style>