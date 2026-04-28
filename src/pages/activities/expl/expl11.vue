<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">檜原村自然体験ツアーへの参加</div>
    <section style="margin: 16px">
		 <img src="../../../assets/activities/exp11_01.jpg" class="img_flex">
        <div class="indent">中央区では、森林保全活動や動植物の観察などの自然体験を通し、地球温暖化の防止や生物多様性の保全など、森林が持つ多面的機能を楽しみながら学べる、環境学習事業「檜原村自然体験ツアー」を実施しています。</div>
        <div class="indent mb-2">是非、下記のページで年間スケジュールを確認し、ご参加ください。</div>
        <br>
        <p class="mb-0">〔参照〕</p>
        <div class="indent-2nd">○<a href="javascript:void(0);" @click="openSafari('https://www.city.chuo.lg.jp/a0036/machizukuri/bika/gakushuu/user_kdkankyo_time_20220418.html', false)" style="word-wrap: break-word;">環境学習事業「檜原村自然体験ツアー」（中央区 WEBサイト）</a></div>
    </section>
  </v-ons-page>
</template>
<style scoped>
</style>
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