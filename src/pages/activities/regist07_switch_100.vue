<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">再生可能エネルギー100％電気への切り替え・継続</div>
		  
    <section>
        <ul>
            <li v-for="link in links" :key="link.title"><a href="javascript:void(0);" @click="push(link.file,link.title)">{{link.title}}</a>を参考に自宅の電気を再生可能エネルギー100%電気へ切り替えてポイントを獲得してください（過去に切り替えた場合も対象となります） 。</li>
            <li>切り替えたあと、翌年の4月以降も継続して再生可能エネルギー100％電気を利用している場合には、毎年、4月から翌年の3月までの間に1回申請してポイントを獲得することができます。</li>
            <li>切り替え又は継続1回につき<span v-show="content">{{pointPerTime.toLocaleString()+'Pまたは'}}</span>2,000Pを獲得することができます。</li>
            <li v-show="content" class="text-danger">{{content}}</li>
        </ul>
    </section>
    <section v-show="inputArea && !compFyear && confRegistMonth">
        <div>
          <ValidationObserver v-slot="ObserverProps">
          <form name="hinohara">
            <div class="mb-2"><span class="form-label me-4">■申請の区分</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list class="mb-2">
                <v-ons-list-item>
                    <ValidationProvider name="申請の区分" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="type">
                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="radio" name="type" v-model="type" id="type1" value="0" :disabled="type=='1'">
                            <label class="form-check-label" for="type1">切り替え</label>
                        </div>
                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="radio" name="type" v-model="type" id="type2" value="1" :disabled="type=='0'">
                            <label class="form-check-label" for="type2">継続</label>
                        </div>
                    </ValidationProvider>
                    <div class="indent-6th">注：初めて申請する場合は「切り替え」のみを選択できます。2回目以降に申請する場合は「継続」のみを選択できます。</div>
                </v-ons-list-item>
            </v-ons-list>

            <div class="mb-2"><span>■電力会社名</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list class="mb-2">
                <v-ons-list-item>
                    <ValidationProvider name="電力会社名" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="ele_name">
                    <v-ons-input type="text" name="ele_name" v-model="ele_name" id="ele_name" aria-label="電力会社名"></v-ons-input>
                    <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                    </ValidationProvider>
                    <div class="indent-6th" v-if="type!=='0'">注：前回申請した際の電力会社名が自動入力されています。電力会社名が変わった場合には上書き入力してください。</div>
                </v-ons-list-item>
            </v-ons-list>
            
            <div class="mb-2"><span>■契約プラン名</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list class="mb-2">
                <v-ons-list-item>
                    <ValidationProvider name="契約プラン名" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="plan_name">
                    <v-ons-input type="text" name="plan_name" v-model="plan_name" id="plan_name" aria-label="契約プラン名"></v-ons-input>
                    <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                    </ValidationProvider>
                    <div class="indent-6th" v-if="type!=='0'">注：前回申請した際の契約プラン名が自動入力されています。契約プラン名が変わった場合には上書き入力してください。</div>
            </v-ons-list-item>
            </v-ons-list>

            <div v-if="type==0">
            <div class="mb-2"><span>■契約日</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list class="mb-2">
                <v-ons-list-item>
                    <ValidationProvider name="契約日" :rules="{required:true,before_today:true,this_year:type=='1'}" v-slot="ProviderProps" vid="contract_date">
                        <input type="date" class="date_input" name="contract_date" v-model="contract_date" id="contract_date">
                    <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                    </ValidationProvider>
                </v-ons-list-item>
            </v-ons-list>
            </div>

            <div class="mb-2"><span>■検針票のアップロード</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list>
                <v-ons-list-item>
                  <ValidationProvider name="検針票" :rules="{ required:true }" v-slot="ProviderProps" vid="meter_slip">
                    <label class="upload_btn" for="file_upload1">
                      ファイルを選択<br>／撮影する
                      <input type="file" ref="image" name="meter_slip" id="file1" @change="validate_uploads1" accept=".jpg,.jpeg,.png" onchange="$('#fake_text_box1').val($(this).prop('files')[0].name)">
                      <input type="text" id="file_upload1" value="ファイル選択" onClick="$('#file1').click();">
                    </label>
                    <div v-show="isDisplay1" class="errmsg">ファイル選択済み</div>
                      <input type="text" v-show="isDisplay1" id="fake_text_box1" v-model="fake_text_box1" value="" class="file_text" readonly onClick="$('#file1').click();">
                      <div class="text-danger text-center" style="font-size:75%" v-show="ele_slips">アップロード済</div>
                    <div v-show="isDisplay1">
                        <a href="javascript:void(0);" class="clear_link" v-on:click="reset_upload('meter_slip')">ファイルをクリア</a></div>
                    <div v-show="ProviderProps.errors[0]" class="alert_txt">{{ ProviderProps.errors[0] }}</div>
                  </ValidationProvider>
                  <div class="indent-6th">注1：検針票を撮影するか、スクリーンショットを撮り、アップロードしてください。</div>
                  <div class="indent-6th">注2：検針票は中央エコアクトへ参加登録した日付以降で年度内に発行されたものをアップロードしてください。</div>
                </v-ons-list-item>


                <v-ons-row style="margin:10px auto; text-align:center">
                    <v-ons-col v-for="howtoLink in howtoLinks" :key="howtoLink.link">
                        <v-ons-button class="btn_style btn_style_local" @click="push(howtoLink.link, howtoLink.title)">{{howtoLink.title}}</v-ons-button>
                    </v-ons-col>
                </v-ons-row>

            </v-ons-list>

            <div v-show="spinner" style="text-align:center">
                <v-ons-progress-bar indeterminate></v-ons-progress-bar>
                <v-ons-progress-circular indeterminate style="margin-top:7px;"></v-ons-progress-circular>
            </div>


            <div v-show="ObserverProps.invalid" class="alert-text text-center">未入力または入力内容に不備のある項目があります。</div>
            <div class="alert-text text-center">{{result}}</div>

            <div class="text-center" style="margin-bottom:40px">
                <v-ons-button class="btn_style" :disabled="ObserverProps.invalid || spinner" @click="showModal">申請する</v-ons-button>
            </div>
            
            
            
            <!-- Modal -->
            <v-ons-modal :visible="modalVisible" @click="modalVisible = false">
                <p style="text-align: left">
                    再生可能エネルギー100%電気への切り替え・継続によるポイント獲得を申請します。<br>
                    よろしいですか？
                </p>
            </v-ons-modal>

          </form>
          </ValidationObserver>
        </div>



    </section>
    <v-ons-toast modifier="toastGreen" :visible.sync="toastVisible" animation="ascend">
      {{toastMessage}}
      <button @click="toastVisible = false">ok</button>
    </v-ons-toast>
    
    <section v-show="compArea">
        <hr>
        <h4 class="text-center text-primary fw-bold">申請を受け付けました。</h4>
        <p>入力内容と書類を中央区環境土木部環境課ゼロカーボン推進係で確認したあと、間違いがなければ最長5日程度（土日祝日を除く）でポイントが加算されます。ポイントが加算された後は通知でお知らせします。</p>
    </section>

    <section v-show="compFyear">
        <hr>
        <h4 class="text-center text-primary fw-bold">今年度分は申請済です。<br>次回の申請は来年度以降にお願いします。</h4>
    </section>

    <section v-show="!confRegistMonth">
        <hr>
        <h4 class="text-center text-primary fw-bold">参加登録月の翌月1日より申請が可能となります。</h4>
    </section>

    <div align="center">
        <v-ons-button class="btn_style" @click="pageStack.pop()">取り組み一覧へ戻る</v-ons-button>
    </div>
  </v-ons-page>
