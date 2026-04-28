<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">国や都の助成制度を活用した脱炭素化の取り組み</div>
    <section style="margin: 16px">
        <div class="indent">中央区では、区内から排出される二酸化炭素（CO<sub>2</sub>）を削減するため、自然エネルギー機器や省エネルギー機器導入に係る<a href="javascript:void(0);" @click="openSafari('https://www.city.chuo.lg.jp/a0036/machizukuri/bika/taisaku/kikijosei/ecojosei_jutaku.html', false)" style="word-wrap: break-word;">費用の一部を助成</a>しています。</div>
        <div class="indent">また、国や都では、さらに多くの脱炭素化の取り組みに対して、様々な助成制度を設けています。下のボタンを押すと、これらの一覧が表示されます。中央区の助成制度と国や都の助成制度を組み合わせて使うことができる場合もありますので、このページを参考に、様々な助成制度を活用して脱炭素化の取り組みを進めてみませんか。</div>
		  <div class="text-center"><v-ons-button class="btn_style" @click="openSafari('/images/home/activities/subsidy_programs.pdf', true)" style="margin:10px auto;">国や都の助成制度一覧</v-ons-button></div>
    </section>
  </v-ons-page>
</template>
<script>


import expl03 from './expl03.vue';
	
export default {
  props: ['pageStack'],
  data() {
    return {
        links:[
            {file:expl03,title:'エネルギー消費量等の記録'}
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
    table.table td,th{
        border: 1px solid #646464;
        border-collapse: collapse;
    }

</style>
