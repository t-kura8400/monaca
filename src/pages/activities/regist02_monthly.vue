<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">マンスリーチェック</div>
		  
    <section style="margin: 16px">
        <ul>
            <li>その月に取り組んだ項目にチェックを入れてください。</li>
            <li>1項目につき{{montlyPointOnecheck}}Pを獲得することができます。</li>
            <li v-show="content" class="text-danger">{{content}}</li>
        </ul>
    </section>
    <section v-show="inputFlag">
        <div class="border" style="width:80%">
            マンスリーチェックは、毎月20日から入力できるようになります。
        </div>
    </section>
    <section>
        <div class="border" style="width:80%">
            今月のポイント＝{{monthlyPoint}}P
        </div>
        <div style="color:red" align="center">{{result}}</div>
          <form name="monthly" method="post" action="">
          <table class="perform">
            <thead>
              <tr>
                <th scope="col" colspan="4" class="border-primary text-center position-relative"><div class="text-center text-primary fs-4">今月の省エネ2項目</div>
                <div class="position-absolute bottom-0 end-0 fs-6">{{Number(month)}}月</div>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td rowspan="2" class="text-primary text-center fw-bold align-middle">項目</th>
                <td rowspan="2" class="text-primary text-center fw-bold align-middle text-nowrap" style="font-size:80%">チェック</td>
                <td colspan="2" class="text-primary text-center fw-bold text-nowrap">取り組み効果</td>
              </tr>
              <tr>
                <td class="text-primary text-center fw-bold">CO<sub>2</sub>削減</td>
                <td class="text-primary text-center fw-bold">家計のお得</td>
              </tr>
              <tr v-for="(act , index) in acts" :key="act.id">
                <td><label :for="act.id">{{ act.name}}</label></th>
                <td class="text-center"><input type="checkbox" class="form-check-input" :name="act.id" v-model="act.isChecked"  @click="dailySend(act.id,act.isChecked)" :id="act.id" :disabled="inputFlag"></td>
                <td class="text-end nowrap"><label :for="act.id">{{ act.co2.toFixed(1) }}g</label></td>
                <td class="text-end nowrap"><label :for="act.id">{{ act.otoku.toLocaleString() }}円</label></td>
              </tr>
              <tr>
                <td colspan="2" class="text-primary text-center fw-bold">今月の合計</td>
                <td class="text-end nowrap">{{ sum_co2}}g</td>
                <td class="text-end nowrap">{{sum_otoku}}円</td>
              </tr>

            </tbody>
          </table>
          </form>
        <div style="margin:5px 10px">
            <div class="activity_atten_text">
                注1：チェックボックスは、その月の20日以降に表示されます。取り組んだ後にチェックを入れてください。
              </div>
              <div class="activity_atten_text">
                注2：月末の午前0時（日本時間）をすぎると、その月のチェックを入れられなくなり、ポイントを獲得できなくなりますので、ご注意ください。画面を開いたまま月末の午前0時を過ぎた状態でチェックを入れるとエラーが表示される場合があります。
              </div>
              <div class="activity_atten_text">
                注3：月末の午前0時（日本時間）をすぎるまでは、その月のポイントは「TOPページ」や「ポイント獲得と交換の履歴」に反映されません。
              </div>
        </div>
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
      toastVisible: false,
      toastMessage:'',
      month:0,
//      date:'',
      
      
      param:[],             //Axios用
      headers:[],
      result:'',           //Axios用
      config:[],          //Axios用
      rcv:[],
      acts:[],
      situation:[],
      campaign:[],

      montlyPointOnecheck:10,
      content:'',
      
      
    };
  },
    computed: {
      sum_co2: function() {
        //return this.acts.reduce((sum, acts) => sum + acts.co2 * 1 , 0).toFixed(1);
        return this.acts.filter( x => x.isChecked).reduce((sum, acts) => sum + acts.co2 * 1 , 0).toFixed(1);
      },
      sum_otoku: function() {
        return this.acts.filter( x => x.isChecked).reduce((sum, acts) => sum + acts.otoku * 1, 0).toLocaleString(0);
      },
      monthlyPoint: function() {
        return this.acts.filter( x => x.isChecked).length * this.montlyPointOnecheck
      },
      inputFlag: function() {
         if(this.situation.day > 19){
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
                'Content-Type':'application/json;charset=utf-8;',
            }
        }
        ,
        //パラメーターの設定
        this.param = {
        'email': localStorage.getItem('email'),
        'app_token': localStorage.getItem('app_token'),
        }

        axios.post(this.$baseUrl + '/api/activities/monthly', this.param,this.config)
        .then(function(response) {
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.result = '取得完了'
                this.acts = response.data.acts
                //this.acts=[{"id":9,"name":"こたつ布団に上掛けとこたつ敷布団をあわせて使う","co2":15.9,"otoku":860,"isChecked":true},{"id":10,"name":"夏以外は冷蔵庫の設定温度を「中」や「弱」にする","co2":30.2,"otoku":1630,"isChecked":true}]
                this.situation = response.data.situation
                //this.situation={"year": 2023, "month": 1, "day": 25 }
                this.month = this.situation.month
                //this.acts = response.data.acts
                //this.situation = response.data.situation
                this.campaign = response.data.campaign
                this.montlyPointOnecheck= this.campaign.montlyPointOnecheck
                this.content= this.campaign.content
            }else{
                //alert('OK:' + response.status)
                this.message="認証エラーが発生しました。"
                console.log('response.status:' + response.status)
            }
            
            //alert('data1:' + this.acts)
        }.bind(this)).catch(function(error){
            alert('error9:'+ error)
            this.result = '通信エラーが発生しました。トップへ戻り、画面を下に引いて更新してください。'
        }.bind(this));
      },


	  submit: function(){
        $('form[name=monthly]')[0].submit(); //サーバーに送信
			},
      backToTop: function(){
        location.href = '/home/'
      },
      backToActivities: function(){
        location.href = '/home/activities/all'
      },
      dailySend: function(id,isChecked) {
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
            'Content-Type':'application/json;charset=utf-8;'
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
        axios.post(this.$baseUrl + '/api/activities/monthly/setCheck',this.param,this.config)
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
        }.bind(this))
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
