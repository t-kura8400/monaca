<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">フードドライブへの参加</div>
    <section style="margin: 16px">
        <div class="indent">売れ残りや食べ残しなどにより、まだ食べられるのに捨てられてしまう食品のことを「食品ロス」といいます。</div>
        <div class="indent">中央区では、「食品ロス」を削減し、食品の有効利用を図るため、家庭で余っている食品を持ち寄り、子ども食堂やフードバンク団体などに寄贈する「フードドライブ」の受付窓口を設置しています。</div>
        <div class="indent mb-2">受付窓口の職員に「中央エコアクト」のポイントを獲得したい旨をお伝えいただければ、専用QRコードをお示しします。そのQRコードを、ご自身のスマートフォンで読み取ることで、1回につき100Pを獲得することができます。ご家庭で余っている食品がありましたら、是非、お持ち寄りください。</div>
        <div class="text-left mb-4 note_indent" style="font-size: 80%">注：ダイエー月島店、リンコス リバーシティ店、マルエツ勝どき六丁目店、マルエツ晴海三丁目店及びファミリーマートでのフードドライブはポイント獲得の対象外です。</div>

        <br>
        <p class="mb-0">〔参照〕</p>
        <div class="indent-2nd">○<a href="javascript:void(0);" @click="openSafari('https://www.city.chuo.lg.jp/smph/kurasi/gomi/fooddrive20200721.html', false)" style="word-wrap: break-word;">フードドライブを実施しています（中央区 WEBサイト）</a></div>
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