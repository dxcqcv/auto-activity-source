
<template>
  <div>
    <div id="anti" @click="anti"></div>
    <div id="sys" @click="sys"></div>
    <div id="gold" @click="gold"></div>
  </div>
</template>

<script>

///mtp-web/h5/op_query_anti_cheat_policy.json
//clientId: 
//operationType: 
//appId 

///mtp-web/h5/get_sys_parameter.json
//clientId 
//appId

//mtp-web/h5/issue_pa_gold_new.json
//activityId: 
//appId: 
//clientId: 
//operation: 
export default {

  data () {
    return {
      antiArg: {
        url: "mtp-web/h5/op_query_anti_cheat_policy.json",
        arg: {clientId:"",operationType:"",appId:"" }
      },
      sysArg: {
        url: "mtp-web/h5/get_sys_parameter.json",
        arg: {clientId:"",appId:"" }
      },
      goldArg: {
        url: "mtp-web/h5/issue_pa_gold_new.json",
        arg: {activityId:"", clientId:"",operation:"",appId:"" }
      }
    }
  },
  methods: {
    anti(){
      this.callUrl(this.antiArg)
    },
    sys(){
      this.callUrl(this.sysArg)
    },
    gold(){
      this.callUrl(this.goldArg)
    },
    callUrl({url, arg}) {
      this.$http.post(url, arg)
    }
  }
}
</script>