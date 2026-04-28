<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">檜原村自然体験ツアーへの参加</div>
		  
    <section>
        <ul>
            <li>檜原村自然体験ツアーに参加してポイントを獲得してください（参加後、同じ年度内（4月から翌年の3月までの間）に申請するもののみが対象となります）。</li>
            <li>1人1回につき<span v-show="content">{{pointPerMan.toLocaleString()+'Pまたは'}}</span>500Pを獲得することができます（エコアクト登録住所にお住いの家族のみが対象となります） 。</li>
            <li v-show="content" class="text-danger">{{content}}</li>
            <li>繰り返し参加した場合には、その都度申請することができます。</li>
        </ul>
    </section>
    <section v-show="inputArea">
        <div>
          <ValidationObserver v-slot="ObserverProps">
          <form name="hinohara">
            <div class="mb-2"><span>■申請者のお名前</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list>
                <v-ons-list-item>
              <span>姓：</span>
              <ValidationProvider name="申請者のお名前（姓）" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="name1">
                  <v-ons-input type="text" name="name1" v-model="name1" class="form-control" aria-label="姓"></v-ons-input>
              </ValidationProvider>
              </v-ons-list-item>
              <v-ons-list-item>
              <span>名：</span>
              <ValidationProvider name="申請者のお名前（名）" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="name2">
                  <v-ons-input type="text" name="name2" v-model="name2" class="form-control" aria-label="名"></v-ons-input>
              </ValidationProvider>
              </v-ons-list-item>
            </v-ons-list>
            <div class="alert-text">{{ ObserverProps.errors.name1 | errmessage }}</div>
            <div class="alert-text">{{ ObserverProps.errors.name2 | errmessage }}</div>
            
            <div class="mb-2"><span>■参加日/参加人数</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list>
                <v-ons-list-item>
                    <ValidationProvider name="参加日" mode="eager" :rules="{required:true,before_today:true,within_f_year:true}" v-slot="ProviderProps" vid="p_date">
                    <label for="p_date">参加日：</label>
                    <input type="date" name="p_date" v-model="p_date" id="p_date" style="width:150px;font-size:20px;">
                    <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                    </ValidationProvider>
                </v-ons-list-item>
                <v-ons-list-item>
                    <ValidationProvider name="参加人数" :rules="{required:true, numeric:true, min_value:1}" v-slot="ProviderProps" vid="p_number">
                    <label for="p_number">参加人数：</label>
                        <v-ons-input type="number" name="p_number" v-model.number="p_number" id="p_number" min="1"></v-ons-input><span>名</span>
                    <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                    </ValidationProvider>
                </v-ons-list-item>
            </v-ons-list>
            <div v-show="ObserverProps.invalid" class="alert-text text-center">未入力または入力内容に不備のある項目があります。</div>
            <div class="alert-text text-center">{{result}}</div>

            <div class="text-center" style="margin-bottom:40px">
                <v-ons-button class="btn_style" :disabled="ObserverProps.invalid" @click="showModal">申請する</v-ons-button>
            </div>
            
            
            
            <!-- Modal -->
            <v-ons-modal :visible="modalVisible" @click="modalVisible = false">
                <p style="text-align: left">
                    入力いただいた内容でポイント獲得の申請をします。<br>
                    よろしいですか？
                </p>
            </v-ons-modal>

          </form>
          </ValidationObserver>
        </div>



    </section>
    <v-ons-toast modifier="toastGreen" :visible.sync="toastVisible" animation="ascend">
      {{toastMessage}}
      <button @click="toastVisible = false">ok</button>
    </v-ons-toast>
    
    <section v-show="compArea">
        <hr>
        <h4 class="text-center text-primary fw-bold">申請を受け付けました。</h4>
        <p>入力内容と書類を中央区環境土木部環境課ゼロカーボン推進係で確認したあと、間違いがなければ最長5日程度（土日祝日を除く）でポイントが加算されます。ポイントが加算された後は通知でお知らせします。</p>

    </section>

    <div align="center">
        <v-ons-button class="btn_style" @click="pageStack.pop()">取り組み一覧へ戻る</v-ons-button>
    </div>
  </v-ons-page>
</template>

<script>
import { ValidationObserver, ValidationProvider, extend, localize } from 'vee-validate';
import { required, email, length, regex, numeric, max, min, max_value, min_value, required_if, confirmed } from 'vee-validate/dist/rules';

import jQuery from "jquery";

