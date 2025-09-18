<template>
  <div>
   <h1>Hello from the AppComponent</h1>

     <div>{{ count }}</div>

  <!-- simple usage -->
  <button v-stream:click="plus$">Add on Click</button>

  </div>
</template>
<script>
  import {merge} from "rxjs" 
  import {map, pluck, startWith, scan} from "rxjs/operators" 
  export default {
    data() {
      return {
        minusDelta1: -1,
        minusDelta2: -1
      }
    },
    domStreams: ['plus$'],
    subscriptions() {
      return {
        count: merge(
          this.plus$.pipe(map(()=>1))
        ).pipe(
          startWith(0),
          scan((total,change) => total + change)
        )
      }
    }
  }  
</script>
<style lang="stylus">
h1
  color red

</style>