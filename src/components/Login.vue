<template>
  <v-layout align-center row justify-center>
    <v-dialog v-model="dialog" persistent>
      <v-btn primary dark slot="activator">开发者登录</v-btn>

      <v-card>
        <v-card-title>
          <span class="headline">开发者登录</span>
        </v-card-title>
        <v-card-text>
          <v-text-field 
            label="账号" 
            v-model="account" 
            required
            counter
            :error-messages="accountErr"
          ></v-text-field>
          <v-text-field 
            label="密码"
            :error-messages="passwordErr"
            v-model="password" 
            counter
            type="password" 
            required></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn class="blue--text darken-1" flat @click.native="dialog = false">关闭</v-btn>
          <v-btn class="blue--text darken-1 loginBtn" flat @click.native="login">登录</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-layout>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  data () {
    return {
      account: '',
      password: '',
      accountErr: [],
      passwordErr: [],
      dialog: false
    }
  },
  methods: {
    ...mapActions([
      'loginSuccess',
      'addNotification' 
    ]),
    login () {
      let obj = {
        name: this.account,
        password: this.password
      }
      const result = this.$http.post('/auth/user', obj)
      
      result.then(res => {
          const data = res.data
          if (data.success) {
            sessionStorage.setItem('login-token', res.data.token)
            this.dialog = false
            this.snackMsg = data.info
            this.addNotification({msg: data.info,context: 'success'})
            this.loginSuccess()
            // this.$emit('loginSuccess')
          } 
          else {
            sessionStorage.setItem('login-token',null)
            // code 1 account error
            if(data.code === 1) {
              this.accountErr.length = 0
              this.accountErr.push(data.info) 
              this.passwordErr = [] 
            }
            // code 1 password error
            if(data.code === 2) {
              this.accountErr = [] 
              this.passwordErr.length = 0
              this.passwordErr.push(data.info)  
            }
          }
        }, err => {
          this.snackbar = true
          this.snackMsg = '请求错误！' 
          sessionStorage.setItem('login-token',null)
        })
        return result
    }
  }
}
</script>