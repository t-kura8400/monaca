<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <Merit :page-stack="pageStack" />
    
  </v-ons-page>
</template>

<script>
import Merit from './components/Merit.vue';
	
export default {
  props: ['pageStack'],

  data() {
    return {


      
    };
  },
  
  components: { Merit }
};
</script>

<style scoped>

</style>
