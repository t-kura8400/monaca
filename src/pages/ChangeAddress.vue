<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">住所の変更</div>
    <section v-show="!comp">
        <ul>
            <li>新しい住所を入力して「変更申請する」を押してください</li>
            <li>事務局で新しい住所を確認後、問題がなければ変更を承認します。</li>
        </ul>
    </section v-show="!comp">
    <br>
    <div class="alert-box alert-text" v-show="disp_status==false">{{result_message}}</div>
    <section v-show="!comp && disp_status==true">
           <ValidationObserver ref="obs" v-slot="ObserverProps">
            <form name="regist" class="h-adr" method="post">
              <span class="p-country-name" style="display:none;">Japan</span>
                <v-ons-list>
                    
                    <v-ons-list-header class="font100p">■参加世帯の住所<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                    <v-ons-list-item>
                      <span>郵便番号</span>
                      <v-ons-row>
                          <v-ons-col>
                              <ValidationProvider name="郵便番号（3桁）" mode="eager" :rules="{ regex_zip1_num , required:true }" v-slot="ProviderProps" vid="zip1">
                                  <v-ons-input type="text" name="zip1" v-model="zip1" class="form-control p-postal-code" placeholder="3桁" maxlength="3" inputmode="numeric"></v-ons-input>
                              </ValidationProvider>
                          </v-ons-col>
                          <v-ons-col>
                              <span class="input-group-text">－</span>
                          </v-ons-col>
                          <v-ons-col>
                              <ValidationProvider name="郵便番号（4桁）" mode="eager" :rules="{ regex_zip2_num , required:true }" v-slot="ProviderProps" vid="zip2">
                                  <v-ons-input type="text" name="zip2" v-model="zip2" class="form-control p-postal-code" placeholder="4桁" maxlength="4" inputmode="numeric"></v-ons-input>
                              </ValidationProvider>
                          </v-ons-col>
                      </v-ons-row>
                    </v-ons-list-item>

                    <v-ons-list-item>
                      <ValidationProvider name="住所" :rules="{regex_chuo  , required:true}" vid="region" v-slot="ProviderProps">
                          <v-ons-input type="text" name="region" v-model="region" class="form-control p-region p-locality" aria-describedby="region" style="width:400px" float readonly></v-ons-input>
                      </ValidationProvider>
                    </v-ons-list-item>

                    <v-ons-list-item>
                      <span>住所　</span>
                      <v-ons-row>
                          <v-ons-col width="70%">
                            <ValidationProvider name="町名" mode="eager" :rules="{required:true}" vid="town" v-slot="ProviderProps">
                                <v-ons-input type="text" name="town" v-model="town" class="form-control p-street-address p-extended-address" aria-describedby="town" float style="width:400px"></v-ons-input>
                            </ValidationProvider>
                          </v-ons-col>
                          <v-ons-col width="25%">
                            <ValidationProvider name="丁目" mode="eager" :rules="{required:true}" vid="chome" v-slot="ProviderProps">
                              <v-ons-select name="chome" v-model="chome">
                                <option value="">丁目</option>
                                <option value="0">なし</option>
                                <option value="1">1丁目</option>
                                <option value="2">2丁目</option>
                                <option value="3">3丁目</option>
                                <option value="4">4丁目</option>
                                <option value="5">5丁目</option>
                                <option value="6">6丁目</option>
                                <option value="7">7丁目</option>
                                <option value="8">8丁目</option>
                              </v-ons-select>
                            </ValidationProvider>
                          </v-ons-col>
                      </v-ons-row>
                    </v-ons-list-item>

                    <v-ons-list-item>
                      <v-ons-row>
                          <v-ons-col>
                            <ValidationProvider name="番地" mode="eager" :rules="{required:true,numeric:true}" vid="banchi" v-slot="ProviderProps">
                                <v-ons-input type="text" name="banchi" v-model="banchi" class="form-control" aria-describedby="banchi" placeholder="番地" inputmode="numeric" float></v-ons-input>
                            </ValidationProvider>
                          </v-ons-col>
                          <v-ons-col>
                              －
                          </v-ons-col>
                          <v-ons-col>
                            <ValidationProvider name="号" mode="eager" :rules="{required:false,numeric:true}" vid="go" v-slot="ProviderProps">
                                <v-ons-input type="text" name="go" v-model="go" class="form-control" aria-describedby="go" placeholder="号" inputmode="numeric" float></v-ons-input>
                            </ValidationProvider>
                          </v-ons-col>
                          <v-ons-col>
                              －
                          </v-ons-col>
                          <v-ons-col>
                            <ValidationProvider name="部屋番号" mode="eager" :rules="{required:false,regex_roomno:true}" vid="roomno" v-slot="ProviderProps">
                                <v-ons-input type="text" name="roomno" v-model="roomno" class="form-control" aria-describedby="roomno" placeholder="部屋番号" float></v-ons-input>
                            </ValidationProvider>
                          </v-ons-col>
                      </v-ons-row>
                    </v-ons-list-item>

                    <v-ons-list-item>
                        <span>建物名等（任意）</span>
                        <ValidationProvider name="建物名等" mode="eager" :rules="{required:false}" v-slot="ProviderProps" vid="building">
                            <v-ons-input type="text" name="building" v-model="building" class="form-control"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.zip1 | errmessage }}</div>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.zip2 | errmessage }}</div>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.region | errmessage }}</div>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.town | errmessage }}</div>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.chome | errmessage }}</div>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.banchi | errmessage }}</div>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.go | errmessage }}</div>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.roomno | errmessage }}</div>

                    <ul>
                      <li>「丁目」の表記がない住所の場合は「なし」を選択してください。</li>
                      <li>「番地」「号」は半角数字で入力をお願いします。「-（ハイフン）」は不要です。</li>
                      <li>「部屋番号」は、半角数字、半角大文字アルファベット、全角文字が入力できます。例えば、「東棟のB-516号室」にお住まいの場合は、「東棟B516」と入力してください。「-（ハイフン）」や「号室」は不要です。</li>
                      <li>マンション名など建物の名前は、「建物名等」欄に入力してください。</li>
                    </ul>


                    <v-ons-list>
                        <v-ons-list-header class="font100p">■同意していただく事項<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                        <v-ons-list-item v-for="(consent, $index)  in consents" :key="consent.lavel" tappable>
                            <ValidationProvider :name="consent.labelShort" :rules="{required:{ allowFalse: false }}" v-slot="ProviderProps" vid="consent1">
                            <label class="left">
                                <v-ons-checkbox
                                :input-id="'checkbox-' + $index"
                                value=true
                                v-model="consent1"
                                >
                                </v-ons-checkbox>
                            </label>
                            <label class="center" :for="'checkbox-' + $index">
                                {{ consent.label }}
                            </label>
                            </ValidationProvider>
                        </v-ons-list-item>
                        <div class="alert-text">{{ ObserverProps.errors.consent1 | errmessage }}</div>
                    </v-ons-list>

                </v-ons-list>


                <div v-show="ObserverProps.invalid || zip1 == ''" class="alert-text mb-2 text-center mt-4">未入力または入力内容に不備のある項目があります。</div>
                <div class="text-center">
                <p class="alert-text text-center">{{result_message}}</p>
                <button type="button" v-for="btn of btns" :key="btn.label" class="btn-eco-color" :disabled="zip1 == ''" @click="showModal">{{btn.label}}</button>
                
 
                </div>

            </form>
            </ValidationObserver>
    </section>
    <section  v-show="comp">
            <ul>
                <li>住所変更申請が完了しました。</li>
                <li>住所変更受付のメールをお送りしました。</li>
                <li>入力内容を中央区環境土木部環境課ゼロカーボン推進係で確認したあと、最長5日程度（土日祝日を除く）で正式な変更完了のメールをお送りします。</li>
            </ul>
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

        zip1:'',
        zip2:'',
        region:'東京都中央区',
        address:'',
        town:'',
        chome:'',
        banchi:'',
        go:'',
        roomno:'',
        building:'',
        btns: [
            {
            label: '変更申請する',
            },
        ],
        consent1:[],
        consents:[
            {
                label:'住所変更にあたり、住民基本台帳に関する業務において、管理されている情報を利用することに同意します。',
                labelShort:'住民基本台帳の情報を利用することへの同意',
            },

        ],
        result_message:'',
        comp:false,
        disp_status:true,

      
    };
  },
  components: {
    ValidationProvider,
    ValidationObserver,
  },
  computed: {
      zip: function() {
          return this.zip1 + this.zip2
      }

  },
  watch: {
      zip: function(zip) {
        let _this = this;
        new YubinBango.Core(zip, function(addr) {
          console.log(addr);
          _this.region = addr.region + addr.locality
          _this.town =  addr.street + addr.extended
        })
        
      }
    },
  mounted() {
    window.$ = window.jQuery = jQuery;
    window.YubinBango = require('yubinbango-core')

    this.getProfile();

    extend('required', {
        validate: value => value === '',
        message: '「{_field_}」は必須入力です。'
    });
    extend('required', required);




    extend('regex_zip1_num', {
        validate: 
            function (value) {
                return isZip1(value) 
                function isZip1(pass) {
                    const regExp = new RegExp(/^\d{3}$/);
                    return regExp.test(pass);
                }
            }
        ,
        message: '「{_field_}」は半角数字3桁でお願いします。'
    });

    extend('regex_hira', {
        validate: 
            function (value) {
                return isHira(value) 
                function isHira(pass) {
                    const regExp = new RegExp(/^[ぁ-んー・　\x20]*$/);
                    return regExp.test(pass);
                }
            }
        ,
        message: '「{_field_}」はひらがなでお願いします。'
    });
    

    extend('regex_zip2_num', {
        validate: 
            function (value) {
                return isZip2(value) 
                function isZip2(pass) {
                    const regExp = new RegExp(/^\d{4}$/);
                    return regExp.test(pass);
                }
            }
        ,
        message: '「{_field_}」は半角数字4桁でお願いします。'
    });


    extend('regex_chuo', {
        validate: 
            function (value) {
                return isAddress(value) 
                function isAddress(pass) {
                    const regExp = new RegExp(/^(?=.*中央区).*$/);
                    return regExp.test(pass);
                }
            }
        ,
        message: '「{_field_}」は中央区の住所でお願いします。'
    });

    extend('regex_roomno', {
     validate: 
        function (value) {
            return isRoomno(value) 
            function isRoomno(room) {
              const regExp_zenkaku_num = new RegExp(/[０-９]+/);
              const regExp_zenkaku_alpha = new RegExp(/[Ａ-Ｚ]+/);
              const regExp_zenkaku_small_alpha = new RegExp(/[ａ-ｚ]+/);
              const regExp_hankaku_small_alpha = new RegExp(/[a-z]+/);
              return !regExp_zenkaku_num.test(room) && !regExp_zenkaku_alpha.test(room) && !regExp_zenkaku_small_alpha.test(room) && !regExp_hankaku_small_alpha.test(room);
            }
        }
      ,
      message:'「{_field_}」は半角数字、半角大文字アルファベット、全角文字（漢字、カタカナ、ひらがな）のみ利用可能です。',

    });
    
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
      this.$refs.obs.validate().then(success => {
				if (!success) {
					return;
				}
        this.$ons.notification.confirm('住所の変更申請を行います。<br>よろしいですか？')
        .then((response) => {
            if (response) {
                //alert('送信開始')
                this.sendAddress()

            }else{
                //キャンセル
                alert('キャンセルしました。')
            }
        });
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
        axios.post(this.$baseUrl + '/api/profile/changeAddressGet', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.result_message = '取得完了'
                //alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                if(response.data.status !== false){
                    this.zip1 = response.data.zip1
                    this.zip2 = response.data.zip2
                    this.town = response.data.town
                    this.chome = response.data.chome
                    this.banchi = response.data.banchi
                    this.go = response.data.go
                    this.roomno = response.data.roomno
                    this.building = response.data.building
                    
                    this.disp_status = true
                }else{
                    //this.result_message="認証エラーが発生しました。"
                    this.disp_status = false;
                    if(response.data.error == 1 ) {
                        this.result_message="会員情報が確認できませんでした。"
                    }else if(response.data.error == 2){
                        this.result_message="現在、住所変更はできません。"
                    }else if(response.data.error == 3){
                        this.result_message="現在、住所変更申請中のため変更申請はできません。"
                    }else{
                        this.result_message="エラーが発生しました。"
                    }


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
    sendAddress: function(){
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
        'zip1':this.zip1,
        'zip2':this.zip2,
        'town':this.town,
        'chome':this.chome,
        'banchi':this.banchi,
        'go':this.go,
        'roomno':this.roomno,
        'building2':this.building,
        }
        axios.post(this.$baseUrl + '/api/profile/changeAddress', this.param,this.config)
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
    div.alert-box {
        padding: 10px;
        margin: 5px 20px;
        background-color: #fdeeee;
        border-radius:8px;
        border: 1px #eb0f0f solid;
    }

</style>
