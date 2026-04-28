<template>
  <v-ons-page>
    <About :page-stack="pageStack" />
    
  </v-ons-page>
</template>

<script>
import About from './components/About.vue';
	
export default {
  props: ['pageStack'],

  data() {
    return {


      
    };
  },
  
  components: { About }
};
</script>

<style scoped>

</style>
