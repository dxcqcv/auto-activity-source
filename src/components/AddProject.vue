<template>
  <v-dialog v-model="dialog" persistent>
    <v-btn  class="cyan darken-1" slot="activator" style="color: white; ">新建项目</v-btn>
    <v-card>
      <v-card-title>
        <span class="headline">项目信息</span>
      </v-card-title>
      <v-card-text>
        <v-text-field
          v-model="pName"
          label="项目名称"
          hint="项目名仅用于列表显示，非打包名或title"
          :error="pNameErrStatus"
          :error-messages="pNameErr"
          @input="handleInput('pNameErr', 'pNameErrStatus')"
          required></v-text-field>
        <v-text-field
          v-model="pPassword"
          label="项目密码"
          hint="项目密码只能是6位纯数字"
          :error="pPasswordErrStatus"
          :error-messages="pPasswordErr"
          @input="handleInput('pPasswordErr', 'pPasswordErrStatus','password')"
          type="password"
          maxlength=6
          required></v-text-field>
        <v-text-field
          v-model="pConfirmPassword"
          label="确认密码"
          hint="确认密码须与项目密码相同"
          :error="pConfirmPasswordErrStatus"
          :error-messages="pConfirmPasswordErr"
          @input="handleInput('pConfirmPasswordErr', 'pConfirmPasswordErrStatus','confirmPassword')"
          type="password"
          maxlength=6
          required></v-text-field>
        <v-select
          label="模板选择"
          required
          v-model="pType"
          :error="pTypeErrStatus"
          :error-messages="pTypeErr"
          @input="handleInput('pTypeErr','pTypeErrStatus')"
          :items="typeOptions"
        ></v-select>
        <small>星号为必填</small>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn class="blue--text darken-1" flat @click.native="dialog = false">取消</v-btn>
        <v-btn class="blue--text darken-1"
          flat
          :loading="loading"
          :disabled="loading"
          @click.native="addProject"
        >创建</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>

import { mapActions } from 'vuex'
export default {
  name: 'addProject',
  data () {
    return {
      dialog: false,
      pName: '',
      pNameErr: [],
      pNameErrStatus: false,
      pPassword: '',
      pPasswordErr: [],
      pPasswordErrStatus: false,
      pConfirmPassword: '',
      pConfirmPasswordErr: [],
      pConfirmPasswordErrStatus: false,
      pType: '',
      pTypeErr: [],
      pTypeErrStatus: false,
      loading: false,
      // 入口添加处
      typeOptions: [
        {
          value: 0,
          text: '九宫格模板'
        },
        {
          value: 1,
          text: '注册模板'
        },
        {
          value: 2,
          text: '领奖模板'
        },
        {
          value: 3,
          text: '通用注册模板'
        },
        {
          value: 4,
          text: '乐高模版'
        }
        // {
        //   value: 66,
        //   text: 'demos'
        // },
      ]
    }
  },
  methods: {
    ...mapActions([
      'updateCurrentDBid',
      'updateCurrentPid',
      'updateCurrentType'
    ]),
    handleInput(errArr, errStatus, type=null) {
      this[errArr] = []
      this[errStatus] = false

      if(type === 'password') {
        if(!/[0-9]{6}/.test(Number(this.pPassword))) {
          this.pPasswordErr.push('项目密码只能是6位纯数字')
          this.pPasswordErrStatus = true
          return
        }
      }
      if(type === 'confirmPassword') {
        if(this.pPassword != this.pConfirmPassword) {
          this.pConfirmPasswordErr.push('确认密码必须与项目密码相同')
          this.pConfirmPasswordErrStatus = true
          return
        }
      }

    },
    addProject() {
      if(this.pName === '') {
        this.pNameErr.push('项目名不能为空')
        this.pNameErrStatus = true
        return
      }
      if(this.pPassword === '') {
        this.pPasswordErr.push('项目密码不能为空')
        this.pPasswordErrStatus = true
        return
      }
      if(!/[0-9]{6}/.test(Number(this.pPassword))) {
        this.pPasswordErr.push('项目密码只能是6位纯数字')
        this.pPasswordErrStatus = true
        return
      }
      if(this.pType === '') {
        this.pTypeErr.push('项目类型不能为空')
        this.pTypeErrStatus = true
        return
      }

      if(this.pPassword != this.pConfirmPassword) {
        this.pConfirmPasswordErr.push('确认密码必须与项目密码相同')
        this.pConfirmPasswordErrStatus = true
        return
      }

      const data = {name: this.pName, type: this.pType, password: this.pPassword}
      this.loading = !this.loading
      this.$http.post('/api/postCreateProject', data)
        .then(({ data }) => {
          // const {id:pid, type} = data
          const {id:DBid, pid, type} = data
          this.loading = false
          this.dialog = false
          this.updateCurrentPid({pid})
          this.updateCurrentType({type})
          this.updateCurrentDBid({DBid})
          this.$router.push('detail')
        })
        // .catch(err)
    }
  }
}
</script>

<style lang="stylus">
</style>
