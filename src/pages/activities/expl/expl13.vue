<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">リサイクルハウスかざぐるまへの来館</div>
    <section style="margin: 16px">
		<div class="img_area"><img src="../../../assets/activities/exp13_01.jpg" width="100%"></div>
        <div class="text-center" style="font-size: 80%; margin-bottom:20px">リサイクルハウスかざぐるま箱崎町</div>

        <div class="txt_area">
        <div class="indent">中央区では、資源のリサイクルを実践する拠点として、「リサイクルハウスかざぐるま」（八丁堀と箱崎町）を設置しています。</div>
        <div class="indent">「リサイクルハウスかざぐるま」では、牛乳パック、食品用発泡スチロールトレイなどの回収ボックスを設置しています。また、ご家庭で不要になった衣類・雑貨・食器等をお預かりし、希望する方に有償または無償でお譲りしています。その他、施設内に展示できない大型家具や高額なものなどを譲りたい、譲って欲しい方の情報を掲示しています。</div>
        <div class="indent">「リサイクルハウスかざぐるま」に設置している「中央エコアクト」専用QRコードを、ご自身のスマートフォンで読み取ることで、1回につき30Pを獲得することができます。是非、ご家族やお友達を誘ってご来館ください。</div>
        <br>
        <p class="mb-0">〔参照〕</p>
        <div class="indent-2nd">&#9312;<a href="javascript:void(0);" @click="openSafari('https://www.city.chuo.lg.jp/a0036/kurashi/gomi/genryou/huyohinrisaikuru/tenzihanbai/kazaguruma-hattyoubori.html', false)" style="word-wrap: break-word;">リサイクルハウスかざぐるま八丁堀（中央区 WEBサイト）</a></div>
        <div class="indent-2nd">&#9313;<a href="javascript:void(0);" @click="openSafari('https://www.city.chuo.lg.jp/smph/kurasi/gomi/huyohinrisaikuru/tenzihanbai/kazaguruma-hakozaki.html', false)" style="word-wrap: break-word;">リサイクルハウスかざぐるま箱崎町（中央区 WEBサイト）</a></div>
        </div>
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

