<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
		  
    <section style="margin: 16px">
        <div><img src="../../assets/activities/water_meter.jpg?v=250401" style="width:100%"></div>
    </section>
    
  </v-ons-page>
</template>

<script>

export default {
  props: ['pageStack'],

    data() {
    return {
      

      
    };
  },
    computed: {
      

    },
	methods: {
      


		},
      mounted() {

        
		},

}
</script>

<style scoped>
    table.perform {
        width:100%;
        margin: 10px auto;
        padding: 0 10px;
    }

    table.perform td {
        border-bottom:1px solid #0B8886;
        padding: 5px;
    }



</style>
