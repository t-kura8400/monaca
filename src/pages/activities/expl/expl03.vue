<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">エネルギー消費量等の記録</div>
		 <img src="../../../assets/activities/exp03_01.jpg" class="img_flex">
    <section style="margin: 16px">
        <p class="indent">私たちの生活には、電気・ガス・水道が欠かせません。一方で、これらを使うことは、二酸化炭素（CO<sub>2</sub>）を排出することにもつながるため、使いすぎると地球温暖化を加速させてしまいます。</p>
 
        <div class="text-center" style="font-size: 80%; margin-top:20px">電気、ガス、水道の使い過ぎが地球温暖化を加速させる理由</div>
		  
       <table class="table" style="font-size: 90%">
        <thead>
            <tr>
            <th width="17%" scope="col" class="table-success"><div class="text-center">項目</div></th>
            <th width="83%" scope="col" class="table-success"><div class="text-center">地球温暖化を加速させる理由（主なもの）</div></th>
            </tr>
        </thead>
        <tbody>
            <tr>
            <th scope="row" class="align-middle"><div class="text-center">電気</div></th>
            <td><p>多くの電気は、天然ガスや石炭、石油等を燃やすことで生み出されており、これらを燃やす際にCO<sub>2</sub>が排出されます。</P></td>
            </tr>
            <tr>
            <th scope="row" class="align-middle"><div class="text-center">ガス</div></th>
            <td><p>家庭で消費する都市ガスやLPガスを燃やす際にCO<sub>2</sub>が排出されます。</p></td>
            </tr>
            <tr>
            <th rowspan="2" class="align-middle" scope="row"><div class="text-center">水道</div></th>
            <td><p>家庭に水道水を供給するまでに、原水の汲み上げやろ過などの様々な工程で電気が使用されます。</p></td>
            </tr>
            <tr>
            <td><p>水道水を使用した後、排出される下水を処理する際にも、様々な工程で電気が使用されます。</p></td>
            </tr>
        </tbody>
        </table>

        <p class="indent">私たちは、日々の生活で「省エネ」に取り組み、電気、ガス、水道を使いすぎないように注意する必要があります。そのための第一歩として、普段の使用量を把握することが重要です。検針票を見ながら、毎月の電気、ガス、1カ月おきの水道の使用量を記録してみましょう。自動的に月ごとのエネルギー消費量やCO<sub>2</sub>排出量が算出され、「標準世帯」と比較することができます。また、記録し続けることで、使用量やエネルギー消費量の推移を確認できるようになります。</p>
        <p class="mb-0">〔参照〕</p>
        <div class="indent-2nd">○<a href="javascript:void(0);" @click="openSafari('https://www.kankyo.metro.tokyo.lg.jp/climate/home/publishing.html', false)">家庭の省エネハンドブック2026「チョットの工夫で家計も地球も笑顔に」（令和8年3月 東京都）</a></div>

<div>

<div class="text-center" style="font-size: 110%; margin-top:25px;">《<a href="javascript:void(0);" @click="openSafari('https://www.chuo-ecoact.jp/home/activities/expl/exp03_app#more', false)">より知識を深めたい方へ</a>》</div>


</div>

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