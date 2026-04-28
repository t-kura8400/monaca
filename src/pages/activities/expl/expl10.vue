<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">環境イベントへの参加</div>
    <section style="margin: 16px">
        <div>
        <div class="indent">中央区では、様々な環境イベントを開催しています。これらのイベントに参加することで、楽しみながら環境に関する知識や情報を得ることができます。</div>
        <div class="indent">会場に設置している「中央エコアクト」専用QRコードを、ご自身のスマートフォンで読み取ることで、1回につき100Pを獲得することができます。是非、ご家族やお友達を誘ってご参加ください。</div>        
      </div>
      
     <div>
        <div class="text-center mt-4 mb-2" style="font-size: 80%; margin-top:20px">ポイントを獲得できる環境イベント</div>
		  
       <table class="table table-bordered border-Secondary" style="font-size: 90%">
        <thead>
          <tr>
            <th width="29%" scope="col" class="table-success"><div class="text-center">イベント名</div></th>
            <th width="71%" scope="col" class="table-success"><div class="text-center">概　要</div></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row"><a href="javascript:void(0);" @click="openSafari('https://www.city.chuo.lg.jp/smph/kurasi/gomi/event/ekomaturi.html', false)" style="word-wrap: break-word;">エコまつり</a><br><img src="../../../assets/activities/exp10_01.jpg" class="mx-3" width="80%"></th>
            <td>地球温暖化や自然保護、リサイクル、ごみの減量など様々な環境問題について、子どもから大人まで楽しみながら学ぶことができるイベントです。<br>
      毎年、環境月間である6月に開催しています。
      </td>
          </tr>
          <tr>
            <th scope="row"><a href="javascript:void(0);" @click="openSafari('https://ckhnet.web.fc2.com/', false)" style="word-wrap: break-word;">子どもとためす環境まつり</a><br>
<img src="../../../assets/activities/exp10_02.jpg" class="mx-3" width="80%"></th>
            <td>子どもから大人まで誰でも楽しみながら、環境について体験学習できるイベントです。<br>
              毎年、10月に中央区内の小学校で開催しています。</td>
          </tr>
          <tr>
            <th scope="row"><a href="javascript:void(0);" @click="openSafari('https://eic-chuo.jp/', false)" style="word-wrap: break-word;">環境情報センター</a>の各種イベント</th>
            <td>「環境情報センター」（京橋三丁目）では、定期的に様々な講座・イベントなどを開催しています。</td>
          </tr>
        </tbody>
      </table>
        <div class="indent-6th" style="font-size: 80%">注：各種イベントは、感染症の流行状況や天候の状況などにより、中止になる場合があります。<br>
        また、ポイントを獲得できる環境イベントは、変更になる場合があります。
        </div>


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