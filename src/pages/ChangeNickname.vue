<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">ニックネームの確認（変更）</div>
    <section v-show="!comp">
        <ul>
            <li>ニックネームを変更する場合には、以下のニックネームを新しいニックネームに書き換えて、「変更する」を押してください。</li>
        </ul>
    </section>
    <p class="alert-text text-center">{{result_message}}</p>
    <section v-show="!comp">
        <div>
           <ValidationObserver v-slot="ObserverProps">
            <form name="regist" method="post">
                <v-ons-list>

                    <v-ons-list-header class="font100p">■ニックネーム<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                    <v-ons-list-item>
                        <ValidationProvider name="ニックネーム" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="name">
                            <v-ons-input type="text" name="name" v-model="name" class="form-control" id="nickname"></v-ons-input>
                            <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                        </ValidationProvider>
                    </v-ons-list-item>
                </v-ons-list>

                <div v-show="ObserverProps.invalid" class="alert-text mb-2 text-center mt-4">未入力または入力内容に不備のある項目があります。</div>
                <div class="text-center">
                <p class="alert-text text-center">{{result_message}}</p>
                <button type="button" class="btn-eco-color" :disabled="ObserverProps.invalid" @click="showModal">変更する</button>
                </div>


            </form>
            </ValidationObserver>
        </div>
    </section>
    <section>
        <div v-show="comp">
            <section>
                <ul>
                    <li>ニックネームの変更が完了しました。</li>
                </ul>
            </section>
        </div>
    </section>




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
        name:'',
        result_message:'',
        comp:false,

      
    };
  },
  components: {
    ValidationProvider,
    ValidationObserver,
  },
  computed: {

  },

  mounted() {
    window.$ = window.jQuery = jQuery;

    this.email = localStorage.getItem('email')
    this.getProfile();
    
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

    
    extend('length',length);
    extend('regex',regex);
    //extend('regex_hira',regex);
    extend('regex_mem_num',regex);
    //extend('regex_zip1_num',regex);
    //extend('regex_zip2_num',regex);
    //extend('regex_chuo',regex);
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
        this.$ons.notification.confirm('ニックネームの変更を行います。<br>よろしいですか？')
        .then((response) => {
            if (response) {
                //alert('送信開始')
                this.sendProfile()

            }else{
                //キャンセル
                alert('キャンセルしました。')
            }
        });

        
    },
    getProfile: function(){
          
        //this.result_message = '取得中'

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
        axios.post(this.$baseUrl + '/api/profile/changeNickname', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.result_message = '取得完了'
                //alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                if(response.data.status !== false){
                    this.name = response.data.name
                }else{
                    this.result_message="認証エラーが発生しました。"
                }
                
                //console.log('acts:' + this.acts)

            }else{
                alert('OK2:' + response.status)
                this.result_message="通信エラーが発生しました。"
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.result_message = '取得エラー'
            console.log('error:' + error)
            console.log('response.data:' + JSON.stringify(response.data))
            alert('error_getlist:' + error)
        }.bind(this))
      },

      sendProfile: function(){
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
        'name':this.name,

        }
        axios.post(this.$baseUrl + '/api/profile/changeNicknameRegist', this.param,this.config)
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
            this.result_message = '取得エラー'
            console.log('error:' + error)
            console.log('response.data:' + JSON.stringify(response.data))
            alert('error_getlist:' + error)
        }.bind(this))

      },

    push(page, key) {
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
  }
};
</script>

<style scoped>
    .form-control{
        font-size:140%;
    }
    div.indent-3rd {
        padding-left: 2em;
        text-indent: -1.5em;
        margin-bottom: 0;
    }

</style>
