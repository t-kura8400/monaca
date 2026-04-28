<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>

    <p class="plane-text">
        <img v-show="!confirm" src="../../assets/profile/flow_03_s.png" style="width:100%;">
        <img v-show="confirm" src="../../assets/profile/flow_04_s.png" style="width:100%;">
        <ul>
            <li>メールアドレスの確認が完了しました。</li>
            <li>プロフィールの入力をお願いします。</li>
        </ul>
    </p>

    <section>
      <div>
            <ValidationObserver v-slot="ObserverProps">
            <form name="regist" method="post">
                <v-ons-list>
                    <v-ons-list-header class="font100p">■メールアドレス</v-ons-list-header>
                    <v-ons-list-item>
                    <div class="left">
                        {{email}}
                    </div>
                    </v-ons-list-item>
                    <v-ons-list-header class="font100p">■申請者のお名前<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                    <v-ons-list-item>
                        <ValidationProvider name="申請者のお名前（姓）" mode="eager" :rules="{required:true}" vid="sirname" v-slot="ProviderProps">
                            <span class="input-group-text">姓</span>
                            <v-ons-input type="text" name="sirname" v-model="sirname"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <v-ons-list-item>
                         <ValidationProvider name="申請者のお名前（名）" mode="eager" :rules="{required:true}" vid="firstname" v-slot="ProviderProps">
                            <span class="input-group-text">名</span>
                            <v-ons-input type="text" name="firstname" v-model="firstname"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.sirname | errmessage }}</div>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.firstname | errmessage }}</div>

                    <v-ons-list-header class="font100p">■申請者のお名前（ふりがな）<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                    <v-ons-list-item>
                        <ValidationProvider name="申請者のお名前（ふりがな）（姓）" :rules="{ regex_hira , required:true }" v-slot="ProviderProps" vid="furigana">
                            <span class="input-group-text">姓</span>
                            <v-ons-input type="text" name="furigana" v-model="furigana" class="form-control" aria-label="姓"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <v-ons-list-item>
                        <ValidationProvider name="申請者のお名前（ふりがな）（名）" :rules="{ regex_hira , required:true }" v-slot="ProviderProps" vid="furigana2">
                            <span class="input-group-text">姓</span>
                            <v-ons-input type="text" name="furigana2" v-model="furigana2" class="form-control" aria-label="名"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.furigana | errmessage }}</div>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.furigana2 | errmessage }}</div>

                    <v-ons-list-header class="font100p">■ニックネーム<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                    <v-ons-list-item>
                        <ValidationProvider name="ニックネーム" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="name">
                            <v-ons-input type="text" name="name" v-model="name" class="form-control" id="nickname"></v-ons-input>
                            <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                        </ValidationProvider>
                    </v-ons-list-item>

                    <v-ons-list-header class="font100p">■参加世帯の住所<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                    <v-ons-list-item>
                        <span class="input-group-text">郵便番号</span>
                        <v-ons-row>
                            <v-ons-col>
                                <ValidationProvider name="郵便番号（3桁）" mode="eager" :rules="{ regex_zip1_num , required:true }" v-slot="ProviderProps" vid="zip1">
                                    <v-ons-input type="text" name="zip1" v-model="zip1" class="form-control" placeholder="3桁" maxlength="3" inputmode="numeric"></v-ons-input>
                                </ValidationProvider>
                            </v-ons-col>
                            <v-ons-col>
                                <span class="input-group-text">－</span>
                            </v-ons-col>
                            <v-ons-col>
                                <ValidationProvider name="郵便番号（4桁）" mode="eager" :rules="{ regex_zip2_num , required:true }" v-slot="ProviderProps" vid="zip2">
                                    <v-ons-input type="text" name="zip2" v-model="zip2" class="form-control" placeholder="4桁" maxlength="4" inputmode="numeric"></v-ons-input>
                                </ValidationProvider>
                            </v-ons-col>
                        </v-ons-row>
                    </v-ons-list-item>

                    <v-ons-list-item>
                        <ValidationProvider name="住所" mode="eager" :rules="{regex_chuo  , required:true}" vid="address" v-slot="ProviderProps">
                            <v-ons-input type="text" name="address" v-model="address" class="form-control" placeholder="住所 " aria-describedby="address"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>

                    <v-ons-list-item>
                        <span class="input-group-text" id="building">建物名等（任意）</span>
                        <ValidationProvider name="建物名等" mode="eager" :rules="{required:false}" v-slot="ProviderProps" vid="building">
                            <v-ons-input type="text" name="building" v-model="building" class="form-control"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <div class="alert-text">{{ ObserverProps.errors.zip1 | errmessage }}</div>
                    <div class="alert-text">{{ ObserverProps.errors.zip2 | errmessage }}</div>
                    <div class="alert-text">{{ ObserverProps.errors.address | errmessage }}</div>
                    <div class="alert-text">{{ ObserverProps.errors.building | errmessage }}</div>

                    <v-ons-list-header class="font100p">■住宅の区分<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                    <v-ons-list-item v-for="(residence, $index) in residence_types" :key="residence" tappable>
                        <label class="left">
                            <v-ons-radio
                             :input-id="'radio-' + $index"
                             :value="$index"
                              v-model="residence_type">
                              </v-ons-radio>
                        </label>
                        <label :for="'radio-' + $index" class="center">{{residence}}</label>
                    </v-ons-list-item>
         


                    <v-ons-list-header class="font100p">■世帯人数<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                    <v-ons-list-item v-for="(houseNum, $index) in household_numbers" :key="houseNum" tappable>
                        <label class="left">
                            <v-ons-radio
                             :input-id="'radio2-' + $index"
                             :value="$index+1"
                             v-model="household_number">
                             </v-ons-radio>
                        </label>
                        <label :for="'radio2-' + $index" class="center">{{houseNum}}</label>
                    </v-ons-list-item>

                    <v-ons-list-header class="font100p">■家族のお名前<span class="alert-text">*世帯人数が2人以上の場合必須</span></v-ons-list-header>
                    <div>２人目</div>
                    <v-ons-list-item>
                        <ValidationProvider name="２人目のお名前（姓）" mode="eager" :rules="{required: household_number >= 2}" v-slot="ProviderProps" vid="sirname2">
                            <span class="input-group-text">姓</span>
                            <v-ons-input type="text" name="sirname2" v-model="sirname2" class="form-control"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <v-ons-list-item>
                        <ValidationProvider name="２人目のお名前（名）" mode="eager" :rules="{required:household_number >= 2}" v-slot="ProviderProps" vid="firstname2">
                            <span class="input-group-text">名</span>
                            <v-ons-input type="text" name="firstname2" v-model="firstname2" class="form-control"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <div class="alert-text">{{ ObserverProps.errors.sirname2 | errmessage }}</div>
                    <div class="alert-text">{{ ObserverProps.errors.firstname2 | errmessage }}</div>

                    <div>３人目</div>
                    <v-ons-list-item>
                        <ValidationProvider name="３人目のお名前（姓）" mode="eager" :rules="{required: household_number >= 3}" v-slot="ProviderProps" vid="sirname3">
                            <span class="input-group-text">姓</span>
                            <v-ons-input type="text" name="sirname3" v-model="sirname3" class="form-control"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <v-ons-list-item>
                        <ValidationProvider name="３人目のお名前（名）" mode="eager" :rules="{required:household_number >= 3}" v-slot="ProviderProps" vid="firstname3">
                            <span class="input-group-text">名</span>
                            <v-ons-input type="text" name="firstname3" v-model="firstname3" class="form-control"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <div class="alert-text">{{ ObserverProps.errors.sirname3 | errmessage }}</div>
                    <div class="alert-text">{{ ObserverProps.errors.firstname3 | errmessage }}</div>

                    <div>４人目</div>
                    <v-ons-list-item>
                        <ValidationProvider name="４人目のお名前（姓）" mode="eager" :rules="{required: household_number >= 4}" v-slot="ProviderProps" vid="sirname4">
                            <span class="input-group-text">姓</span>
                            <v-ons-input type="text" name="sirname4" v-model="sirname4" class="form-control"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <v-ons-list-item>
                        <ValidationProvider name="４人目のお名前（名）" mode="eager" :rules="{required:household_number >= 4}" v-slot="ProviderProps" vid="firstname4">
                            <span class="input-group-text">名</span>
                            <v-ons-input type="text" name="firstname4" v-model="firstname4" class="form-control"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <div class="alert-text">{{ ObserverProps.errors.sirname4 | errmessage }}</div>
                    <div class="alert-text">{{ ObserverProps.errors.firstname4 | errmessage }}</div>

                    <div>５人目以降</div>
                    <v-ons-list-item>
                    <ValidationProvider name="５人目以降のお名前" mode="eager" :rules="{required:false}" v-slot="ProviderProps" vid="name_other">
                        <textarea name="other_families" v-model="other_families" row="8" placeholder="姓　名（5人目）