export default {
  props: ['pageStack'],

    data() {
    return {
        inputArea:true,
        compArea:false,
        message:'',
        name1 : '',//{{ old("name1",$name1) }}
        name2 : '',//{{ old("name2",$name2) }}
        p_date : '',//{{ old("p_date",$p_date) }}
        p_number : '',//{{ old("p_number",$p_number) }}

        modalVisible: false,
        result:'',

        pointPerMan:500,
        content:'',

    }

  },
    components: {
    ValidationProvider,
    ValidationObserver,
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
        axios.post(this.$baseUrl + '/api/activities/hinohara/getsettings', this.param,this.config)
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

                this.pointPerMan = this.getData.pointPerMan
                this.content = this.getData.content
            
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
      formSend: function() {

        //Axiosを使ったAJAX
        this.config = {
          headers:{
            'X-Requested-With': 'XMLHttpRequest',
            'Content-Type':'application/json;charset=utf-8;'
          },
        }
        this.param = {
            'email': localStorage.getItem('email'),
            'app_token': localStorage.getItem('app_token'),
            'name1':this.name1,
            'name2':this.name2,
            'p_number':this.p_number,
            'p_date':this.p_date,
        }

        //Ajaxリクエスト
        axios.post(this.$baseUrl + '/api/activities/hinohara',this.param,this.config)
        .then(function(res){
          if(res.data.status == true){
            this.inputArea = false
            this.compArea = true
          }else{
            this.result = '登録できませんでした。入力内容をご確認ください。'
          }
         
        }.bind(this))
        .catch(function(error){
          this.result = '通信エラーが発生しました。時間をおいて登録をお願いします。'
        }.bind(this))
      },

      showModal: function() {
          this.$ons.notification.confirm('入力いただいた内容でポイント獲得の申請をします。<br>よろしいですか？')
          .then((response) => {
               if (response) {
                   this.formSend()
               }else{
                   //キャンセル
                   alert('キャンセルしました。')
               }
            });

        
      },



	},
    mounted() {
      window.$ = window.jQuery = jQuery;

      this.getInitData();
      
    extend('required', {
        validate: value => value === '',
        message: '「{_field_}」は必須入力です。'
    });
    extend('required', required);

    extend('before_today', {
        message:'「{_field_}」は今日以前の日付を選択してください',
        validate(value){
        let today = new Date();
        today = new Date(today.getFullYear(), today.getMonth(), today.getDate())
        let buy_date = new Date(value);
        buy_date = new Date(buy_date.getFullYear(), buy_date.getMonth(), buy_date.getDate())
        //alert(buy_date)
        if(buy_date <= today){
            return true;
        }
        }
        
    });

    extend('within_f_year', {
         validate: 
            function (value) {
                let today = new Date();
                let pass_date = new Date(value);
                let start_date;
                if((today.getMonth() + 1) < 4 ){
                    start_date = new Date((today.getFullYear()-1),"3","1","00","00","00")
                }else if((today.getMonth() + 1) == 4 ){
                    start_date = new Date((today.getFullYear()-1),"3","1","00","00","00")
                }else{
                    start_date = new Date((today.getFullYear()-0),"3","1","00","00","00")
                }
                if(start_date.getTime() <= pass_date.getTime() || pass_date.getTime() > today.getTime() ){
                    return true;
                }else{
                    return false;
                }
            }
        ,
        message:'ご指定いただいた「{_field_}」の申請期間は終了しています。',
        
    });

    extend('email', {
        validate: 
            function (value) {
                return isMailAddress(value) 
                function isMailAddress(mailAddress) {
                    const regExp = new RegExp(/^[A-Za-z0-9]{1}[A-Za-z0-9_.-]*@{1}[A-Za-z0-9_.-]{1,}\.[A-Za-z0-9]{1,}$/);
                    return regExp.test(mailAddress);
                }
            }
        ,
        message: '「{_field_}」の形式が正しくありません。'
    });
    //extend('email', email);

    extend('confirmed', {
        params: ["confValue"],
        validate: (value, { confValue }) => {
            if (value === confValue) {
            return true;
            }
            return false;
        },
        message: '「{_field_}」が一致しません'
    });
    //extend('confirmed',confirmed);

    extend('regex_pass', {
        validate: 
            function (value) {
                return isPassword(value) 
                function isPassword(pass) {
                    const regExp = new RegExp(/^[a-zA-Z0-9.?/-]{10,100}$/);
                    return regExp.test(pass);
                }
            }
        ,
        message: '「{_field_}」は半角英数記号、10文字以上でお願いします。'
    });
    //extend('regex_pass',regex);
    
    extend('length',length);
    extend('regex',regex);
    extend('regex_hira',regex);
    extend('regex_mem_num',regex);
    extend('regex_zip1_num',regex);
    extend('regex_zip2_num',regex);
    extend('regex_chuo',regex);
    extend('numeric',numeric);
    extend('max',max);
    extend('min',min);
    extend('max_value',max_value);
    extend('min_value',min_value);
    extend('required_if',required_if);
    extend('required_if_year',required_if);
    extend('required_if_month',required_if);
    
    
    $(function() {
      $('#passwordCheck').change(function() {
          if ($(this).prop('checked')) {
              $('#password').attr('type', 'text');
          } else {
              $('#password').attr('type', 'password');
          }
      });
    
      $('#passwordCheck2').change(function() {
          if ($(this).prop('checked')) {
              $('#password2').attr('type', 'text');
          } else {
              $('#password2').attr('type', 'password');
          }
      });
  
    });
  


       

        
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
