<template>
  <v-ons-page>
    <login :page-stack="pageStack" />
    
  </v-ons-page>
</template>

<script>
import Login from './components/Login.vue';
	
export default {
  props: ['pageStack'],

  data() {
    return {


      
    };
  },
  
  components: { Login }
};
</script>

<style scoped>

</style>
