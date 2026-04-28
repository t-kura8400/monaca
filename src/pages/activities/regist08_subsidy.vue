<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">国や都の助成制度を活用した脱炭素化の取り組み</div>
		  
    <section>
        <ul>
            <li v-for="link in links" :key="link.title"><a href="javascript:void(0);" @click="push(link.file,link.title)">{{link.title}}</a>を参考に国や都の助成制度を活用して脱炭素化の取り組みを行ってポイントを獲得してください（エコアクト登録住所で使用する助成制度のみが対象となります）</li>
            <li>1回につき<span v-show="content">{{pointPerTime.toLocaleString()+'Pまたは'}}</span>2,000Pを獲得することができます。</li>
            <li v-show="content" class="text-danger">{{content}}</li>
            <li>毎年、4月から翌年の3月までの間に交付された助成金を対象として1回申請することができます（申請期間は、4月から翌年の4月末までです）。</li>
        </ul>
        <div @click="onClickTitle()" class="acc_title">《助成制度名一覧》<br>
            （タップすると表示されます）</div>
            <transition name="accordion">
            <div class="content" v-show="active">
                <ul>
                    <li>環-1 ZEH化等支援事業</li>
                    <li>環-2 断熱リフォーム支援事業</li>
                    <li>環-3 住宅の省エネ・省CO2加速化支援事業</li>
                    <li>経-1 ⾼効率給湯器導⼊促進による省エネ推進事業</li>
                    <li>経-5 CEV補助金</li>
                    <li>経-6 充電設備補助金</li>
                    <li>経-7 V2H充放電設備補助金</li>
                    <li>経-8 外部給電器補助金</li>
                    <li>都-1 東京ゼロエミ住宅助成金事業等</li>
                    <li>都-2 ①家庭における太陽光発電導入促進事業</li>
                    <li>都-3 ②家庭における太陽光発電導入促進事業（パワーコンディショナ）</li>
                    <li>都-4 ③家庭における蓄電池導入促進事業</li>
                    <li>都-5 ④既存住宅における省エネ改修促進事業</li>
                    <li>都-6 ⑤熱と電気の有効利用促進事業</li>
                    <li>都-7 ⑥【R7】戸建住宅におけるV2H普及促進事業</li>
                    <li>都-8 家庭用燃料電池普及促進事業</li>
                    <li>都-21 FCV・EV・PHEV車両普及促進事業（車両）</li>
                    <li>都-22 電動バイクの普及促進事業</li>
                    <li>都-26 【R7】戸建住宅向け充電設備普及促進事業</li>
                    <li>都-27 FCV・EV・PHEV車両普及促進事業（外部給電器）</li>
                </ul>
            </div>
            </transition>
        </div> 
    </section>
    <section v-show="inputArea && !confRegist">
        <div>
          <ValidationObserver v-slot="ObserverProps">
          <form name="subsidy">
            <div class="mb-2"><span>■助成制度名</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list class="mb-2">
                <v-ons-list-item>
                    <ValidationProvider name="助成制度名" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="subsidy_program">
                        <v-ons-select class="form-select" name="subsidy_program" v-model="subsidy_program" aria-label="助成制度名">
                            <option value="">選択してください</option>
                            <option v-for="subsidy_item in subsidy_items" :key="subsidy_item.id" :value="subsidy_item.name">{{ subsidy_item.name }}</option>
                        </v-ons-select>
                    <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                    </ValidationProvider>
                </v-ons-list-item>
            </v-ons-list>

            <div class="mb-2"><span>■申請者名</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list>
                <v-ons-list-item>
              <span>姓：</span>
              <ValidationProvider name="申請者名（姓）" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="sirname">
                  <v-ons-input type="text" name="sirname" v-model="sirname" class="form-control" aria-label="姓"></v-ons-input>
              </ValidationProvider>
              </v-ons-list-item>
              <v-ons-list-item>
              <span>名：</span>
              <ValidationProvider name="申請者名（名）" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="firstname">
                  <v-ons-input type="text" name="firstname" v-model="firstname" class="form-control" aria-label="名"></v-ons-input>
              </ValidationProvider>
              </v-ons-list-item>
            </v-ons-list>
            <div class="alert-text">{{ ObserverProps.errors.sirname | errmessage }}</div>
            <div class="alert-text">{{ ObserverProps.errors.firstname | errmessage }}</div>
            
            <div class="mb-2"><span>■助成金額</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list class="mb-2">
                <v-ons-list-item>
                    <ValidationProvider name="助成金額" mode="eager" :rules="{required:true,numeric:true,min_value:1}" v-slot="ProviderProps" vid="amount">
                    <v-ons-input type="text" name="amount" v-model.number="amount" id="amount" aria-label="助成金額" @input="changeYenFormat" @keyup="changeYenFormat"></v-ons-input><br>
                    <div class="yen_format">{{amount_disp}}</div>
                    <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                    </ValidationProvider>
            </v-ons-list-item>
            </v-ons-list>

            <div class="mb-2"><span>■交付額確定日</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list class="mb-2">
                <v-ons-list-item>
                    <ValidationProvider name="交付額確定日" :rules="{required:true,before_today:true,start_date:true}" v-slot="ProviderProps" vid="issue_date">
                        <input type="date" class="date_input" name="issue_date" v-model="issue_date" id="issue_date" aria-label="交付額確定日">
                    <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                    </ValidationProvider>
                </v-ons-list-item>
            </v-ons-list>

            <div class="mb-2"><span>■助成金交付決定通知書等のアップロード</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list>
                <v-ons-list-item>
                  <ValidationProvider name="助成金交付決定通知書等" :rules="{ required:true }" v-slot="ProviderProps" vid="decision_notice">
                    <label class="upload_btn" for="file_upload1">
                      ファイルを選択<br>／撮影する
                      <input type="file" ref="image" name="decision_notice" id="file1" @change="validate_uploads1" accept=".jpg,.jpeg,.png" onchange="$('#fake_text_box1').val($(this).prop('files')[0].name)">
                      <input type="text" id="file_upload1" value="ファイル選択" onClick="$('#file1').click();">
                    </label>
                    <div v-show="isDisplay1" class="errmsg">ファイル選択済み</div>
                      <input type="text" v-show="isDisplay1" id="fake_text_box1" v-model="fake_text_box1" value="" class="file_text" readonly onClick="$('#file1').click();">
                      <div class="text-danger text-center" style="font-size:75%" v-show="ele_slips">アップロード済</div>
                    <div v-show="isDisplay1">
                        <a href="javascript:void(0);" class="clear_link" v-on:click="reset_upload('decision_notice')">ファイルをクリア</a></div>
                    <div v-show="ProviderProps.errors[0]" class="alert_txt">{{ ProviderProps.errors[0] }}</div>
                  </ValidationProvider>
                  <div class="indent-6th">注：助成金交付決定通知書等を撮影するか、スクリーンショットを撮り、アップロードしてください。</div>
                </v-ons-list-item>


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
                    国や都の助成制度を活用した脱炭素化の取り組みによるポイント獲得を申請します。エコアクト登録住所で使用する助成制度のみが対象となります。<br>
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

    <section v-show="confRegist">
        <hr>
        <h4 class="text-center text-primary fw-bold">今年度分は申請済です。<br>次回の申請は来年度以降にお願いします。</h4>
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

