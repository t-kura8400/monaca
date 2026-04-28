<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">デイリーチェック</div>
		  
    <section style="margin: 16px">
        <ul>
            <li>その日に取り組んだ項目にチェックを入れてください。</li>
            <li>1項目につき{{dailyPointOneday}}Pを獲得することができます（1カ月間のポイントの上限は{{dailyPointOneday * maxMagnification}}Pです）。</li>
            <li v-show="content" class="text-danger">{{content}}</li>
        </ul>
    </section>
    <section>
        <div class="border" style="width:80%; margin-bottom:7px;" v-show="inputFlag">
            デイリーチェックは、毎日{{startHH}}時から入力できるようになります。
        </div>
        <div class="border" style="width:80%">
            今月の累積ポイント＝{{currentPoint}}P
        </div>
        <div style="color:red" align="center">{{result}}</div>
        <div align="center" class="text-primary" style="font-weight:bold; margin:20px auto; border-bottom:1px solid #0B8886; padding5px;width:95%">
            今月の省エネ5項目<br>
            《{{Number(situation.month)}}月{{Number(situation.day)}}日》
        </div>

        <table class="perform">
            <tr>
                <td rowspan="2" class="text-primary text-center fw-bold text-center">項目</th>
                <td rowspan="2" class="text-primary text-center fw-bold text-center" style="font-size:80%">チェック</td>
                <td colspan="2" class="text-primary text-center fw-bold">取り組み効果</td>
              </tr>
              <tr>
                <td class="text-primary text-center fw-bold">CO<sub>2</sub>削減</td>
                <td class="text-primary text-center fw-bold">家計のお得</td>
              </tr>
              <tr v-for="(act , index) in acts" :key="act.id">
                <td><label :for="act.id">{{ act.name}}</label></th>
                <td class="text-center"><input type="checkbox" :name="act.id" v-model="act.isChecked"  @click="dailySend(act.id,act.isChecked)" :id="act.id" :disabled="inputFlag || inputTimeLag"></td>
                <td class="text-end"><label :for="act.id">{{ act.co2.toFixed(1) }}g</label></td>
                <td class="text-end nowrap"><label :for="act.id">{{ act.otoku.toLocaleString() }}円</label></td>
              </tr>
              <tr>
                <td colspan="2" class="text-primary text-center fw-bold">今日の合計</td>
                <td class="text-end nowrap">{{ sum_co2 }}g</td>
                <td class="text-end nowrap">{{ sum_otoku }}円</td>
              </tr>
              <tr>
                <td colspan="2" class="text-primary text-center fw-bold">今月の累積</td>
                <td class="text-end nowrap">{{ currentSumMonthCo2 }}g</td>
                <td class="text-end nowrap">{{ currentSumMonthOtoku }}円</td>
              </tr>

        </table>
        <div style="margin:5px 10px">
            <div class="activity_atten_text">
                注1：午前0時（日本時間）をすぎると、その日のチェックを入れられなくなり、ポイントを獲得できなくなりますので、ご注意ください。画面を開いたまま午前0時を過ぎた状態でチェックを入れるとエラーが表示される場合があります。
            </div>
            <div class="activity_atten_text">
                注2：午前0時（日本時間）をすぎるまでは、その日のポイントは「TOPページ」や 「ポイント獲得と交換の履歴」に反映されません。
            </div>
            <div class="activity_atten_text">
                注3：1カ月のポイントが50Pを超えると、それ以降のポイントは加算されなくなりますが、CO<sub>2</sub>削減と家計のお得は引き続き加算されますので、是非取り組みを継続してみてください。
            </div>
        </div>
        <div align="center">
            <v-ons-button class="btn_style" @click="pageStack.pop()">取り組み一覧へ戻る</v-ons-button>
        </div>

        <div class="border" style="width:90%">
            <div class="page-title">コラム　～再生可能エネルギー100%電気について～</div>
            <div class="text-start">
                　家庭の電気を「<a href="javascript:void(0);" @click="openSafari('/home/activities/expl/exp07_app',true)">再生可能エネルギー100%電気</a>」に切り替えている場合、省エネ行動をしてチェックを入れても「CO<sub>2</sub>削減」の欄が「0g」から変わらない項目があります。<br>
                　これは「<a href="javascript:void(0);" @click="openSafari('/home/activities/expl/exp07_app',true)">再生可能エネルギー100%電気</a>」の場合、電気を生み出す際に天然ガスや石炭、石油等を燃やすことがなく、CO<sub>2</sub>が排出されないためです。つまり、電気をたくさん使用しても少なく使用してもCO<sub>2</sub>排出量が変わらないため、「CO<sub>2</sub>削減」の欄が「0g」から変わらないということです。<br>
                　では、家庭の電気を「<a href="javascript:void(0);" @click="openSafari('/home/activities/expl/exp07_app',true)">再生可能エネルギー100%電気</a>」に切り替えていれば、いくらでも電気を使用して良いのでしょうか？<br>
                　答えは「いいえ」です。中央区は、2050年までにCO<sub>2</sub>の排出量を実質ゼロにすることを目指しています。これを実現させるためには、将来、区民が使用する電気をすべて自宅の太陽光発電設備で発電した電気や、区外から供給する「<a href="javascript:void(0);" @click="openSafari('/home/activities/expl/exp07_app',true)">再生可能エネルギー100%電気</a>」で賄う必要があります。このような電気を生み出す太陽光発電設備や風力発電設備を設置できる土地にも限りがあるため、「<a href="javascript:void(0);" @click="openSafari('/home/activities/expl/exp07_app',true)"再生可能エネルギー100%電気</a>」に切り替えたとしても、全員が節電に取り組んでいく必要があるのです。
            </div>

            <v-ons-row style="margin:20px auto">
                <v-ons-col class="col-12 col-lg-6 text-center"><img src="../../assets/activities/recycle100_01.jpg" class="img-fluid" style="max-width:120px"></v-ons-col>
                <v-ons-col class="col-12 col-lg-6 text-center"><img src="../../assets/activities/recycle100_02.jpg" class="img-fluid" style="max-width:120px"></v-ons-col>
            </v-ons-row>

        </div>

    </section>
    <v-ons-toast modifier="toastGreen" :visible.sync="toastVisible" animation="ascend">
      {{toastMessage}}
      <button @click="toastVisible = false">ok</button>
    </v-ons-toast>
  </v-ons-page>
