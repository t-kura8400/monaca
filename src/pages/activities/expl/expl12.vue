<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">環境情報センター来館</div>
    <section style="margin: 16px">
		  <div class="img_area"><img src="../../../assets/activities/exp12_01.jpg" width="100%"></div>
          <div class="text-center" style="font-size: 80%; margin-bottom:20px">展示情報コーナー</div>
        
        <div class="indent">中央区では、地域が一体となって環境活動を実践する拠点として、「環境情報センター」（京橋三丁目）を設置しています。</div>
        <div class="indent">「環境情報センター」は、様々な環境に関する情報を集約・発信し、多くの方々にご利用いただける施設を目指しています。また、環境に関する講座や講演会、体験型のワークショップなどのほか、環境活動登録団体による企画展示や活動発表会など、様々なイベントを開催しています。</div>
        <div class="indent">「環境情報センター」に設置している「中央エコアクト」専用QRコードを、ご自身のスマートフォンで読み取ることで、1回につき30Pを獲得することができます。是非、ご家族やお友達を誘ってご来館ください。</div>
        <br>
        <p class="mb-0">〔参照〕</p>
        <div class="indent-2nd">○<a href="javascript:void(0);" @click="openSafari('https://eic-chuo.jp/', false)">中央区立環境情報センターWEBサイト</a></div>
    </section>
  </v-ons-page>
</template>

<script>


import expl03 from './expl03.vue';
	
export default {
  props: ['pageStack'],
  data() {
    return {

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