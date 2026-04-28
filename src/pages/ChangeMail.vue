<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">メールアドレスの変更</div>
    <div v-show="!comp && this.getLoginStatus > 3">
    <section>
        <ul>
            <li>新しいメールアドレスの入力をお願いします。</li>
            <li>入力されたメールアドレス宛に、確認ページへアクセスするためのURL（アドレス）をお送りします。</li>
            <li>しばらく経ってもメールが届かない場合は、メールアドレスの入力に誤りがある可能性がありますので、恐れ入りますがもう1度入力をお願いいたします。</li>
            <li>URLの有効期間は24時間です。24時間が経過してしまった場合は、再度手続きをお願いします。</li>
            <li>確認ページ（Web）へアクセスするとメールアドレスの変更が完了します。アプリに戻って新しいメールアドレスとパスワードでログインしてください。</li>
        </ul>

    
    ■現在のメールアドレス： {{currentMail}}<br>
    </section>
    <br>
    <ValidationObserver v-slot="ObserverProps">
    <form name="regist">
    <section>
        <ValidationProvider name="新しいメールアドレス" :rules="{ required:true, email:true, emailCheck }" v-slot="ProviderProps" vid="newEmail">
            ■新しいメールアドレス<br>
            <input type="email" id="newEmail" v-model="newEmail" class="input-text">
            <div class="alert-text">{{ ProviderProps.errors[0] }}</div>
        </ValidationProvider>
    </section>

    <section style="text-align: center">
        <div v-show="ObserverProps.invalid" class="alert-text">未入力または入力内容に不備のある項目があります。</div>
        <div class="alert-text">{{message}}</div>
        <button v-for="btn of btns" :key="btn.label" type="button" class="btn-eco-color" :disabled="ObserverProps.invalid" @click="showModal">{{btn.label}}</button>
    </section>



    </form>
    </ValidationObserver>
    </div>

    <div v-show="comp && this.getLoginStatus > 3">
    <section>
    <ul>
        <li>変更の申請が完了しました。</li>
        <li>まだ変更は完了しておりません。</li>
        <li>入力されたメールアドレス宛に、確認ページへアクセスするためのURL（アドレス）をお送りしました。</li>
        <li>しばらく経ってもメールが届かない場合は、メールアドレスの入力に誤りがある可能性がありますので、恐れ入りますがもう1度入力をお願いいたします。</li>
        <li>URLの有効期間は24時間です。24時間が経過してしまった場合は、再度手続きをお願いします。</li>
        <li>確認ページ（Web）へアクセスするとメールアドレスの変更が完了します。アプリに戻って新しいメールアドレスとパスワードでログインしてください。</li>
    </ul>
    </section>
    </div>

    <div v-show="this.getLoginStatus < 4">
    <section>
    <ul>
        <li>事務局による住所の確認が完了しておりません。</li>
        <li>完了してから変更申請をお願いします。</li>
    </ul>
    </section>
    </div>

  </v-ons-page>
</template>

<script>
import { ValidationObserver, ValidationProvider, extend, localize } from 'vee-validate';
import { required, email, length, regex, numeric, max, min, max_value, min_value, required_if, confirmed } from 'vee-validate/dist/rules';
//import ja from 'vee-validate/dist/locale/ja.json';

//localize('ja', ja)
import jQuery from "jquery";

import Home from '../AppNavigator.vue';
	
export default {
  props: ['pageStack'],

  data() {
    return {
        message:'',
        currentMail:'',
        newEmail:'',
        btns: [
            {
            label: '再設定メールを送る',
            },
        ],
        comp:false,
        goTops: [
            {
            component: Home,
            label: 'TOPへ戻る',
            },
        ],

      
    };
  },
  components: {
    ValidationProvider,
    ValidationObserver,
  },

  mounted: function() {
    window.$ = window.jQuery = jQuery;

    this.currentMail = localStorage.getItem('email');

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

    extend('emailCheck', {
        validate: value => value !== this.currentMail,
        message: '「{_field_}」は現在のメールアドレスと違うメールアドレスを入力してください。'
    });

    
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
    

    
    
  },

  methods: {
      showModal() {
          this.$ons.notification.confirm('メールアドレスの変更申請を行います。<br>よろしいですか？')
          .then((response) => {
               if (response) {
                   //alert('送信開始')
                   this.sendEmail()

               }else{
                   //キャンセル
                   alert('キャンセルしました。')
               }
            });

        
      },
      sendEmail() {
        //axios でサーバーへ送信 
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
        'newEmail':this.newEmail,
        }
        axios.post(this.$baseUrl + '/api/profile/changeEmail', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.message = '取得完了'
                // alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                if(response.data.status == true){
                    //ページ表示切替
                    this.comp = true
                }else if(response.data.error == 2){
                    this.message="新しいメールアドレスはすでに登録済みです。"
                }else{
                    this.message="認証エラーが発生しました。"
                }




            }else{
                this.message="認証エラーが発生しました。"
                //alert('OK:' + response.status)
                
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.message = '通信エラー'
            console.log('error:' + error)
            //alert('error_getlist:' + error)
        }.bind(this))

        
      },


    push(page, key) {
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
  }
};
</script>

<style scoped>
.table_border {
    border-bottom: 1px solid #0B8886;
    height: 35px;
}
.table_padding{
    padding: 1px 2px;
}
</style>