姓　名（6人目）
・
・
" style="height: 110px; width:250px"></textarea>
                    </ValidationProvider>
                    </v-ons-list-item>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.name_other | errmessage }}</div>


                    <v-ons-list-header class="font100p">■ガスの種類*<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                    <v-ons-list-item v-for="(gastype, $index) in gas_types" :key="gastype" tappable>
                        <label class="left">
                            <v-ons-radio
                             :input-id="'radio3-' + $index"
                             :value="$index"
                             v-model="gas_type">
                             </v-ons-radio>
                        </label>
                        <label :for="'radio3-' + $index" class="center">{{gastype}}</label>
                    </v-ons-list-item>
                    <div class="indent-3rd">*：オール電化住宅にお住いの場合は、都市ガスを選択してください。</div>


                </v-ons-list>


                {{ObserverProps.invalid}}
                <div v-show="ObserverProps.invalid" class="alert-text mb-2 text-center mt-4">未入力または入力内容に不備のある項目があります。</div>
                <button v-show="!confirm" type="button" class="btn-eco-color" :disabled="ObserverProps.invalid" @click="next">次へ</button>
                <ul v-if="confirm">
                    <li class="text-danger">上記の入力内容をご確認の上、以下の同意していただく事項をご確認ください。</li>
                    <li>間違いがない場合は同意事項にチェックを入れて「仮登録する」を押してください。</li>
                </ul>
            <div v-if="confirm">
                <v-ons-list>
                    <v-ons-list-header class="font100p">■同意していただく事項<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                    <v-ons-list-item v-for="(consent, $index)  in consents" :key="consent" tappable>
                        <ValidationProvider :name="consent.labelShort" :rules="{required:{ allowFalse: false }}" v-slot="ProviderProps" vid="consent.model">
                        <label class="left">
                            <v-ons-checkbox
                            :input-id="'checkbox-' + $index"
                            :value="consent.value"
                            v-model="consent.model"
                            >
                            </v-ons-checkbox>
                        </label>
                        <label class="center" :for="'checkbox-' + $index">
                            {{ consent.label }}
                        </label>
                        <div v-show="ProviderProps.errors[0]" class="alert_txt">@{{ ProviderProps.errors[0] }}</div>
                        </ValidationProvider>
                    </v-ons-list-item>
                </v-ons-list>

                <button v-for="btn of btns" :key="btn.label" type="button" class="btn-eco-color" :disabled="ObserverProps.invalid" @click="push(btn.component, btn.label)">{{btn.label}}</button>
            </div>


            </form>
            </ValidationObserver>
        </div>  


    </section>

    

  </v-ons-page>
