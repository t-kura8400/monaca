<template>
  <v-ons-page>
      <div class="page-title">中央エコアクトとは</div>

    <section style="margin: 16px">
    <img src="../../assets/about/about-penguin.jpg" width="40%" align="right">
      <div class="indent">地球温暖化がこのまま進んでしまうと、気温の上昇だけではなく、食糧不足や異常気象の頻発などの様々な影響が深刻化し、未来の子どもたちにみどりあふれる豊かな<ruby><rb>地球</rb><rp>（</rp><rt>ほし</rt><rp>）</rp></ruby>を残すことができません。</div>
      <div class="indent">地球温暖化を止めるためには、毎日の生活から排出される二酸化炭素（CO<sub>2</sub>）をできるだけ早く減らしていくことがとても重要です。</div>
      <div class="indent">そこで「中央エコアクト」では、区民の方々が簡単に省エネに取り組みつつ、楽しみながら継続できるように様々な参加メリットや商品を用意しました。WEB上の手続きのみで、気軽に始めることができます。未来の子どもたちのためにもまずは、「中央エコアクト」に参加して、身近なところからできる地球温暖化対策に取り組んでみませんか？</div>
    </section>

    <section style="margin: 16px">
      <v-ons-button modifier="large" class="btn_style" v-for="item in links" :key="item.title"
        @click="openSafari(item.url,false)">{{ item.title }}</v-ons-button>
    </section>
    <v-ons-list modifier="inset">
      <v-ons-list-item><div style="text-align:center"><img src="../../assets/about/about-shikumi.jpg" style="width:100%"></div></v-ons-list-item>
    </v-ons-list>

    <section style="margin: 16px">
      <v-ons-button modifier="large" class="btn_style" v-for="item2 in links2" :key="item2.title"
        @click="openSafari(item2.url,true)">{{ item2.title }}</v-ons-button>
    </section>
    
  </v-ons-page>
</template>

<script>

export default {
    props: ['pageStack'],

  methods: {
    loadLink(url) {
      window.open(url, '_blank');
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
  },
  data() {
    return {
      links: [
        {
          title: 'ゼロカーボンシティ中央区宣言',
          icon: 'ion-document-text',
          url: 'https://www.city.chuo.lg.jp/smph/kusei/kohokotyo/press/puresureiwa2/press210330.html'
        },
      ],
      links2: [
        {
          title: '中央エコアクト(家庭用)リーフレット',
          icon: 'ion-document-text',
          url: '/images/home/about/ecoact_home.pdf'
        },
        {
          title: '中央エコアクト(事業所用)リーフレット',
          icon: 'ion-document-text',
          url: '/images/home/about/ecoact_business.pdf'
        },
      ],
    };
  }
};
</script>
<style scoped>

</style>
