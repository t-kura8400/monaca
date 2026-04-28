<template>
  <v-ons-page>
    <ValidationObserver v-slot="ObserverProps">
    <form name="regist">
    <p class="plane-text">
        <ul>
            <li>メールアドレスとパスワードの入力をお願いします。</li>
        </ul>
    </p>
    <div class="plane-text" style="background-color:#FFF; padding:10px">
        <p>
            <ValidationProvider name="メールアドレス" :rules="{ required:true, email:true }" v-slot="ProviderProps" vid="email">
                ■メールアドレス<br>
                <input type="email" id="email" v-model="email" class="input-text">
                <div class="alert-text">{{ ProviderProps.errors[0] }}</div>
            </ValidationProvider>
        </p>
        <p>
            <ValidationProvider name="パスワード" :rules="{ regex_pass  , required:true}" vid="password" v-slot="ProviderProps">
                ■パスワード（半角英数字記号）<br>
                <label class="passeye" style="margin-top:8px"><input type="password" id="password" name="password" v-model="password" class="input-text" required><input type="checkbox" id="passwordCheck" maxlength="100"><span class="iconEye"></span></label>
                <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
            </ValidationProvider>
        </p>
        <p>
            <v-ons-checkbox
            name="rememberPass"
            value=true
            v-model="rememberPass"
            id="PassCheck"
            >
            </v-ons-checkbox>
            <label for="PassCheck">パスワードを保存する</label>
        </p>

        <p class="alert-text" style="text-align:center;">{{message}}</p>

        <section style="text-align: center">
            <div v-show="ObserverProps.invalid" class="alert-text">未入力または入力内容に不備のある項目があります。</div>
            <button v-for="btn of btns" :key="btn.label" type="button" class="btn-eco-color" :disabled="ObserverProps.invalid" @click="push(btn.component, btn.label)">{{btn.label}}</button>
        </section>

        <section style="text-align: center; margin-top:25px;margin-bottom:180px;">
            <v-ons-button class="btn_style" @click="openSafariComm('/home/resetpassApp', false)">パスワードを忘れた方</v-ons-button>
        </section>
    </div>
    </form>
    </ValidationObserver>
  </v-ons-page>
</template>


<script>
import { ValidationObserver, ValidationProvider, extend, localize } from 'vee-validate';
import { required, email, length, regex, numeric, max, min, max_value, min_value, required_if, confirmed } from 'vee-validate/dist/rules';

import jQuery from "jquery";

//import ja from 'vee-validate/dist/locale/ja.json';

//localize('ja', ja)

import Home from '../../AppNavigator.vue';
//import ResetPass from '../ResetPass.vue';
	
export default {
  props: ['pageStack'],

  data() {
    return {
        email:'',
        password:'',
        password2:'',
        btns: [
            {
            component: Home,
            label: 'ログイン',
            },
        ],
        // resetPasses: [
        //     {
        //     component: ResetPass,
        //     label: 'パスワードを忘れた方',
        //     },
        // ],
        message:'',
        rememberPass:false,

      
    };
  },
  components: {
    ValidationProvider,
    ValidationObserver,
  },

  mounted: function() {
      // Add a rule.
    window.$ = window.jQuery = jQuery;
    if (localStorage.getItem('strEmail') !== ''){
        this.email = localStorage.getItem('strEmail');
        this.rememberPass = true;
    }else{
        this.rememberPass = false;
    }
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
    openSafariComm(url, readerMode){
        url = this.$baseUrl + url
        //console.log(url)

        SafariViewController.isAvailable(function (available) {
            if (available) {
            
            SafariViewController.show({
                    url: url,
                    hidden: false,
                    animated: false,
                    transition: 'curl',
                    enterReaderModeIfAvailable: readerMode,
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
    push(page, key) {
        if(JSON.stringify(page).indexOf('AppNavigator')>0) {
            console.log('start')
            //axios 準備
            const config = {
            headers:{
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type':'application/json;charset=utf-8;'
            }
            }
            //パラメーターの設定
            const param = {
            'email': this.email,
            'password': this.password,
            }
            //axios送信
            axios.post(this.$baseUrl + '/api/login',param,config)
            .then(function(res){
                console.log('start axios')
            this.result = res.data
            // console.log('res0:' + JSON.stringify(res.data))
            // console.log('app_token:' + this.result.app_token)
            // console.log('token_date:' + this.result.token_date)
            // console.log('role:' + this.result.role)
            if(this.result.status == true){
                localStorage.setItem('email', this.email);
                localStorage.setItem('app_token', this.result.app_token);
                localStorage.setItem('app_date', this.result.token_date);
                localStorage.setItem('role', this.result.role);
                if(this.rememberPass == true){
                    localStorage.setItem('strEmail', this.email);
                }else{
                    localStorage.setItem('strEmail', '');
                }

                this.pageStack.push({
                    extends: page,
                    onsNavigatorOptions: {
                        animation: 'fade',
                        animationOptions: {duration: 0.2, timing: 'ease-in'}
                    },
                    data() {
                    return {
                        toolbarInfo: {
                        backLabel: '戻る',
                        title: key
                        }
                    }
                    }
                });
            }else if(this.result.error == 3){
                this.message="現在ログインが制限されております。お問い合わせページよりお問い合わせください。"
            }else{
                this.message="ログインできませんでした。メールアドレス、パスワードをご確認ください。"
            }
            
            //console.log('res1:' +'%o', this.result)
            }.bind(this))
            .catch(function(error){
                this.message="通信エラーが発生しました。時間をおいてログインをお試しください。"
                //console.log('結果:' + error.message)
            }.bind(this))
        }else{
            this.pageStack.push({
                extends: page,
                onsNavigatorOptions: {
                    animation: 'fade',
                    animationOptions: {duration: 0.2, timing: 'ease-in'}
                },
                data() {
                return {
                    toolbarInfo: {
                    backLabel: '戻る',
                    title: key
                    }
                }
                }
            });

        }



    },
  }
};
</script>



<style scoped>
input::-webkit-input-placeholder {
      color: #9ca0a5
}

input::-moz-placeholder {
      color: #9ca0a5
}

input:-ms-input-placeholder {
      color: #9ca0a5
}

label.passeye {
      align-items: center;
      background: #fff;
      box-sizing: border-box;
      display: flex;
      justify-content: space-between;
      padding: 8px 0px;
      position: relative;
      max-width: 500px;
      height: 34px;
    
}

input {
      /* border: none; */
      font-size: 16px;
}

input[type=checkbox] {
      cursor: pointer;
      opacity: 0;
      position: absolute;
      right: 5px;
      width: 30px;
      height: 30px;
}

.iconEye::after {
      background: url("../../assets/common/icon_eye.png") no-repeat 96%;
      background-size: contain;
      content: '';
      display: block;
      width: 30px;
      height: 30px;
      margin-left: -35px;
}
</style>
