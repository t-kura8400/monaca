<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">友達の招待</div>
		  
    <section>
        <ul>
            <li>友達を「中央エコアクト」に誘ってポイントを獲得してください（中央区にお住いの友達のみが対象となります） 。</li>
            <li>以下のフォームから招待用URLを作成し、そのURLにアクセスした友達が登録を完了した後にポイントを獲得することができます。</li>
            <li>友達1人が参加登録するごとに{{pointPerMan}}Pを獲得することができます（友達にも{{pointPerMan}}Pが加算されます）。</li>
            <li v-show="content" class="text-danger">{{content}}</li>
            <li>ポイント獲得の対象となるのは、毎年、4月から翌年の3月までの間に2人までです。</li>
        </ul>
    </section>
    <section v-show="inputArea">
        <div style="color:red" align="center">{{message}}</div>
        <div>
          <ValidationObserver v-slot="ObserverProps">
          <form name="hinohara" method="post">
            <div class="mb-2"><span>■友達のお名前</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list>
                <v-ons-list-item>
              <span>姓：</span>
              <ValidationProvider name="友達のお名前（姓）" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="sirname">
                  <v-ons-input type="text" name="sirname" v-model="sirname" class="form-control" aria-label="姓" required></v-ons-input>
              </ValidationProvider>
              </v-ons-list-item>
              <v-ons-list-item>
              <span>名：</span>
              <ValidationProvider name="友達のお名前（名）" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="firstname">
                  <v-ons-input type="text" name="firstname" v-model="firstname" class="form-control" aria-label="名" required></v-ons-input>
              </ValidationProvider>
              </v-ons-list-item>
            </v-ons-list>
            <div class="alert-text">{{ ObserverProps.errors.sirname | errmessage }}</div>
            <div class="alert-text">{{ ObserverProps.errors.firstname | errmessage }}</div>
            
            <div class="mb-2"><span>■友達の同意確認</span><span class="alert-text-dark">【必須】</span></div>
            <ValidationProvider name="同意確認" :rules="{ required: { allowFalse: false } }" v-slot="ProviderProps" vid="checkedAgrees">
            <v-ons-list>
                <v-ons-list-item v-for="(agree, $index) in agrees" :key="agree" tappable>
                <label class="left">
                    <v-ons-checkbox
                    :input-id="'checkbox-' + $index"
                    :value="on"
                    v-model="checkedAgrees"
                    >
                    </v-ons-checkbox>
                </label>
                <label class="center" :for="'checkbox-' + $index">
                    {{ agree }}
                </label>
                </v-ons-list-item>
            </v-ons-list>
            </ValidationProvider>
            <div v-show="ObserverProps.invalid" class="alert-text text-center">未入力または入力内容に不備のある項目があります。</div>

            <div class="text-center" style="margin-bottom:60px">
                <v-ons-button class="btn_style" :disabled="ObserverProps.invalid" @click="showModal">申請する</v-ons-button>
            </div>
            
            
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
        <h4 class="text-center text-primary fw-bold">友達の招待の申請を受け付けました。</h4>
        <p>「{{sirname}} {{firstname}}」さん用の招待用URLを作成しました。</p>

        <!-- <div style="fw-bold; background-color:#b6ff9d; padding:5px;word-break:    break-all;">{{url}}</div> -->
        <textarea style="fw-bold; background-color:#b6ff9d; padding:5px;word-break:    break-all; font-size:16px; width:95%; height:80px;">{{url}}</textarea>
        <div align="center">
            <v-ons-button class="btn_style" @click="copyClipboard">クリックボードへ保存</v-ons-button>
        </div>

        <ul>
            <li>作成されたURLをメールやSNSを利用して「{{sirname}} {{firstname}}」さんに送信してください。なお、このURLは「{{sirname}} {{firstname}}」さん専用となりますので、不特定多数が目にするSNS等には投稿しないでください。</li>
            <li>友達の登録が完了したあと、友達とあなたに500Pずつが加算されます。</li>
            <li>この招待用URLの有効期限は1週間です。1週間が経過してしまった場合は、再度友達の招待の申請をお願いします。</li>
            <li>有効期限は{{duetime}}（日本時間）までです。</li>
        </ul>

    </section>

    <section v-show="errorMessage">
        <div class="alert_box">今年度の友達の招待はすでに２名の枠を使用済みです。<br>
            また、来年度のご招待をお願いいたします。</div>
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
        errorMessage:false,
        message:'',
        regNum:0,
        sirname : '',//{{ old("name1",$name1) }}
        firstname : '',//{{ old("name2",$name2) }}
        p_date : '',//{{ old("p_date",$p_date) }}
        p_number : '',//{{ old("p_number",$p_number) }}

        url:this.$baseUrl + '/friends?id=xxx',
        duetime:'',

        agrees: ['同意を得ている'],
        checkedAgrees: [''],

        pointPerMan:300,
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

      getRegNum: function(){
          
        //this.message = '取得中'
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
        }
        axios.post(this.$baseUrl + '/api/activities/friends', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.message = '取得完了'
                // alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                
                this.pointPerMan = response.data.pointPerMan
                this.content = response.data.content

                this.regNum = response.data.max_invitations
                if(this.regNum >= 2){
                    this.inputArea = false
                    this.errorMessage=true
                }

            }else{
                //alert('OK:' + response.status)
                this.message="認証エラーが発生しました。"
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.result = '取得エラー'
            console.log('error:' + error)
            //alert('error_getlist:' + error)
        }.bind(this))
      },


      regFriends: function(){
        this.message = '送信中'
        //this.modalVisible = false
        //alert('checkedAgrees:' + this.checkedAgrees)
        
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
        'firstname': this.firstname,
        'sirname': this.sirname,
        'consent_friends': this.checkedAgrees,
        }
        axios.post(this.$baseUrl + '/api/activities/friends/setCheck', this.param,this.config)
        .then(function(response){
            if(response.status == 200 && response.data.status !== false){
                //alert('OK:' + response.status)
                this.message = '登録完了'
                // alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))

                this.sirname = response.data.sirname
                this.firstname = response.data.firstname
                this.url = response.data.url
                this.duetime = response.data.due

                this.inputArea=false
                this.compArea=true

            }else if(response.data.error == 1){
                //バリデーションエラー
                this.message="入力内容に不備があります。"
            }else if(response.data.error == 2){
                //すでに2名が登録済み
                this.inputArea = false
                this.errorMessage=true
            }else{
                //alert('OK:' + response.status)
                this.message="認証エラーが発生しました。"
                console.log('response.status:' + response.status)
            }
            
        }.bind(this))
        .catch(function(error){
            this.message = '通信エラーが発生しました。'
            console.log('error:' + error)
            //alert('error_getlist:' + error)
        }.bind(this))
      },

      showModal() {
          this.$ons.notification.confirm('入力いただいた内容で友達の招待の申請をします。<br>よろしいですか？')
          .then((response) => {
               if (response) {
                   //alert('送信開始')
                   this.regFriends()

               }else{
                   //キャンセル
                   alert('キャンセルしました。')
               }
            });

        
      },
      copyClipboard: function() {
        if(navigator.clipboard){
            navigator.clipboard.writeText(this.url).then(
                ()=>{alert("クリップボードにコピーしました")},
                ()=>{alert("コピーできませんでした。テキストを選択してコピーしてください。")}
            );
        }else{
            alert('この機種は、クリップボード保存に対応していません。テキストを選択してコピーしてください。')
        }
      }



		},
    mounted() {
      window.$ = window.jQuery = jQuery;

      this.getRegNum();

    extend('required', {
        validate: value => value === '',
        message: '「{_field_}」は必須入力です。'
    });
    extend('required', required);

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

    div.alert_box {
        padding:15px;
        background-color:#ffe1e1;
        border-radius:10px;
        margin: 10px auto;
        width:90%;
    }



</style>
