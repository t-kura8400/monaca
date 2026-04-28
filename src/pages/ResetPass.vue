<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <ValidationObserver v-slot="ObserverProps">
    <form name="regist">
    <p class="plane-text">
        <ul v-show="!comp">
            <li>登録時のメールアドレスを入力してください。</li>
            <li>登録時のメールアドレスと一致した場合、このメールアドレス宛にパスワード再設定用のメールをお送りします。</li>
            <li>メール内に記載したURLにアクセスしていただき、パスワードの再設定をお願いします。</li>
            <li>パスワードの再設定画面は、ブラウザ上でご入力をお願いします。</li>
        </ul>
        <ul v-show="comp">
            <li>パスワード再設定メールの送信が完了しました。</li>
            <li>メール内に記載したURLにアクセスしていただき、パスワードの再設定をお願いします。</li>
        </ul>
    </p>
    <div v-if="!comp" class="plane-text" style="background-color:#FFF; padding:10px">
        <p>
            <ValidationProvider name="メールアドレス" :rules="{ required:true, email:true }" v-slot="ProviderProps" vid="email">
                ■メールアドレス<br>
                <input type="email" id="email" v-model="email" class="input-text">
                <div class="alert-text">{{ ProviderProps.errors[0] }}</div>
            </ValidationProvider>
        </p>

        <section style="text-align: center">{{ ObserverProps.invalid }}
            <div v-show="ObserverProps.invalid" class="alert-text">未入力または入力内容に不備のある項目があります。</div>
            <p class="alert-text text-center">{{result_message}}</p>
            <button type="button" class="btn-eco-color" :disabled="ObserverProps.invalid" @click="showModal">再設定メールを送る</button>
        </section>
    </div>
    <div v-if="comp">
        <section style="text-align: center">
        <v-ons-button v-for="btn of goTops" :key="btn.label" class="btn_style" @click="push(btn.component, btn.label)">{{btn.label}}</v-ons-button>
    </section>
    </div>
    </form>
    </ValidationObserver>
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
        email:'',
        password:'',
        password2:'',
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
  
  
  
    //以下、パスワード変更用
      $('#passwordNow').change(function() {
          if ($(this).prop('checked')) {
              $('#cur_password').attr('type', 'text');
          } else {
              $('#cur_password').attr('type', 'password');
          }
      });
  
      $('#passwordNew').change(function() {
          if ($(this).prop('checked')) {
              $('#new_password').attr('type', 'text');
          } else {
              $('#new_password').attr('type', 'password');
          }
      });
  
      $('#passwordNew2').change(function() {
          if ($(this).prop('checked')) {
              $('#new_password2').attr('type', 'text');
          } else {
              $('#new_password2').attr('type', 'password');
          }
      });

  
  
    });
    
    
  },

  methods: {
    showModal() {
        this.$ons.notification.confirm('パスワードの再設定メールをお送りします。<br>よろしいですか？')
        .then((response) => {
            if (response) {
                //alert('パスワード再設定処理開始')
                this.sendEmail()

            }else{
                //キャンセル
                alert('キャンセルしました。')
            }
        });

        
    },

    sendEmail: function(){
        //this.result_message = '送信準備中'

        this.config = {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type':'application/json;charset=utf-8;' ,
            }
        }
        ,
        //パラメーターの設定
        this.param = {
        'email': this.email,
        }
        axios.post(this.$baseUrl + '/forgot-password', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.result_message = '取得完了'
                //alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                if(response.data.status !== false){
                    this.comp = true
                }else if(response.data.error){
                    this.result_message = response.data.error
                }else{
                    this.result_message = "認証エラーが発生しました。"
                }

                //console.log('acts:' + this.acts)

            }else{
                alert('OK2:' + response.status)
                this.result_message="通信エラーが発生しました。"
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.result_message = '通信エラー'
            console.log('error:' + error)
            console.log('response.data:' + JSON.stringify(response.data))
            alert('error_getlist:' + error)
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

</style>
