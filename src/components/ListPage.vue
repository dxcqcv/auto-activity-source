<template>
  <v-app light style="padding-top: 64px;">
    <v-toolbar 
     fixed 
     v-scroll="listenScrollTop"
    >
      <v-icon>account_balance</v-icon>
      <v-toolbar-title>运营活动快速搭建系统</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-toolbar-side-icon class="hidden-sm-and-up"></v-toolbar-side-icon>
      <v-toolbar-items class="hidden-xs-and-down">
        <v-layout align-center>
          <v-flex>
            <v-text-field
              label="搜索项目名"
              @input="handleInput"
              prepend-icon="search" hide-details single-line></v-text-field>
              
              <v-layout v-if="searchItems" style="position: absolute;">
                <v-flex>
                  <projectList :listItems="searchItems" :subTitle="searchSubTitle"></projectList> 

                  
                </v-flex>
              </v-layout>
              
          </v-flex>
          <v-flex>
            <addProject></addProject>
          </v-flex>
          <v-flex>
            <v-btn flat>使用说明</v-btn>
          </v-flex>
        </v-layout>
      </v-toolbar-items>
    </v-toolbar>

    
    <v-layout v-if="loading" >
      <v-flex >
        <globalMask :globalLoading="loading"></globalMask>
      </v-flex>
    </v-layout>
    
    <v-layout v-else>
    
      <v-layout >
        <v-flex xs12>

          <projectList :listItems="items" :subTitle="listSubTitle"></projectList> 
          <v-layout v-if="pageCount !== 0" justify-center>
            <v-flex xs5 justify-center>
              <v-pagination @input="handlePagination" v-bind:length="pageLength" v-model="page"></v-pagination>
            </v-flex>
          </v-layout>
        </v-flex>
      </v-layout>
    </v-layout>
    
    <v-fab-transition>
      <v-btn
        class="indigo"
        key="keyboard_arrow_up"
        dark
        fixed
        bottom
        right 
        fab
        @click.once="gotoTop"
        v-if="scrollTop"
      >
        <v-icon> keyboard_arrow_up  </v-icon>
        <v-icon>close</v-icon>
      </v-btn>
    </v-fab-transition>
  </v-app>
</template>

<script>
import addProject from './AddProject.vue'
import projectList from './ProjectList.vue'
import globalMask from './GlobalMask.vue'

// helper functions 
function renderList({status, data}, context) {
  if(status !== 200) return
  const allowed = ['name', 'updated_at', 'type', 'id', 'pid'] 
  // count is only first query
  const [list, count = null]= data
  if(count) {
    const [{'count(`id`)': countNum}] = count
    context.pageCount = countNum
  }
  context.items = (list.length == 0)
    ? null 
    : list.map(
        item => Object.keys(item)
          .filter(key => allowed.includes(key))
          .reduce((obj, key) => {
            obj[key] = item[key]
            obj['icon'] = 'folder'
            obj['iconClass'] = 'primary lighten-1 white--text'
            return obj
          }, {})
      )
  context.loading = false
}

export default {
  components: {
    addProject,
    globalMask,
    projectList 
  },
  data () {
    return {
      items: null,
      searchItems: null,
      scrollTop: false,
      searchCaches : {},
      page: 1,
      pageCount: 0,
      loading: true,
      limit: 20,
      searchSubTitle: '搜索结果：',
      listSubTitle: '建立列表：',
      searchCaches: {}
    }
  },
  computed: {
    pageLength() {
      return Math.ceil(this.pageCount / this.limit)
    }
  },
  async created () {
    // isCount is true when setting 1 
    const data = await this.getAllProjects({limit:this.limit, start:1, isCount: 1}) 
    renderList(data, this)
  },
  methods: {
    async handlePagination(e) {
      if(e === 1) {
        const data = await this.getAllProjects({limit:this.limit, start:1, isCount: 1}) 
        renderList(data, this)
      } else {
        const limit = this.limit * (e-1)
        // const start = ((e - 1) * limit) + 1
        const isCount = 0
        const { data: idList } = await this.$http.get(`/api/getProjectsId/${limit}`)
        // get last id
        const start = idList.pop().id + 1
        const data = await this.getAllProjects({limit:this.limit, start, isCount}) 
        renderList(data, this)
      }
    },
    listenScrollTop(e) {
      let scrollTop = window.pageYOffset || document.documentElement.scrollTop
      if(scrollTop >= 300) this.scrollTop = true
      else this.scrollTop = false
    },
    gotoTop() {
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    },
    async handleInput(e) {
      if (e == '') {
        this.searchItems = null
        return 
      }
      // cache if already searched
      if(this.searchCaches[e]) {
        this.searchItems = this.searchCaches[e]
        return 
      } else {
        const limit = 2147483647 // int's max range
        const start = 1
        const isCount = 1

        const allProjects = await this.getAllProjects({limit, start, isCount}) 
        this.loading = false
        
        const {data, status} = allProjects

        if(status !== 200) return // also need toast

        const regex = new RegExp(e, 'gi')

        this.searchItems = data[0]
            .filter(li => li.name.match(regex))
            .map(li => {
              li['icon'] = 'folder'
              li['iconClass'] = 'primary lighten-1 white--text'
              return li
            })  
        if(this.searchItems.length === 0) this.searchItems = null
        this.searchCaches[e] = this.searchItems
      }
    },
    getAllProjects ({limit, start, isCount}) {
      this.loading = true
      return this.$http.get(`/api/getAllProjects/${limit}/${start}/${isCount}`)
    }
  }
}
</script>

<style lang="stylus">
.routerLink
  display block

  
</style>