</template>

<script>
import { ValidationObserver, ValidationProvider, extend, localize } from 'vee-validate';
import { required, email, length, regex, numeric, max, min, max_value, min_value, required_if, confirmed } from 'vee-validate/dist/rules';

import jQuery from "jquery";

import RegistComp from './Regist04Comp.vue';

export default {
  props: ['pageStack'],

  data() {
    return {
        email:'',
        sirname:'',
        firstname:'',
        furigana:'',
        furigana2:'',
        name:'',
        zip1:'',
        zip2:'',
        address:'',
        building:'',
        residence_type:'0',
        household_number:'1',
        sirname2:'',
        firstname2:'',
        sirname3:'',
        firstname3:'',
        sirname4:'',
        firstname4:'',
        other_families:'',
        gas_type:'0',
        btns: [
            {
            component: RegistComp,
            label: '仮登録完了',
            },
        ],
        residence_types:['集合住宅','戸建住宅'],
        household_numbers:['１人','２人','３人','４人以上'],
        gas_types:['都市ガス','ＬＰガス'],
        confirm:false,
        consent1:'',
        consent2:'',
        consent3:'',
        consent4:'',
        consent5:'',
        consents:[
            {
                label:'中央エコアクトの参加について、上記のとおり申し込みます。',
                labelShort:'参加についての同意',
                value:1,
                model:'consent1',
            },
            {
                label:'申し込みにあたり、住民基本台帳に関する業務において、管理されている情報を利用することに同意します。',
                labelShort:'住民基本台帳の情報を利用することへの同意',
                value:1,
                model:'consent2',
            },
            {
                label:'ポイントを商品に交換する際は、中央区内に住民票がある場合のみ申請が可能であり、中央区から転出した場合は申請することができないことに同意します。',
                labelShort:'中央区内に住民票があることへの同意',
                value:1,
                model:'consent3',
            },
            {
                label:'いかなる理由があろうと、中央区外の住所で商品を受け取ることができないことに同意します。',
                labelShort:'中央区外の住所で商品を受け取ることができないことへの同意',
                value:1,
                model:'consent4',
            },
            {
                label:'商品を取り扱う主管課に対して、環境課から取組状況を提供することに同意します。',
                labelShort:'主管課に対して環境課から取組状況を提供することへの同意',
                value:1,
                model:'consent5',
            },

        ],


      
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
          _this.address = addr.region + addr.locality + addr.street + addr.extended
        })
        
      }
    },
  mounted() {
    window.$ = window.jQuery = jQuery;
    window.YubinBango = require('yubinbango-core')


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
    next: function() {
        this.confirm = true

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
