<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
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
