<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">ｅｃｏ検定（環境社会検定試験）&reg;への合格</div>
    <section style="margin: 16px">
		  <div style="margin: 20px auto;"><img src="../../../assets/activities/exp09_01_logo.png"  width="100%" align="center"></div>
        <div class="indent">世界的な環境意識の高まりにともない、ビジネスと環境の相関を的確に説明できる人材の育成が欠かせないものとなっています。また、生活者として健康で安全な暮らしを送るためにも、正しく使える環境問題の知識を身に付けることが必要になってきています。</div>
        <div class="indent">このようなニーズに答えるため、東京商工会議所では、複雑・多様化する環境問題を幅広く体系的に学ぶことができる「ｅｃｏ検定（環境社会検定試験）&reg;」を年2回開催しています。また、環境学習の成果を生かしていただくため、ｅｃｏ検定合格者を「エコピープル」と呼び、試験で得た知識をアクションにつなげる活動を支援しています。</div>
        <div class="indent mb-2">下記のページで、テキストの購入や検定試験の申込みを行い、合格を目指してみませんか。</div>
        <p class="mb-0">〔参照〕</p>
        <div class="indent-2nd">〇<a href="javascript:void(0);" @click="openSafari('https://kentei.tokyo-cci.or.jp/eco/', false)">ｅｃｏ検定（環境社会検定試験）&reg;（東京商工会議所 WEBサイト）</a></div>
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