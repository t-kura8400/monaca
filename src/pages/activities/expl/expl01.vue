<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">デイリーチェック</div>
		  
    <section style="margin: 16px">
        <img src="../../../assets/activities/exp01_01.jpg"  class="img_flex">
      <div class="indent" v-for="link in links" :key="link.title">私たちの生活には、電気・ガス・水道が欠かせません。一方で、これらを使うことは、二酸化炭素（CO<sub>2</sub>）を排出することにもつながるため、使いすぎると地球温暖化を加速させてしまいます（「<a href="javascript:void(0);" @click="push(link.file,link.title)">{{link.title}}</a>」を参照）。
      </div>
        <br>
        <div class="text-center" style="font-size: 80%">家庭のエネルギー消費量の内訳（東京都）</div>
        <img src="../../../assets/activities/exp01_02.jpg" width="100%" align="center">
        <div class="text-left note_indent" style="font-size: 80%">※端数処理のため合計数値が100にならない場合があります。</div>
        <div class="text-left note_indent" style="font-size: 80%">資料：家庭の省エネハンドブック2026「チョットの工夫で家計も地球も笑顔に」（令和8年3月 東京都）をもとに作成</div>
		</div>
        <br>
        <div class="indent">「デイリーチェック」では、季節ごとに取り組みやすく効果的な「省エネ5項目」を表示しています。日々の生活に取り入れながら、その日に取り組んだ項目にチェックを入れてみましょう。</div>
        <p class="indent">また、「省エネ」に取り組むことは「家計のお得」にも繋がります。標準的な世帯に対してどのくらい「お得」になったのかが分かるように金額を表示していますので、楽しみながら「省エネ」に取り組んでみましょう。</div>
       
        <br>
        <p class="mb-0">〔参照〕</p>
        <div class="indent-2nd">&#9312;<a href="javascript:void(0);" @click="openSafari('https://www.kankyo.metro.tokyo.lg.jp/climate/home/publishing.html', false)">家庭の省エネハンドブック2026「チョットの工夫で家計も地球も笑顔に」（令和8年3月 東京都）</a></div>
        <div class="indent-2nd">&#9313;<a href="javascript:void(0);" @click="openSafari('https://lifestyle.nies.go.jp/html/databook.html', false)">国内52都市における脱炭素型ライフスタイルの選択肢 カーボンフットプリントと削減効果データブック（令和3年 独立行政法人国立環境研究所・公益財団法人地球環境戦略研究機関）</a></div>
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

</style>
