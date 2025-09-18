import Vue from "vue";
import Router from "vue-router";
import AppComponent from "../components/AppComponent";

Vue.use(Router);

export default new Router({
  routes: [
    {
      path: "/",
      name: "AppComponent ",
      component: AppComponent 
    }
  ]
});
