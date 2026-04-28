<template>
  <v-ons-page>
      <div class="page-title">参加メリット</div>
    <section style="margin: 16px">
    <div class="indent">「中央エコアクト」に参加すると、獲得したポイントを商品に交換できるだけでなく、中央区の様々な事業でメリットを受けられます。</div>
    <br>
    <a href="javascript:void(0);" @click="openSafari('https://www.city.chuo.lg.jp/a0036/machizukuri/bika/taisaku/kikijosei/ecojosei_jutaku.html', false)">自然エネルギー・省エネルギー機器等導入費助成制度の上乗せ助成</a>
    <div class="indent">家庭や事業所から排出される二酸化炭素を削減するため、自然エネルギー機器や省エネルギー機器等の導入に係る費用の一部を助成しています。</div>
    <div class="indent">「中央エコアクト」で当該年度にウェルカムポイント及び友達招待ポイントを除いて50ポイント以上獲得している参加者は、助成額が増額されます。</div>
    <div class="indent">更に、令和４年10月から令和６年3月まで時限的に助成制度を拡充し、従前の助成単位及び限度額を２倍に拡大しておりますので、是非この機会にご利用ください。</div>
    <div style="font-size: 80%">注：助成の対象となる機器や申請方法は、区ホームページよりご確認ください。</div>
    <img src="../../assets/merit/merit_01.jpg" style="width:100%; margin: 10px auto 20px">


    <a href="javascript:void(0);" @click="openSafari('https://www.city.chuo.lg.jp/a0036/machizukuri/bika/gakushuu/user_kdkankyo_time_20220418.html', false)">檜原村自然体験ツアーへの優先当選</a>
    <div class="indent">森林保全活動や動植物の観察などの自然体験を通し、地球温暖化の防止や生物多様性の保全など、森林が持つ多面的機能を楽しみながら学べる、環境学習事業「檜原村自然体験ツアー」を実施しています。</div>
    <div class="indent">「中央エコアクト」で当該年度にウェルカムポイント及び友達招待ポイントを除いて50ポイント以上獲得している参加者の優先枠を設けたツアーを年４回程度行います。</div>
    <div class="indent">「檜原村自然体験ツアー」の詳細や申込方法は区ホームページよりご確認ください。</div>
    <div style="font-size: 80%">注：申込状況によって優先的に当選できない場合がございます。</div>
    <img src="../../assets/merit/merit_02.jpg" style="width:100%; margin: 10px auto 20px">


    <a href="javascript:void(0);" @click="openSafari('https://www.city.chuo.lg.jp/a0037/machizukuri/kouenryokka/ryokka/minkan/ryokkajyosei.html', false)">緑化助成制度の上乗せ助成</a>
    <div class="indent">花と緑に囲まれた健康で快適な生活環境を確保し、区内の緑の総量を増やすため、民間施設の緑化に必要な経費の一部を助成しています。</div>
    <div class="indent">「中央エコアクト」で当該年度にウェルカムポイント及び友達招待ポイントを除いて50ポイント以上獲得している参加者は、助成額が上乗せされます。</div>
    <div style="font-size: 80%">注：中央エコアクトの参加者であっても、緑化助成の対象者に該当しないケースもございますので助成の対象要件や申請方法について、区ホームページよりご確認ください。</div>
    <img src="../../assets/merit/merit_03.jpg" style="width:100%; margin: 10px auto 30px">

    <div class="indent">今後、さらにメリットを充実させる予定です。</div>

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
  components: {

  },

  mounted: function() {
      

    
  },

  methods: {
    push(page, key) {
        
        this.pageStack.push({
            extends: page,
            onsNavigatorOptions: {
                animation: 'fade',
                animationOptions: {duration: 0.2, timing: 'ease-in'}
            },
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
                    //１日前を取得
                    let today = new Date();
                    today.setDate(today.getDate() - 1)
                    let year1 = today.getFullYear();
                    let month1 = today.getMonth() + 1;
                    month1 = ( '00' + month1 ).slice( -2 );
                    let day1 = today.getDate();
                    let today2 = year1 + "-" + month1 + "-" + day1;
                    console.log(today2)
                    //app_token を１日前に設定
                    localStorage.setItem('app_date', today2);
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