</template>

<script>
import { ValidationObserver, ValidationProvider, extend, localize } from 'vee-validate';
import { required, email, length, regex, max, min, required_if, confirmed } from 'vee-validate/dist/rules';

import jQuery from "jquery";

import expl07 from './expl/expl07.vue';
import howToMeter from './howToMeter2.vue';

export default {
  props: ['pageStack'],

    data() {
    return {
        inputArea:true,
        compArea:false,
        compFyear:false,
        confRegistMonth:false,

        links:[
            {file:expl07,title:'解説'}
        ],
        howtoLinks:[
            { link:howToMeter, title:'検針票のサンプル'},
        ],

        type:'',//{{$type}}
        ele_name:'',//{{ old("ele_name", $ele_name) }}
        plan_name:'',//{{ old("plan_name", $plan_name) }}
        contract_date:'',//{{ old("contract_date") }}
        meter_slip:'',
        
        uploadFile1: null,
        isDisplay1:false,
        fake_text_box1:'',
        result:'',

        pointPerTime:2000,
        content:'',
        
        spinner:false,

        

    }

  },
    components: {
    ValidationProvider,
    ValidationObserver,
  },
    computed: {

    },
	methods: {

        getInitData: function(){
          
          //this.result = '取得中'
          //alert('data3:')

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
        //console.log(JSON.stringify(this.param))
        //console.log('%j', this.param)
        axios.post(this.$baseUrl + '/api/activities/switch100', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.result = '取得完了'
                // alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.getData))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                
                this.getData = response.data
                //console.log('getData:' + JSON.stringify(this.getData))
                //console.log('getData:' + '%o', this.getData);
                //alert(this.getData.listString)
                //alert(this.getData.current_times)
                //alert(this.getData.stdFamilyData[0].energy_consum)

                this.compFyear = this.getData.confRegist
                this.type = this.getData.type
                this.ele_name = this.getData.ele_name
                this.plan_name = this.getData.plan_name
                this.confRegistMonth = this.getData.confRegistMonth

                this.pointPerTime = this.getData.pointPerTime
                this.content = this.getData.content
            
            }else{
                alert('OK:' + response.status)
                this.message="認証エラーが発生しました。"
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.result = '取得エラー'
            console.log('error:' + error)
            alert('error_getlist:' + error)
        }.bind(this))
      },
      formSend: function() {
        console.log('sendスタート');
        //Axiosを使ったAJAX
        let config = {
          headers:{
            'X-Requested-With': 'XMLHttpRequest',
            "content-type": "multipart/form-data",
          },
        }
        let bag = {};
        bag.email=localStorage.getItem('email');
        bag.app_token=localStorage.getItem('app_token');
        bag.type=this.type;
        bag.ele_name=this.ele_name;
        bag.plan_name=this.plan_name;
        bag.contract_date=this.contract_date;
        let params = new FormData();
        let baggage = JSON.stringify(bag);
        params.append('baggage',baggage);

        const fileInput1 = document.getElementById('file1');
        if (fileInput1){console.log('fileInput1');
            if (fileInput1.files){console.log('fileInput1.files');
                let filer1=fileInput1.files;
                let l1=filer1.length;console.log('fileInput1.length='+l1);
                if (l1>0){
                    params.append("meter_slip", filer1[0]);
                }
            }
        }

        //console.log(JSON.stringify(params));
        //Ajaxリクエスト
        axios.post(this.$baseUrl + '/api/activities/switch100/setCheck',params,config)
        .then(function(res){
            console.log('sendスタート2');
          if(res.data.status == true){
            this.inputArea = false
            this.compArea = true
          }else{
            this.spinner=false;
            if(res.data.error == 1 ) {
                this.result = '会員認証ができませんでした。'
            }else if(res.data.error == 2){
                this.result = '今年度の登録は完了しています。'
            }else if(res.data.error == 3){
                this.result = '画像データに不備があります。'
            }else{
                this.result = '登録できませんでした。入力内容をご確認ください。'
            }
          }
         
        }.bind(this))
        .catch(function(error){
            this.spinner=false;
            console.log('sendスタート3');
          this.result = '通信エラーが発生しました。時間をおいて登録をお願いします。'
        }.bind(this))
      },

      showModal: function() {
          this.$ons.notification.confirm('再生可能エネルギー100%電気への切り替え・継続によるポイント獲得を申請します。<br>よろしいですか？')
          .then((response) => {
               if (response) {
                   this.spinner=true;
                   this.formSend()
               }else{
                   //キャンセル
                   this.spinner=false;
                   alert('キャンセルしました。')
               }
            });

        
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
        if (type != 'image/jpeg' && type != 'image/png') {
            errors += '.jpeg、.jpg、.pngのいずれかのファイルのみ許可されています\n'
        }

        if (errors) {
            //errorsが存在する場合は内容をalert
            alert(errors)
            //valueを空にしてリセットする
            event.currentTarget.value = ''
            this.meter_slip = ''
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

        reset_upload: function (q){
            if(q == 'meter_slip'){
                this.meter_slip = '';
                this.fake_text_box1 = '';
                this.isDisplay1 = false;
            }

        },

        push: function(page, key) {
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



	},
    mounted() {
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

    extend('before_today', {
        message:'「{_field_}」は今日以前の日付を選択してください',
        validate(value){
        let today = new Date();
        today = new Date(today.getFullYear(), today.getMonth(), today.getDate())
        let buy_date = new Date(value);
        buy_date = new Date(buy_date.getFullYear(), buy_date.getMonth(), buy_date.getDate())
        //alert(buy_date)
        if(buy_date <= today){
            return true;
        }
        }
        
    });

    extend('this_year', {
         validate: 
            function (value) {
                let today = new Date();
                today = new Date(today.getFullYear(), today.getMonth(), today.getDate())
                let times = new Date(value);
                //console.log('times1:' + times);
                //times = new Date(times.getFullYear()+"/"+(times.getMonth()+1) + "/" + times.getDate()+" 00:00:00");
                times = new Date(times.getFullYear(), times.getMonth(), times.getDate())
                let start_date;
                if((today.getMonth() + 1) < 4 ){
                    start_date = new Date((today.getFullYear()-1),"3","1","00","00","00")
                }else if((today.getMonth() + 1) == 4 ){
                    start_date = new Date((today.getFullYear()-1),"3","1","00","00","00")
                }else{
                    start_date = new Date((today.getFullYear()-0),"3","1","00","00","00")
                }
                //  console.log('times2:' + times);
                //  console.log('start_date:' + start_date);
                if(times <= today && start_date <= times){
                    return true;
                }else{
                    return false;
                }
            }
        ,
        message:'「{_field_}」は今日以前かつ前年度の4月1日以降の日付を選択してください',
        
    });

    extend('max_value', {
        params: ["maxValue"],
        validate: (value, { maxValue }) => {
            if (value <= maxValue) {
            return true;
            }
            return false;
        },
        message: '「{_field_}」は最大値を超えています。'
    });

    extend('min_value', {
        params: ["minValue"],
        validate: (value, { minValue }) => {
            if (value >= minValue) {
            return true;
            }
            return false;
        },
        message: '「{_field_}」は1以上の数値を入力してください。'
    });

    extend('numeric', {
        validate: (value) => {
            if (!isNaN(value)) {
            return true;
            }
            return false;
        },
        message: '「{_field_}」は数値を入力してください。'
    });
    
    extend('length',length);
    extend('regex',regex);
    extend('regex_hira',regex);
    extend('regex_mem_num',regex);
    extend('regex_zip1_num',regex);
    extend('regex_zip2_num',regex);
    extend('regex_chuo',regex);
    extend('max',max);
    extend('min',min);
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
  
    });

    this.getInitData();
  


       

        
	},

}
</script>

<style scoped>
    table.perform {
        width:100%;
        margin: 10px auto;
        padding: 0 10px;
    }

    .std_box {
        background-color:#ddece5;
        margin:10px auto;
        width:95%;
    }

    table.perform td,
    table.perform th {
        border-bottom:1px solid #0B8886;
        padding: 10px;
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

.form-check-label{
    font-size:20px;
    padding:10px 0;
}

</style>
