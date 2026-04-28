<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">退会</div>
    <section v-show="!comp">
        <ul>
            <li>退会処理を行います。</li>
            <li>パスワードを入力し、退会理由を選択してください。</li>
            <li>退会理由で「その他」を選択した場合は、その理由もご記入ください。</li>
        </ul>

        <div class="alert-text">
              退会処理を行うと、蓄積したポイントもクリアされますのでご注意ください。
        </div>

    ■メールアドレス： {{currentMail}}<br>
    </section>
    <br>

    <div v-show="!comp">
    <ValidationObserver v-slot="ObserverProps">
    <form name="regist">
    <section>


        <ValidationProvider name="パスワード" :rules="{ regex_pass, required:true}" v-slot="ProviderProps" vid="password">
            ■パスワード（英数字記号 10文字以上）</label><span class="alert-text-dark">【必須】</span><br>
            ※使用可能な記号：ピリオド(.)、スラッシュ(/)、クエスチョンマーク(?)、ハイフン(-)<br>
            <label class="passeye" style="margin-top: 8px;"><input type="password" id="password" name="password" v-model="password" class="input-text" required><input type="checkbox" id="passwordCheck" maxlength="100" class="passcheck"><span class="iconEye"></span></label>
            <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
        </ValidationProvider>
        <br>
        <div class="mb-2 mt-3"><span class="form-label me-4">■退会理由選択</span><span class="alert-text-dark">【必須】</span></div>
        <ValidationProvider name="退会理由" :rules="{ required_select:true}" v-slot="ProviderProps">
          <v-ons-select v-model="reason" style="background-color:#d8ffda; padding:8px">
            <option v-for="item in items" :value="item.value">
              {{ item.text }}
            </option>
          </v-ons-select>
            <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
        </ValidationProvider>

        <br><br> 
        <div v-show="reason.indexOf('9') !== -1">
        <div class="mb-2 mt-3"><span class="form-label">注：「その他」を選択した方は、以下に理由をご記入ください。</span></div>
        <ValidationProvider name="退会理由（その他）" :rules="{ required:(reason.indexOf('9') !== -1) }" v-slot="ProviderProps">
            <textarea name="other_reason" v-model="other_reason" id="other_reason" rows="5" style="width:90%; font-size:20px;"></textarea>
            <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
        </ValidationProvider>
        </div>


    </section>

    <section style="text-align: center">
        <div v-show="ObserverProps.invalid || reason == ''" class="alert-text">未入力または入力内容に不備のある項目があります。</div>
        <p class="alert-text text-center">{{result_message}}</p>
        <button v-for="btn of btns" :key="btn.label" type="button" class="btn-eco-color" :disabled="ObserverProps.invalid || reason == ''" @click="showModal">{{btn.label}}</button>
    </section>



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

import Home from '../AppNavigator.vue';

//localize('ja', ja)
import jQuery from "jquery";

	
export default {
  props: ['pageStack'],

  data() {
    return {
        currentMail:'',
        password:'',
        reason:'',
        other_reason:'',
        btns: [
            {
            label: '退会する',
            },
        ],
        comp:false,
        items: [
            { text: '選択', value: '' },
            { text: '中央区外に引っ越すため', value: '1' },
            { text: '取り組みを続けることが難しくなったため', value: '2' },
            { text: '入力や申請に手間がかかるため', value: '3' },
            { text: '魅力的な商品やメリットがないため', value: '4' },
            { text: 'その他', value: '9' }
        ],
        result_message:'',
        top_btns: [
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

    this.currentMail = localStorage.getItem('email')

    extend('required', {
        validate: value => value === '',
        message: '「{_field_}」は必須入力です。'
    });
    extend('required', required);

    extend('required_select', {
        validate: value => value === '',
        message: '「{_field_}」を選択してください。'
    });
    extend('required_select', required);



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
        this.$ons.notification.confirm('退会処理を行います。<br>蓄積したポイントもクリアされます。<br>よろしいですか？')
        .then((response) => {
            if (response) {
                //alert('退会処理開始')
                this.withDrawal()

            }else{
                //キャンセル
                alert('キャンセルしました。')
            }
        });

        
    },

    withDrawal: function(){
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
        'email': localStorage.getItem('email'),
        'app_token': localStorage.getItem('app_token'),
        'password':this.password,
        'reason':this.reason,
        'other_reason':this.other_reason,
        }
        axios.post(this.$baseUrl + '/api/profile/withDrawal', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.result_message = '取得完了'
                //alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                if(response.data.status !== false){
                    localStorage.setItem('email', '');
                    localStorage.setItem('app_token', '');
                    localStorage.setItem('app_date', '');
                    localStorage.setItem('role', 0);
                    localStorage.setItem('strEmail', '');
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
      background: url("../assets/common/icon_eye.png") no-repeat 96%;
      background-size: contain;
      content: '';
      display: block;
      width: 30px;
      height: 30px;
      margin-left: -35px;
}
</style>