import expl08 from './expl/expl08.vue';

export default {
  props: ['pageStack'],

    data() {
    return {
        inputArea:true,
        compArea:false,
        confRegist:false,

        links:[
            {file:expl08,title:'解説'}
        ],

        subsidy_program:'',
        sirname:'',
        firstname:'',
        amount:'',
        issue_date:'',
        decision_notice:'',
        amount_disp:'',
        
        uploadFile1: null,
        isDisplay1:false,
        fake_text_box1:'',
        result:'',
        active:false,

        subsidy_items:[
            {id:1,name:'環-1 ZEH化等支援事業'},
            {id:2,name:'環-2 断熱リフォーム支援事業'},
            {id:3,name:'環-3 住宅の省エネ・省CO2加速化支援事業'},
            {id:4,name:'経-1 ⾼効率給湯器導⼊促進による省エネ推進事業'},
            {id:5,name:'経-5 CEV補助金'},
            {id:6,name:'経-6 充電設備補助金'},
            {id:7,name:'経-7 V2H充放電設備補助金'},
            {id:8,name:'経-8 外部給電器補助金'},
            {id:9,name:'都-1 東京ゼロエミ住宅助成金事業等'},
            {id:10,name:'都-2 ①家庭における太陽光発電導入促進事業'},
            {id:11,name:'都-3 ②家庭における太陽光発電導入促進事業（パワーコンディショナ）'},
            {id:12,name:'都-4 ③家庭における蓄電池導入促進事業'},
            {id:13,name:'都-5 ④既存住宅における省エネ改修促進事業'},
            {id:14,name:'都-6 ⑤熱と電気の有効利用促進事業'},
            {id:15,name:'都-7 ⑥【R7】戸建住宅におけるV2H普及促進事業'},
            {id:16,name:'都-8 家庭用燃料電池普及促進事業'},
            {id:17,name:'都-21 FCV・EV・PHEV車両普及促進事業（車両）'},
            {id:18,name:'都-22 電動バイクの普及促進事業'},
            {id:19,name:'都-26 【R7】戸建住宅向け充電設備普及促進事業'},
            {id:20,name:'都-27 FCV・EV・PHEV車両普及促進事業（外部給電器）'},

        ],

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
        axios.post(this.$baseUrl + '/api/activities/subsidy', this.param,this.config)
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

                this.confRegist = this.getData.conf_regist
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
        bag.subsidy_program=this.subsidy_program;
        bag.sirname=this.sirname;
        bag.firstname=this.firstname;
        bag.amount=this.amount;
        bag.issue_date=this.issue_date;
        let params = new FormData();
        let baggage = JSON.stringify(bag);
        params.append('baggage',baggage);

        const fileInput1 = document.getElementById('file1');
        if (fileInput1){console.log('fileInput1');
            if (fileInput1.files){console.log('fileInput1.files');
                let filer1=fileInput1.files;
                let l1=filer1.length;console.log('fileInput1.length='+l1);
                if (l1>0){
                    params.append("decision_notice", filer1[0]);
                }
            }
        }

        //console.log(JSON.stringify(params));
        //Ajaxリクエスト
        axios.post(this.$baseUrl + '/api/activities/subsidy/setCheck',params,config)
        .then(function(res){
            this.spinner=false;
            console.log('sendスタート2');
          if(res.data.status == true){
            this.inputArea = false
            this.compArea = true
          }else{
            if(res.data.error == 1 ) {
                this.result = '会員認証ができませんでした。'
            }else if(res.data.error == 2){
                this.result = '交付額確定日はすでに登録済みか申請期間外です。'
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
          this.$ons.notification.confirm('国や都の助成制度を活用した脱炭素化の取り組みによるポイント獲得を申請します。エコアクト登録住所で使用する助成制度のみが対象となります。<br>よろしいですか？')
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
            this.decision_notice = ''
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
            if(q == 'decision_notice'){
                this.decision_notice = '';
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


        changeYenFormat: function() {
            console.log(this.amount);
            const _string = String(this.amount);
            const _length = _string.length;
            const _digits = ['', '万', '億', '兆', '京', '垓'];
            let _result = '';
            let _results = [];

            for(let i = 0; i < Math.ceil(_length / 4); i++){
                _results[i] = Number(_string.substring(_length - i * 4, _length - (i + 1) * 4));
                console.log('_results[i]:'+_results[i]);
                if(_results[i] != 0){
                    _result = String(_results[i]).replace(/(\d)(?=(\d\d\d)+$)/g, '$1,') + _digits[i] + _result;
                 }
                 console.log('_result:'+_result);
            }
            this.amount_disp = _result + '円';
        },

        onClickTitle() {
            this.active = !this.active;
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

    extend('start_date', {
    message:'ご指定いただいた「{_field_}」の申請期間は終了しています',
        validate:
            function(value){
                let today = new Date();
                let month = today.getMonth()+1;
                let start_year="";
                if(month == 4){
                    start_year = today.getFullYear()-1;
                }else if(month < 4 ){
                    start_year = today.getFullYear()-1;
                }else{
                    start_year = today.getFullYear();
                }
                let start_date = new Date(start_year,"3","1","00","00","00");
                let check_date = new Date(value);
                //alert(today)
                if(start_date.getTime() <= check_date.getTime()){
                    return true;
                }
            }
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

.yen_format{
    margin:10px 0;
    padding:8px;
    background-color:#e7e9eb;
    font-weight:bold;
    height:1em;
}

.input_event {
    cursor:pointer;
}

.acc_title{
    margin:20px 0 20px 20px;
    background-color:#c5deff;
    padding:5px;
    color:#113565;
    text-align:center;
}

 .content {
   height: auto;
   overflow: hidden;
 }
 
 .accordion-enter-active,
 .accordion-leave-active {
   transition: height .3s;
 }
 
 .accordion-enter,
 .accordion-leave-to {
   height: 0;
 }

</style>
