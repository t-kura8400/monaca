<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">お知らせ</div>
    
    <v-ons-list modifier="inset" style="margin: 0 20px">
        <v-ons-list-header>
              <div style="font-size:20px;padding:10px 5px" vertical-align="center">お知らせ一覧</div>
        </v-ons-list-header>
        <info :cnt="50" />
    </v-ons-list>


  </v-ons-page>
</template>

<script>
import Info from './top/Info.vue';
	
export default {
  props: ['pageStack'],

  data() {
    return {


      
    };
  },
  
  components: { Info }
};
</script>

<style scoped>

</style>
