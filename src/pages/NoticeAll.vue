<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">通知</div>
    
    <v-ons-list modifier="inset" style="margin: 0 20px">
        <v-ons-list-header>
              <div style="font-size:20px;padding:10px 5px" vertical-align="center">通知一覧</div>
        </v-ons-list-header>
        <notice :cnt="20" :clr="100" />
    </v-ons-list>


  </v-ons-page>
</template>

<script>
import Notice from './top/Notice.vue';
	
export default {
  props: ['pageStack'],

  data() {
    return {


      
    };
  },
  
  components: { Notice }
};
</script>

<style scoped>

</style>
