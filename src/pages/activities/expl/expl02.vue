<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">マンスリーチェック</div>
		  <img src="../../../assets/activities/exp02_01.jpg"  class="img_flex">
    <section style="margin: 16px">
        <div class="indent" v-for="link in links" :key="link.title">「<a href="javascript:void(0);" @click="push(link.file,link.title)">{{link.title}}</a>」にもあるように、私たちは、日々の生活で「省エネ」に取り組む必要があります。</div>
        <div class="indent">「マンスリーチェック」では、家庭の照明をLED電球に変えることやエアコンのフィルターを掃除することなど、1度の取り組みで省エネ効果が長く続くような「省エネ項目」を取り上げました。季節ごとに取り組みやすく効果的な「省エネ2項目」を表示していますので、その月に取り組んだ項目にチェックを入れてみましょう。</div>
    </section>
  </v-ons-page>
</template>
<script>


import expl01 from './expl01.vue';
	
export default {
  props: ['pageStack'],
  data() {
    return {
        links:[
            {file:expl01,title:'デイリーチェック'}
        ],

    };
  },

  mounted: function() {
    
  },

  methods: {
    push: function(page, key) {
      this.pageStack.push({
        extends: page,
        data() {
          return {
            toolbarInfo: {
              backLabel: '戻る',
              title: key
            }
          }
        }
      });
    },
    openSafari(url, mode){
        if(mode == true){
            url = this.$baseUrl + url;
        }else{
            url = url;
        }
        
        //console.log(url)

        SafariViewController.isAvailable(function (available) {
            if (available) {
            
            SafariViewController.show({
                    url: url,
                    hidden: false,
                    animated: false,
                    transition: 'curl',
                    enterReaderModeIfAvailable: false,
                    tintColor: "#deefe7",
                    barColor: "#deefe7",
                    controlTintColor: "#4b876e"
                },
                function(result) {
                    if (result.event === 'opened') {
                    //console.log('opened');
                    } else if (result.event === 'loaded') {
                    //console.log('loaded');
                    } else if (result.event === 'closed') {
                    //console.log('closed');
                    }
                },
                function(msg) {
                    console.log("KO: " + msg);
                })
            } else {
            // potentially powered by InAppBrowser because that (currently) clobbers window.open
            window.open(url, '_blank', 'location=yes, usewkwebview= yes');
            }
        })
    },

  }
};
</script>



<style scoped>

</style>
