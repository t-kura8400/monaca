<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">パスワードの変更</div>
    <section>
        <ul>
            <li>新しいパスワードを入力して「変更する」を押してください。</li>
            <li>変更が完了したら、次回のログインから新しいパスワードを入力してください。</li>
        </ul>
    </section>
    <br>
    <ValidationObserver v-slot="ObserverProps">
    <form name="change">
    <section v-show="!comp">
            <ValidationProvider name="現在のパスワード" :rules="{regex_pass , required:true}" vid="cur_password" v-slot="ProviderProps">
                ■現在のパスワード（英数字記号 10文字以上）<br>
                ※使用可能な記号：ピリオド(.)、スラッシュ(/)、クエスチョンマーク(?)、ハイフン(-)<br>
                <label class="passeye" style="margin-top:8px"><input type="password" name="cur_password" v-model="cur_password" class="input-text" id="cur_password" required><input type="checkbox" id="passwordNow" maxlength="100" class="passcheck"><span class="iconEye"></span></label>
                <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
            </ValidationProvider>
            <br>


            <ValidationProvider name="新しいパスワード" :rules="{ regex_pass , required:true}" vid="new_password" v-slot="ProviderProps">
                ■新しいパスワード（英数字記号10文字以上）<br>
                ※使用可能な記号：ピリオド(.)、スラッシュ(/)、クエスチョンマーク(?)、ハイフン(-)<br>
                <label class="passeye" style="margin-top:8px"><input type="password" id="new_password" name="new_password" v-model="new_password" class="input-text" required><input type="checkbox" id="passwordCheck" maxlength="100"><span class="iconEye"></span></label>
                <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
            </ValidationProvider>
    </section>

    <section style="text-align: center" v-show="!comp">
        <div v-show="ObserverProps.invalid" class="alert-text">未入力または入力内容に不備のある項目があります。</div>
        <div class="alert-text">{{message}}</div>
        <button v-for="btn of btns" :key="btn.label" type="button" class="btn-eco-color" :disabled="ObserverProps.invalid" @click="goChange">{{btn.label}}</button>
    </section>

    <section v-show="comp">
        <p style="margin-left:25px;">変更完了しました。<br>
        次回ログインより、新しいパスワードをご利用ください。</p>
    </section>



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
        message:'',
        cur_password:'',
        new_password:'',
        btns: [
            {
            label: '変更する',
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
  


  
  
    });
    
    
  },

  methods: {
      goChange() {
          this.$ons.notification.confirm('変更してよろしいですか？')
          .then((response) => {
               if (response) {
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
        'cur_password':this.cur_password,
        'new_password':this.new_password,
        }
        axios.post(this.$baseUrl + '/api/profile/changePass', this.param,this.config)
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
                    this.message="アカウントが正しくありません。"
                }else{
                    this.message="認証エラーが発生しました。1"
                }




            }else{
                this.message="認証エラーが発生しました。2"
                //alert('OK:' + response.status)
                
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.message = '通信エラー'
            console.log('error:' + error)
            //alert('error_getlist:' + error)
        }.bind(this))
                    
               }else{
                   //キャンセル
                   //alert('キャンセル')
               }
            });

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
      background: url("../assets/common/icon_eye.png") no-repeat 96%;
      background-size: contain;
      content: '';
      display: block;
      width: 30px;
      height: 30px;
      margin-left: -35px;
}
</style>
