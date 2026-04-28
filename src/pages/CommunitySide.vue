<template>
  <v-ons-page>
    <Community :page-stack="pageStack" />
    
  </v-ons-page>
</template>

<script>
import Community from './components/Community.vue';
	
export default {
  props: ['pageStack'],

  data() {
    return {


      
    };
  },
  
  components: { Community }
};
</script>

<style scoped>

</style>