</template>

<script>
import { ValidationObserver, ValidationProvider, extend, localize } from 'vee-validate';
import { required, email, length, regex, numeric, max, min, max_value, min_value, required_if, confirmed } from 'vee-validate/dist/rules';


export default {
  props: ['pageStack'],

    data() {
    return {
      monthlyTotal: 0,//{{ $points_daily }}
      act1: '',
      act2: '',
      act3: '',
      act4: '',
      act5: '',
      act6: '',
      act7: '',
      act8: '',
      act9: '',
      act10: '',
      act11: '',
      act12: '',
      act13: '',
      act14: '',
      act15: '',
      actselect:[],
      sum_month_co2: 0,//{{ $sum_monthly_co2 }}
      sum_month_otoku: 0,//{{ $sum_monthly_otoku }}
      toastVisible: false,
      toastMessage:'',
//      date:'',
      
      
      param:[],             //Axios用
      headers:[],
      result:'',           //Axios用
      config:[],          //Axios用
      rcv:[],
      acts:[],
      situation:[],
      campaign:[],

      dailyPointOneday:1,
      maxMagnification:50,
      content:'',
      startHH:'',
      cHour:'',
      inputTimeLag:false,

      
    //   acts:[
    //     {"id":16,"name":"ドライヤーの使用時間を1日1分間減らす","CO<sub>2</sub>":9.8,"otoku":0.5,"isChecked":true},
    //     {"id":20,"name":"トイレを使わない時は、電気便座のふたを閉める","CO<sub>2</sub>":46.8,"otoku":2.5,"isChecked":false},
    //     {"id":21,"name":"歯磨き中、水を流しっぱなしにしない","CO<sub>2</sub>":7.1,"otoku":2.4,"isChecked":false},
    //     {"id":24,"name":"エアコン（暖房）を使用する際の室温は20℃を目安にする","CO<sub>2</sub>":153.6,"otoku":8.3,"isChecked":false},
    //     {"id":26,"name":"電気カーペットの設定温度は「強」から「中」にする","CO<sub>2</sub>":538.2,"otoku":29.2,"isChecked":false},
    //  ],
      
      //acts:{!! $daily_act !!},

      
    };
  },
    computed: {
      sum_co2: function() {
        //return this.acts.reduce((sum, acts) => sum + acts.cp2 * 1 , 0).toFixed(1);
        return this.acts.filter( x => x.isChecked).reduce((sum, acts) => sum + acts.co2 * 1 , 0).toFixed(1);
      },
      sum_otoku: function() {
        return this.acts.filter( x => x.isChecked).reduce((sum, acts) => sum + acts.otoku * 1, 0).toFixed(1);
      },
      currentPoint: function() {
        let result
        // if(this.acts.filter( x => x.isChecked).length > 0) {
        //   result = this.monthlyTotal + 5
        // }else{
        //   result = this.monthlyTotal
        // }
        result = this.monthlyTotal + this.acts.filter( x => x.isChecked).length * this.dailyPointOneday
        if(result > (this.dailyPointOneday * this.maxMagnification)){
          result = (this.dailyPointOneday * this.maxMagnification)
        }
        return result
      },
      currentSumMonthCo2: function() {
        let rtn = (Number(this.sum_month_co2) + Number(this.sum_co2)).toFixed(1)
        return Number(rtn).toLocaleString();
      },
      currentSumMonthOtoku: function() {
        let rtn = (Number(this.sum_month_otoku) + Number(this.sum_otoku)).toFixed(1)
        return Number(rtn).toLocaleString();
      },
      inputFlag: function() {// added on 2024-05-28
         if(Number(this.cHour) >= Number(this.startHH)){
           return false;
         }else{
           return true;
         }
      },

    },
	methods: {
      closeToast: function(){
          this.toastVisible = false
      },
      getList: function(){
          
          //this.result = '取得中'
          //alert('data3:')


        this.config = {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type':'application/json;charset=utf-8;' ,
            }
        }
            ,
            //パラメーターの設定
        this.param = {
        'email': localStorage.getItem('email'),
        'app_token': localStorage.getItem('app_token'),
        }
        axios.post(this.$baseUrl + '/api/activities/daily', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.result = '取得完了'
                // alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                
                this.acts = response.data.acts
                //console.log('acts:' + this.acts)
                this.situation = response.data.situation
                //console.log('acts:' + JSON.stringify(this.acts))
                //console.log('situation:' + JSON.stringify(this.situation))

                // alert('Point2:' + this.situation.points_daily)
                this.monthlyTotal = this.situation.points_daily
                this.sum_month_co2 = this.situation.sum_monthly_co2
                this.sum_month_otoku= this.situation.sum_monthly_otoku
                this.startHH= this.situation.startHH
                this.cHour= this.situation.cHour

                this.campaign = response.data.campaign
                this.dailyPointOneday= this.campaign.dailyPointOneday
                this.maxMagnification= this.campaign.maxMagnification
                this.content= this.campaign.content
                
            }else{
                //alert('OK:' + response.status)
                this.message="認証エラーが発生しました。"
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.result = '通信エラーが発生しました。トップへ戻り、画面を下に引いて更新してください。'
            console.log('error:' + error)
            //alert('error_getlist:' + error)
        }.bind(this))
      },


	  submit: function(){
        $('form[name=daily]')[0].submit(); //サーバーに送信
			},
      backToTop: function(){
        location.href = '/home/'
      },
      backToActivities: function(){
        location.href = '/home/activities/all'
      },
      dailySend: function(id,isChecked) {
        this.inputTimeLag = true;
        console.log('id:' + id);
        console.log('isChecked:' + !isChecked);
        //this.result = '送信準備中'
        this.toastMessage = '送信準備中'
        this.toastVisible = true
        setTimeout(this.closeToast,2000);

        //Axiosを使ったAJAX
        //リクエスト時のオプションの定義
        this.config = {
          headers:{
            'X-Requested-With': 'XMLHttpRequest',
            'Content-Type':'application/json;charset=utf-8;' // {{-- ここはJSONをしていしてね --}}
          },
        }

        this.param = {
            'id':id,
            'status':!isChecked,
            'email': localStorage.getItem('email'),
            'app_token': localStorage.getItem('app_token'),
            'target_date':this.situation.year + '-' + this.situation.month + '-' + this.situation.day,
        }

        //this.result = '送信中'
        this.toastMessage = '送信中'
        this.toastVisible = true
        setTimeout(this.closeToast,2000);
        //Ajaxリクエスト
        /*
        Axiosはプロミスベースのモジュールなので
        .thenや.catchを使う。
        .then((res => {}))の内側ではスコープが違うので
        Vueでバインドされた値をthisでは取れない
        */
        axios.post(this.$baseUrl + '/api/activities/daily/setCheck',this.param,this.config)
        .then(function(res){
          if(res.data.status == true){
            //this.toast_disp = true
            //this.result = '送信完了'
            this.toastMessage = '送信完了'
            this.toastVisible = true
            setTimeout(this.closeToast,2000);
            //$('#result_status').toast('show');
          }else{
            //this.toast_disp = true
            //this.result = '送信エラー'
            this.toastMessage = '送信エラー'
            this.toastVisible = true
            setTimeout(this.closeToast,2000);
            //$('#result_status').show();
            console.log('data:' + JSON.stringify(res.data))
          }
          
          //this.result = res.data
          //console.log('res1:' + JSON.stringify(res))
          console.log('res1:' +'%o', res)
          this.inputTimeLag = false;
        }.bind(this))
//        .catch(function(res){
//          //vueにバインドされている値を書き換えると表示に反映される
//          this.result = 'エラー2'
//          this.result = res.message
//          console.log(this.result)
//          console.log('res2:' + res)
//        })
        .catch(function(error){
          //エラーの場合は、エラー画面へ遷移
          //location.href = './senderror';
          //this.toast_disp = true
          //this.result = '通信エラー'
          this.toastMessage = '通信エラー'
          this.toastVisible = true
          setTimeout(this.closeToast,2000);
          //$('#result_status').show();
          this.result = error.message
          console.log(this.result)
          //console.log('res2:' + res)
          this.inputTimeLag = false;
        }.bind(this))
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


		},
      mounted() {
        this.getList();

        
		},

}
</script>

<style scoped>
    table.perform {
        width:100%;
        margin: 10px auto;
        padding: 0 10px;
    }

    table.perform td {
        border-bottom:1px solid #0B8886;
        padding: 5px;
    }



</style>
