<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">コミュニティサイクルの登録・利用</div>
    <section style="margin: 16px">
        <div class="text-center mt-2"><img src="../../../assets/activities/exp05_2.jpg" width="100%"></div>
        <div class="indent">私たちが外出してどこかへ向かう際、様々な乗り物や徒歩を組み合わせて移動しますが、利用する乗り物によっては、二酸化炭素（CO<sub>2</sub>）を多く排出するものがあります。</div>
        <div class="indent">普段から利用する乗り物を比較してみると、鉄道よりバスの方がCO<sub>2</sub>を多く排出し、バスより自家用乗用車の方がCO<sub>2</sub>を多く排出することが分かります。そのため、地球温暖化を防ぐためには、基本的にCO<sub>2</sub>を排出しない徒歩や自転車、CO<sub>2</sub>排出量が少ない鉄道やバスを組み合わせて移動することが有効です。</div>
        <div class="text-center" style="font-size: 80%; margin-top:20px">移動方法別のCO<sub>2</sub>排出量<br>
        （1人が1km移動する際に排出されるCO<sub>2</sub>の量（g））</div>
        <div class="text-center mt-2"><img src="../../../assets/activities/exp05_01.jpg" width="100%"></div>
        <div style="font-size: 80%; margin-top:0px">資料：輸送量当たりの二酸化炭素の排出量（旅客）（2023年度）（国土交通省 WEBサイト）<br>
        <a href="javascript:void(0);" @click="openSafari('https://www.mlit.go.jp/sogoseisaku/environment/sosei_environment_tk_000007.html', false)" style="word-wrap: break-word;">https://www.mlit.go.jp/sogoseisaku/environment/sosei_environment_tk_000007.html</a>をもとに作成</div>
        
        <div class="indent" style="margin-top:15px">このような生活スタイルを実現するため、乗りたい時に自転車を借りて、行きたい場所で自転車を返すことができるドコモ・バイクシェアの「コミュニティサイクル」を活用してみましょう。中央区には、様々な場所にサイクルポートがあり、自転車を借りることができます。自宅から駅までをコミュニティサイクルで移動し、鉄道で移動した後、駅から目的地までをまたコミュニティサイクルで移動するというような使い方ができます。</div>
        <div class="indent">下記のページで利用登録をし、普段からコミュニティサイクルを利用してみましょう。</div>
        <p class="mb-0">〔参照〕</p>
        <div class="indent-2nd">○<a href="javascript:void(0);" @click="openSafari('https://docomo-cycle.jp/', false)">ドコモ・バイクシェア WEBサイト</a></div>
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