import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

function load (component) {
  // '@' is aliased to src/
  return () => System.import(`@/components/${component}.vue`)
}

export default new Router({
  mode: 'history',
  routes: [
    { path: '/', component: load('ListPage') },
    { path: '/detail', component: load('DetailPage') },
    { path: '/editCode', component: load('EditCodePage') }
  ]
})
