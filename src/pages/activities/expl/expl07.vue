<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">再生可能エネルギー100%電気への切り替え・継続</div>
    <section style="margin: 16px">
        <div class="indent">私たちの家庭で使用する電気は、様々な方法で生み出されています。そのうち、約7割が、天然ガスや石炭、石油等を燃やすことで生み出されており、これらを燃やす際に二酸化炭素（CO<sub>2</sub>）が排出されています。一方、近年、CO<sub>2</sub>を排出しないエネルギー源として、太陽光やバイオマス、風力などの再生可能エネルギーが注目されています。</div>
      <div>
        <div class="text-center mt-4" style="font-size: 80%; margin-top:20px">電源構成比（全国・2024年度〔確報〕）</div>
        <div class="text-center"><img src="../../../assets/activities/exp07_01.jpg" width="100%"></div>
        <div class="text-left mt-2 mb-0" style="font-size: 80%">※端数処理のため合計数値が100にならない場合があります。</div>
        <div class="text-left mt-0 mb-4" style="font-size: 80%">資料：時系列表（参考値）（資源エネルギー庁WEBサイト）<br>
        <a href="javascript:void(0);" @click="openSafari('https://www.enecho.meti.go.jp/statistics/total_energy/results.html#headline1', false)" style="word-wrap: break-word;">https://www.enecho.meti.go.jp/statistics/total_energy/results.html#headline1</a>をもとに作成</div>     
      </div>
        <br>
        <div class="indent">そのため、地球温暖化を防ぐためには、自宅の屋根や屋上に太陽光発電システムを設置するなど、家庭で使用する電気を再生可能エネルギー由来のものに切り替えることが有効です。また、集合住宅にお住いの方など、自宅に太陽光発電システムを設置することが難しい場合には、家庭に供給する電気を「再生可能エネルギー100%」のプランに切り替えることで同じような効果を得ることができます。</div>
        <div class="indent">下のボタンを押すと、このようなプランの一覧が表示されます。このページを参考に、家庭に供給する電気を「再生可能エネルギー100%」のプランに切り替えてみませんか。</div>
        <br>
		<p class="mb-0">〔参照〕</p>
        <div class="indent-2nd">○<a href="javascript:void(0);" @click="openSafari('https://www.enecho.meti.go.jp/category/saving_and_new/saiene/', false)" style="word-wrap: break-word;">なっとく！再生可能エネルギー（資源エネルギー庁 WEBサイト）</a></div>
		<div class="text-center my-4"><v-ons-button class="btn_style" @click="openSafari('https://www.chuo-ecoact.jp/images/home/activities/100_renewableElectricity.pdf', false)">再生可能エネルギー100%電気一覧</v-ons-button></div>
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
