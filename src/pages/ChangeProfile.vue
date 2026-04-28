<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">プロフィールの確認（変更）</div>
    <section v-show="!comp">
        <ul>
            <li>プロフィールを変更する場合には、変更する項目だけ入力又は選択して「申請する」を押してください。</li>
            <li>申請後、変更完了までには最長で5日程度（土日祝日を除く）お時間を頂く場合がありますので、ご了承ください。</li>
            <li>ガスの種類をオール電化住宅に変更する場合は、証明する画像をアップロードしてください。最大２ファイルまでアップロードできます。</li>
        </ul>
    </section>
    
    <div class="alert-box alert-text" v-show="disp_status==false">{{result_message}}</div>
    <section  v-show="!comp && disp_status==true">
        <div>
           <ValidationObserver ref="obs" v-slot="ObserverProps">
            <form name="regist" method="post" enctype="multipart/form-data">
                <input type="hidden" name="pre_gas_type" v-model="pre_gas_type">
                <v-ons-list>
                    <v-ons-list-header class="font100p">■メールアドレス（ここでは変更できません）</v-ons-list-header>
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

                    <v-ons-list-header class="font100p">■連絡先電話番号（半角数字、ハイフンあり）<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                    <v-ons-list-item>
                        <ValidationProvider name="連絡先電話番号" :rules="{ regex_tel , required:true }" v-slot="ProviderProps" vid="tel">
                            <span class="input-group-text">電話番号</span>
                            <v-ons-input type="text" name="tel" v-model="tel" class="form-control" aria-label="電話番号" placeholder="00-0000-0000"></v-ons-input>
                        </ValidationProvider>
                    </v-ons-list-item>
                    <div class="alert-text mb-0">{{ ObserverProps.errors.tel | errmessage }}</div>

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
" style="height: 110px; width:250px;font-size:16px;"></textarea>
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

                    <v-ons-list v-show="gas_type==2 && pre_gas_type != 2">
                        <v-ons-list-header class="font100p">■オール電化住宅の証明書画像のアップロード*<span class="alert-text-dark">【必須】</span></v-ons-list-header>
                        <v-ons-list-item>
                            <ValidationProvider name="オール電化住宅の証明書（１枚目）" :rules="{ required:gas_type==2 && pre_gas_type != 2  }" v-slot="ProviderProps" vid="cert_all_ele_image1">
                                <div>①１枚目画像　<span class="alert-text-dark">【必須】</span></div>
                                <label class="upload_btn" for="file_upload1">
                                利用履歴画面を選択<br>／撮影する
                                <input type="file" ref="image" name="cert_all_ele_image1" id="file1" @change="validate_uploads1" accept=".jpg,.jpeg,.png,.pdf" onchange="$('#fake_text_box1').val($(this).prop('files')[0].name)">
                                <input type="text" id="file_upload1" value="ファイル選択" onClick="$('#file1').click();">
                                </label>
                                <div v-show="isDisplay1" class="errmsg">ファイル選択済み(「画像登録」を押してください）</div>
                                <input type="text" v-show="isDisplay1" id="fake_text_box1" v-model="fake_text_box1" value="" class="file_text" readonly onClick="$('#file1').click();">
                                <div v-show="isDisplay1">
                                    <a href="javascript:void(0);" class="clear_link" v-on:click="reset_upload('cert_all_ele_image1')">ファイルをクリア</a></div>
                                <div v-show="ProviderProps.errors[0]" class="alert_txt">{{ ProviderProps.errors[0] }}</div>
                            </ValidationProvider>
                        </v-ons-list-item>
                        <v-ons-list-item v-show="isDisplay1">
                            <ValidationProvider name="オール電化住宅の証明書（２枚目）" :rules="{ required:false }" v-slot="ProviderProps" vid="cert_all_ele_image2">
                                <div>②２枚目画像</div>
                                <label class="upload_btn" for="file_upload2">
                                利用履歴画面を選択<br>／撮影する
                                <input type="file" ref="image" name="cert_all_ele_image2" id="file2" @change="validate_uploads2" accept=".jpg,.jpeg,.png,.pdf" onchange="$('#fake_text_box2').val($(this).prop('files')[0].name)">
                                <input type="text" id="file_upload2" value="ファイル選択" onClick="$('#file2').click();">
                                </label>
                                <div v-show="isDisplay2" class="errmsg">ファイル選択済み(「画像登録」を押してください）</div>
                                <input type="text" v-show="isDisplay2" id="fake_text_box2" v-model="fake_text_box2" value="" class="file_text" readonly onClick="$('#file2').click();">
                                <div v-show="isDisplay2">
                                    <a href="javascript:void(0);" class="clear_link" v-on:click="reset_upload('cert_all_ele_image1')">ファイルをクリア</a></div>
                                <div v-show="ProviderProps.errors[0]" class="alert_txt">{{ ProviderProps.errors[0] }}</div>
                            </ValidationProvider>
                            </v-ons-list-item>
                            
                            <div class="indent-6th">注：オール電化住宅を証明する画像ファイルをアップロードしてください。JPEG、JPG、PNG、PDFファイルを最大2ファイルまでアップロードすることができます。</div>
                            <v-ons-row style="margin:10px auto; text-align:center">
                                <v-ons-col v-for="howtoLink in howtoLinks" :key="howtoLink.link">
                                    <v-ons-button class="btn_style btn_style_local" @click="push(howtoLink.link, howtoLink.title)">{{howtoLink.title}}</v-ons-button>
                                </v-ons-col>
                            </v-ons-row>
                    </v-ons-list>

                    <div class="indent-6th mt-2">
                        注：ガスの種類を変更すると、獲得ポイントやエネルギー消費量の算出結果が変わります。そのため、ガスの種類を変更する前の月について、使用量の入力と申請を済ませてから、ガスの種類の変更手続きをしていただくようにお願いします。<br>
                        例：7月に「都市ガス」から「LPガス」に変わった場合<br>
                        <div class="indent-2nd">①6月までのガスの使用量の入力と申請を行い、承認されたことを確認する</div>
                        <div class="indent-2nd">②承認された翌日以降にガスの種類の変更手続きを行う</div>
                        <div class="indent-2nd">③7月以降のガスの使用量の入力と申請を行う</div>
                    </div>


                </v-ons-list>

                <div v-show="spinner" style="text-align:center">
                    <v-ons-progress-bar indeterminate></v-ons-progress-bar>
                    <v-ons-progress-circular indeterminate style="margin-top:7px;"></v-ons-progress-circular>
                </div>

                <div v-show="ObserverProps.invalid" class="alert-text mb-2 text-center mt-4">未入力または入力内容に不備のある項目があります。</div>
                <div class="text-center" style="margin-bottom:100px;">
                <p class="alert-text text-center">{{result_message}}</p>
                <button type="button" class="btn-eco-color" :disabled="spinner" @click="submit">申請する</button>
                </div>


            </form>
            </ValidationObserver>
        </div>
    </section>
    <section>
        <div v-show="comp">
            <section>
                <ul>
                    <li>プロフィールの変更申請が完了しました。</li>
                    <li>申請後、変更完了までには最長で5日程度（土日祝日を除く）お時間を頂く場合がありますので、ご了承ください。</li>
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
        email:'',
        sirname:'',
        firstname:'',
        furigana:'',
        furigana2:'',
        tel:'',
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
        pre_gas_type:'',
        cert_all_ele_image1:'',
        cert_all_ele_image2:'',

        uploadFile1: null,
        uploadFile2: null,

        isDisplay1:false,
        isDisplay2:false,

        fake_text_box1:'',
        fake_text_box2:'',

        residence_types:['集合住宅','戸建住宅'],
        household_numbers:['１人','２人','３人','４人以上'],
        gas_types:['都市ガス','ＬＰガス','オール電化住宅'],
        consent1:'',
        consent2:'',
        consent3:'',
        consent4:'',
        consent5:'',
        result_message:'',
        comp:false,
        disp_status:true,

        spinner:false,

      
    };
  },
  components: {
    ValidationProvider,
    ValidationObserver,
  },
  computed: {
      zip: function() {
          let rtn = this.zip1 + this.zip2
          return rtn
      }

  },
  watch: {
      zip: function(zip) {
        let _this = this;
        new window.YubinBango.Core(zip, function(addr) {
          console.log(addr);
          _this.address = addr.region + addr.locality + addr.street + addr.extended
        })
        
      }
    },
  mounted() {
    window.$ = window.jQuery = jQuery;
    window.YubinBango = require('yubinbango-core')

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

    extend('regex_tel', {
        validate: 
            function (value) {
                return isTel(value) 
                function isTel(pass) {
                    const regExp = new RegExp(/\d{2,4}-\d{2,4}-\d{4}/);
                    return regExp.test(pass);
                }
            }
        ,
        message: '「{_field_}」は半角数字、ハイフンありで入力してください。'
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
    submit: function(e){
        this.spinner_disp=true;
        this.$refs.obs.validate().then(success => {
          if (!success) {
            return;
          }
          this.showModal();
        });
	},
    showModal() {
        this.$ons.notification.confirm('プロフィールの変更申請を行います。<br>よろしいですか？')
        .then((response) => {
            if (response) {
                //alert('送信開始')
                this.spinner=true;
                this.sendProfile()
            }else{
                //キャンセル
                this.spinner=false;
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
        axios.post(this.$baseUrl + '/api/profile/change', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.result_message = '取得完了'
                //alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                if(response.data.status !== false){
                    this.sirname = response.data.sirname
                    this.firstname = response.data.firstname
                    this.furigana = response.data.furigana
                    this.furigana2 = response.data.furigana2
                    this.tel = response.data.tel
                    this.residence_type = String(response.data.residence_type)
                    this.household_number = String(response.data.household_number)
                    this.sirname2 = response.data.sirname2
                    this.firstname2 = response.data.firstname2
                    this.sirname3 = response.data.sirname3
                    this.firstname3 = response.data.firstname3
                    this.sirname4 = response.data.sirname4
                    this.firstname4 = response.data.firstname4
                    this.other_families = response.data.other_families
                    this.gas_type = String(response.data.gas_type)
                    this.pre_gas_type = String(response.data.pre_gas_type)

                    this.disp_status = true
                }else{
                    //this.result_message="認証エラーが発生しました。"
                    this.disp_status = false;
                    if(response.data.error == 1 ) {
                        this.result_message="会員情報が確認できませんでした。"
                    }else if(response.data.error == 2){
                        this.result_message="現在、プロフィール変更はできません。"
                    }else if(response.data.error == 3){
                        this.result_message="現在、住所変更申請中のためプロフィール変更はできません。"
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

      sendProfile: function(){
        //this.result_message = '送信準備中'

        let config = {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                "content-type": "multipart/form-data",
            }
        }
        let bag = {};
        bag.email=localStorage.getItem('email');
        bag.app_token=localStorage.getItem('app_token');
        bag.sirname=this.sirname;
        bag.firstname=this.firstname;
        bag.furigana=this.furigana;
        bag.furigana2=this.furigana2;
        bag.tel=this.tel;
        bag.residence_type=Number(this.residence_type);
        bag.household_number=Number(this.household_number);
        bag.sirname2=this.sirname2;
        bag.firstname2=this.firstname2;
        bag.sirname3=this.sirname3;
        bag.firstname3=this.firstname3;
        bag.sirname4=this.sirname4;
        bag.firstname4=this.firstname4;
        bag.other_families=this.other_families;
        bag.gas_type=this.gas_type;
        bag.pre_gas_type=this.pre_gas_type;
        let params = new FormData();
        let baggage = JSON.stringify(bag);
        params.append('baggage',baggage);

        const fileInput1 = document.getElementById('file1');
        if (fileInput1){console.log('fileInput1');
            if (fileInput1.files){console.log('fileInput1.files');
                let filer1=fileInput1.files;
                let l1=filer1.length;console.log('fileInput1.length='+l1);
                if (l1>0){
                    params.append("cert_all_ele_image1", filer1[0]);
                }
            }
        }
        const fileInput2 = document.getElementById('file2');
        if (fileInput2){console.log('fileInput2');
            if (fileInput2.files){console.log('fileInput2.files');
                let filer2=fileInput2.files;
                let l2=filer2.length;console.log('fileInput2.length='+l2);
                if (l2>0){
                    params.append("cert_all_ele_image2", filer2[0]);
                }
            }
        }


        axios.post(this.$baseUrl + '/api/profile/changeRegist', params,config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.result_message = '取得完了'
                //alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                if(response.data.status !== false){
                    this.spinner=false;
                    this.comp = true
                }else if(response.data.reason){
                    this.spinner=false;
                    this.result_message = response.data.reason
                }else{
                    this.spinner=false;
                    this.result_message = "認証エラーが発生しました。"
                }

                //console.log('acts:' + this.acts)

            }else{
                this.spinner=false;
                alert('OK2:' + response.status)
                this.result_message="通信エラーが発生しました。"
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.spinner=false;
            this.result_message = '取得エラー'
            console.log('error:' + error)
            console.log('response.data:' + JSON.stringify(response.data))
            alert('error_getlist:' + error)
        }.bind(this))

      },

    validate_uploads1: function (event) {
        let file1 = event.target.files[0],
            name = file1.name,
            size = file1.size,
            type = file1.type,
            errors = ''


        //上限サイズ
        if (size > 10*1024*1024) {
            errors += 'ファイルのサイズを10MB以下にしてください\n'
        }

        //拡張子は .mpeg、.mpg、.mp4、.mov、.qt、.avi、.mp3、.m4a、.wav、.weba のみ許可
        if (type != 'image/jpeg' && type != 'image/png' && type != 'application/pdf') {
            errors += '.jpeg、.jpg、.png、.pdfのいずれかのファイルのみ許可されています\n'
        }

        if (errors) {
            //errorsが存在する場合は内容をalert
            alert(errors)
            //valueを空にしてリセットする
            event.currentTarget.value = ''
            this.use_image = ''
            this.isDisplay1 = false
        }else{
            this.isDisplay1 = true
            this.fake_text_box1 = name
        }
        
        
        // 選択された File の情報を保存しておく
        event.preventDefault();
        let files = event.target.files;
        this.uploadFile1 = files[0];

        },

        validate_uploads2: function (event) {
        let file2 = event.target.files[0],
            name = file2.name,
            size = file2.size,
            type = file2.type,
            errors = ''


        //上限サイズ
        if (size > 10*1024*1024) {
            errors += 'ファイルのサイズを10MB以下にしてください\n'
        }

        //拡張子は .mpeg、.mpg、.mp4、.mov、.qt、.avi、.mp3、.m4a、.wav、.weba のみ許可
        if (type != 'image/jpeg' && type != 'image/png' && type != 'application/pdf') {
            errors += '.jpeg、.jpg、.png、.pdfのいずれかのファイルのみ許可されています\n'
        }

        if (errors) {
            //errorsが存在する場合は内容をalert
            alert(errors)
            //valueを空にしてリセットする
            event.currentTarget.value = ''
            this.use_image2 = ''
            this.isDisplay2 = false
        }else{
            this.isDisplay2 = true
            this.fake_text_box2 = name
        }
        
        
        // 選択された File の情報を保存しておく
        event.preventDefault();
        let files = event.target.files;
        this.uploadFile2 = files[0];

        },

        reset_upload: function (q){
            if(q == 'cert_all_ele_image1'){
                this.cert_all_ele_image1 = '';
                this.fake_text_box1 = '';
                this.isDisplay1 = false;
            }else if(q == 'cert_all_ele_image2'){
                this.cert_all_ele_image2 = '';
                this.fake_text_box2 = '';
                this.isDisplay2 = false;
            }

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

    div.alert-box {
        padding: 10px;
        margin: 5px 20px;
        background-color: #fdeeee;
        border-radius:8px;
        border: 1px #eb0f0f solid;
    }
/*
 * ファイルアップロードボタン
 */
label.upload_btn > input {
    display:none;
}
label.upload_btn {
	display: block;
	width: 250px;
	margin: 0 auto 5px;
	padding: 5px 0px;
	font-size: 14px;
	text-align:	center;
	font-weight: bold;
	color: #000;
	background: #DDDDDD;
	border: 2px solid #66b091;
	border-radius: 6px;

	transition-property:	all;
	transition-duration:	0.2s;
	transition-timing-function:	ease-in-out;
}

label.upload_btn:hover {
	background:   #eef;
	text-decoration: none;
}

.errmsg {
	padding : 0px 0px 0px 20px;
	font-weight: bold;
	font-size: 12px;
	line-height: 1.2;
}

.btn_select {
    background-color:#dbece5;
    padding:6px 20px;
    font-weight:bold;
    border: 1px solid #4ba27e;
    border-radius: 25px;
}

.clear_link {
    display: inline-block;
    margin: 5px auto;
	  padding: 5px 5px;
    border: 0.16em solid #3a74ef;
    border-radius: 6px;
    box-sizing: border-box;
    text-decoration: none;
    font-weight: bold;
    color: #3a74ef;
    text-align: center;
    transition: all 0.2s;
    font-size: 14px;
}
.clear_link:hover{
    color: black;
    background-color: rgb(255, 255, 255);
}

input.file_text {
  font-size: 12px;
  width: 150px;
}

.btn_style_local {
    margin: 6px 3px;
    font-size:85%;
    text-align:center;
    background-color:#fff;
    color:#66b091;
    border: solid 5px #66b091;
    font-weight:bold;
}

.atten_box{
    padding: 8px 19px;
    margin: 2em 0;
    background: #dbece5;
    border-top: solid 5px #66b091;
    border-bottom: solid 5px #66b091;
}
.atten_box p {
    margin: 0; 
    padding: 0;
}

.atten_box ul {
    margin: 0; 
    padding: 5px 15px;
}

.date_input{
    width:150px;
    font-size:20px;
}

</style>
