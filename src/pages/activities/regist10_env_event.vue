<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">環境イベントへの参加</div>
		  
    <section style="margin: 16px">
        <ul>
            <li>下の「QRコードを読み取る」を押すとカメラが起動します。</li>
            <li>カメラで環境イベント会場のQRコードを読み取ると、1回につき{{pointPerTime}}Pを獲得することができます（1種類のイベントにつき1回まで）。</li>
            <li v-show="content" class="text-danger">{{content}}</li>
            <li>毎年、4月から翌年の3月までの間に、最大12種類のイベントでポイントを獲得することができます。</li>
        </ul>
    </section>
    <section v-show="countOver">
        <div style="margin:5px 10px">
            <div class="text-danger">
                今年度はすでに12回の登録が完了しております。<br>
                来年度の参加をお待ちしております。
            </div>
        </div>
    </section>
    <section v-show="start&&!countOver">
        <div class="border" style="width:80%">
            <div style="color:red" align="center">{{result}}</div>
            <v-ons-button class="btn_style" @click="readBarcode()">QRコードを読み取る</v-ons-button>
        </div>
        
        <div v-show="this.test" style="color:red" align="center">QR結果：{{message}}</div>
        <div v-show="this.test" style="color:red" align="center">位置情報：{{message2}}</div>



        <div style="margin:5px 10px">
            <div class="activity_atten_text">
                注 ： ポイントを獲得する際は、カメラの利用及びGPS（位置情報確認機能）の利用を許可してください。カメラの利用及びGPSの利用を許可しない場合、ポイントが加算されません。<br>
                また、電波状況が悪い場合、正確な位置が取得できない場合がありますので、電波状況の良い場所でお試しください。
            </div>
        </div>
    </section>
    <section v-show="end">
        <div class="border" style="width:80%">
            <div class="text-primary" align="center">{{result}}</div>
        </div>
    </section>
    <section>
        <div align="center">
            <v-ons-button class="btn_style" @click="pageStack.pop()">取り組み一覧へ戻る</v-ons-button>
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
        message:'',
        message2:'',
        latitude:'',
        longitude:'',
        detected_text:'',
        detected_format:'',

        start:true,
        end:false,

        param:[],             //Axios用
        headers:[],
        result:'',           //Axios用
        config:[],          //Axios用

        pointPerTime:100,
        content:'',
        countOver:false,

        

    }

  },
    computed: {


    },
	methods: {
      getInitData: function(){
          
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
        //console.log(JSON.stringify(this.param))
        //console.log('%j', this.param)
        axios.post(this.$baseUrl + '/api/activities/envevent_qr/getsettings', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.result = '取得完了'
                // alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.getData))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                
                this.getData = response.data
                //console.log('getData:' + JSON.stringify(this.getData))
                //console.log('getData:' + '%o', this.getData);
                //alert(this.getData.listString)
                //alert(this.getData.current_times)
                //alert(this.getData.stdFamilyData[0].energy_consum)

                this.pointPerTime = this.getData.pointPerTime
                this.content = this.getData.content
                this.countOver = this.getData.countOver
            
            }else{
                alert('OK:' + response.status)
                this.message="認証エラーが発生しました。"
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.result = '取得エラー'
            console.log('error:' + error)
            alert('error_getlist:' + error)
        }.bind(this))
      },
      readBarcode: function(){
          this.message = '読み取り開始'
          monaca.BarcodeScanner.scan((result) => {
                if (result.cancelled) {
                // scan cancelled
                this.message = 'キャンセルされました。'
                } else {
                // scan
                this.detected_text = result.data.text
                this.detected_format = result.data.format
                this.message = this.detected_text + '：' + this.detected_format

                //位置情報取得
                this.message2 = '位置情報読み取り開始'
                navigator.geolocation.getCurrentPosition(this.onSuccess, this.onError, { enableHighAccuracy: true });
                }
            }, (error) => {
                // permission error
                this.message = error;
            }, {
                "oneShot" : true,
                "timeoutPrompt" : {
                "show" : true,
                "timeout" : 5,
                "prompt" : "Not detected"
                }
            });

      },

        // 現在地取得に成功した場合の処理
        onSuccess: function (position){
            // 緯度取得
            this.latitude = position.coords.latitude;
            // 経度取得
            this.longitude = position.coords.longitude;
            // 表示
            this.message2 = '緯度：' + this.latitude + '｜' +' 経度:' + this.longitude

            //サーバー送信
            this.registQr()
        },
        
        // 現在地取得に失敗した場合の処理
        onError: function(error){
            this.message2 = error.message
        },


        //QRデータのサーバー送信
        registQr: function(){
          
          this.result = '送信中'
          //alert('data3:')


        this.config = {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type':'application/json;charset=utf-8;' ,
            }
        },
        //パラメーターの設定
        this.param = {
            'email': localStorage.getItem('email'),
            'app_token': localStorage.getItem('app_token'),
            'act_id': 10,
            'latitude': this.latitude,
            'longitude': this.longitude,
            'qrdata': this.detected_text,
        }
        axios.post(this.$baseUrl + '/api/activities/envevent_qr', this.param,this.config)
        .then(function(response){
            if(response.data.status == 200){
                //alert('OK:' + response.data.status)
                this.result = '登録が完了しました。'
                // alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                this.start = false
                this.end = true
                

            }else{
                //alert('OK:' + response.data.error)
                if(response.data.error == 1 ) {
                    this.result="会員登録が確認できませんでした。"
                }else if(response.data.error == 2){
                    this.result="この環境イベントは、現在実施しておりません。"
                }else if(response.data.error == 3){
                    this.result="位置情報が正しくありません。"
                }else if(response.data.error == 4){
                    this.result="このイベントはすでに登録済みです。"
                }else if(response.data.error == 5){
                    this.result="正しいQRコードではありません。"
                }else if(response.data.error == 6){
                    this.result="今年度は、12回の登録が完了しています。来年度の参加をお待ちしております。"
                }else{
                    this.result="登録エラーが発生しました。"
                }
                
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.result = '取得エラー'
            console.log('error:' + error)
            alert('error_getlist:' + error)
        }.bind(this))
      },


	},
    mounted() {

        this.getInitData();
        
        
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
