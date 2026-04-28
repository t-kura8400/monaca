<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    
    <p class="plane-text" v-show="!comp">
        <img src="../../assets/profile/flow_01_s.png" style="width:100%;">
        <ul>
            <li class="text-danger">参加登録は１世帯につき代表者１名のみとなっております。ご家族ですでに登録されている方がいないかご確認をお願いします。</li>
            <li>メールアドレスとパスワードの入力をお願いします。</li>
            <li>入力されたメールアドレス宛に、プロフィールの入力ページへアクセスするためのメールをお送りします。</li>
            <li>しばらく経ってもメールが届かない場合は、メールアドレスの入力に誤りがある可能性がありますので、恐れ入りますがもう1度入力をお願いいたします。</li>
            <li>お送りしたメールの有効期間は24時間です。24時間が経過してしまった場合は、再度手続きをお願いします。</li>
            <li>受信したメールにプロフィール登録のボタンがありますので、登録へお進みください。<span style="color:red">登録操作はWebブラウザ（Chrome、Safari等）</span>から行ってください。</li>
        </ul>
    </p>

    <div v-show="!comp">
    <ValidationObserver v-slot="ObserverProps">
    <form name="regist">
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
                ■パスワード（英数字記号10文字以上）<br>
                ※使用可能な記号：ピリオド(.)、スラッシュ(/)、クエスチョンマーク(?)、ハイフン(-)<br>
                <label class="passeye"><input type="password" id="password" name="password" v-model="password" class="input-text" required><input type="checkbox" id="passwordCheck" maxlength="100"><span class="iconEye"></span></label>
                <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
            </ValidationProvider>
        </p>
        <p>
            <ValidationProvider name="パスワード（確認）" :rules="{required: true, confirmed: { confValue: '@password'}}" v-slot="ProviderProps" vid="password2">
                ■パスワード（確認）（英数字記号10文字以上）<br>
                ※使用可能な記号：ピリオド(.)、スラッシュ(/)、クエスチョンマーク(?)、ハイフン(-)<br>
                <label class="passeye"><input type="password" id="password2" name="password_confirmation" v-model="password2" class="input-text"><input type="checkbox" id="passwordCheck2" maxlength="100"><span class="iconEye"></span></label>
                <div class="alert-text">{{ ProviderProps.errors[0] }}</div>
            </ValidationProvider>
            
        </p>
        <section style="text-align: center">{{ ObserverProps.invalid }}
            <div v-show="ObserverProps.invalid" class="alert-text">未入力または入力内容に不備のある項目があります。</div>
            <p class="alert-text text-center">{{result_message}}</p>
            <button type="button" class="btn-eco-color" :disabled="ObserverProps.invalid" @click="showModal">登録してURLを送信する</button>
        </section>
    </div>
    </form>
    </ValidationObserver>
    </div>

    <div v-show="comp">
        <section>
            <ul>
                <li>退会処理が完了いたしました。</li>
                <li>これまでのご利用ありがとうございました。</li>
                <li>改めて参加する場合は、「参加する」よりご登録をお願いします。</li>
            </ul>
            <div style="text-align: center; margin-top:30px;">
                <v-ons-button v-for="top_btn of top_btns" :key="top_btn.label" class="btn_style" @click="push(top_btn.component, top_btn.label)">{{top_btn.label}}</v-ons-button>
            </div>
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


export default {
  props: ['pageStack'],

  data() {
    return {
        email:'',
        password:'',
        password2:'',

        comp:false,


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
        this.$ons.notification.confirm('メールアドレスとパスワードを登録します。<br>よろしいですか？')
        .then((response) => {
            if (response) {
                //alert('登録処理開始')
                this.registAccount()

            }else{
                //キャンセル
                alert('キャンセルしました。')
            }
        });

        
    },

    registAccount: function(){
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
        'password':this.password,
        'name':this.email,
        }
        axios.post(this.$baseUrl + '/api/register', this.param,this.config)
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
