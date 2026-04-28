<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">省エネ家電への買い換え</div>
    <section style="margin: 16px">
        <div class="indent">私たちの家庭には、様々な家電があります。これらの家電は、毎年性能が向上し、省エネ化が進んでいます。そのため、古い家電を使い続けるより最新の省エネ家電へ買い換えた方が、電気使用量の削減に繋がり、地球温暖化を防ぐためにも有効です。</div>
        <div class="indent">家庭の電気使用量の6～7割が、照明器具、冷蔵庫、エアコン、テレビ、温水洗浄便座で占められています。これらを最新の省エネ家電へ買い換えるだけでも、下記の省エネ効果が得られます。</div>

      <div>
        <div class="text-center mt-4 mb-2" style="font-size: 80%; margin-top:20px">省エネ家電による省エネ効果</div>
        <div class="text-center"><img src="../../../assets/activities/exp04_01.jpg" style="width:100%"></div>
 <div class="text-center mt-3 mb-4" style="font-size: 70%">出典：COOL CHOICE（環境省WEBサイト）<br>
<a href="javascript:void(0);" @click="openSafari('https://ondankataisaku.env.go.jp/coolchoice/kaikae/kaden/', false)" style="word-wrap: break-word;">https://ondankataisaku.env.go.jp/coolchoice/kaikae/kaden/</a></div></div>

        <div class="indent">下記①のページに書かれている省エネ家電を購入し、下記②のページでこれまで使用していた家電との電気使用量（②のページでは「消費電力量」と記載）の差を確認してみましょう。</div>
       <div class="indent">購入する家電についている統一省エネラベルの数値（★の数）が高いほど、多くのポイントを獲得することができます。</div>
        <br>
        <div class="indent-2nd">①<a href="javascript:void(0);" @click="openSafari('https://seihinjyoho.go.jp/', false)">省エネ型製品情報サイト</a></div>
        <div class="indent-2nd">②<a href="javascript:void(0);" @click="openSafari('https://ondankataisaku.env.go.jp/shinkyusan/', false)">省エネ製品買換えナビゲーション「しんきゅうさん」</a></div>
       
        <div class="text-center" style="font-size: 100%; margin-top:25px;">統一省エネラベルの概要</div>
        
        <div class="text-center"><img src="../../../assets/activities/exp04_02.jpg" style="width:100%"></div>
        
        <div class="text-left mb-4 mt-4" style="font-size: 70%">出典：小売事業者表示制度（統一省エネラベル等）とは（資源エネルギー庁WEBサイト）<br>
<a href="javascript:void(0);" @click="openSafari('https://www.enecho.meti.go.jp/category/saving_and_new/saving/enterprise/retail/touitsu_shoenelabel/', false)" style="word-wrap: break-word;">https://www.enecho.meti.go.jp/category/saving_and_new/saving/enterprise/retail/touitsu_shoenelabel/</a></div>

 <div class="text-center mt-4 mb-2" style="font-size: 80%; margin-top:20px;">中央エコアクトで得られるポイント</div>

 <div class="width=70%"><table class="table table-bordered border-Secondary" style="font-size: 90%">
  <thead>
    <tr>
      <th scope="col" colspan="2" class="table-success"><div class="text-center" style="font-size:80%">統一省エネラベルの数値</div></th>
      <th scope="col" class="table-success"><div class="text-center">得られるポイント</div></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="left">★</td>
      <td align="end">（1.0）</td>
      <td width="45%">1,000ポイント</td>
    </tr>
    <tr>
      <td align="left">★★</td>
      <td align="end">（1.1～2.0）</td>
      <td>1,500ポイント</td>
    </tr>
    <tr>
      <td align="left">★★★</td>
      <td  align="end">（2.1～3.0）</td>
      <td>2,000ポイント</td>
    </tr>
    <tr>
      <td  align="left">★★★★</td>
      <td align="end">（3.1～4.0）</td>
      <td>2,500ポイント</td>
    </tr>
    <tr>
      <td align="left">★★★★★</td>
      <td align="end">（4.1～5.0）</td>
      <td>3,000ポイント</td>
    </tr>
  </tbody>
</table></div>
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