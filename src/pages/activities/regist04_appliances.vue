<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">省エネ家電への買い換え</div>
		  
    <section>
        <ul>
            <li>古い家電を環境省が指定する「省エネ家電」に買い換えてポイントを獲得してください（エコアクト登録住所で使用する家電のみが対象となります）。</li>
            <li v-for="link in links" :key="link.title">買い換える家電の<a href="javascript:void(0);" @click="push(link.file,link.title, link.head_title)">{{link.title}}</a>することができます（1,000～{{energy_p_setting5.toLocaleString()}}P） 。</li>
            <li v-show="'{{content}}'!==''" class="text-danger">{{content}}</li>
            <li>毎年、4月から翌年の3月までの間に購入した家電を1回申請することができます（申請期間は、4月から翌年の4月末までです）。</li>
        </ul>
    </section>
    <section v-show="inputArea && !confRegist">
        <div>
          <ValidationObserver v-slot="ObserverProps">
          <form name="hinohara">
            <div class="mb-2"><span>■購入機器の型番</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list>
                <v-ons-list-item>
                <ValidationProvider name="購入機器の型番" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="model_number">
                <v-ons-input type="text" name="model_number" v-model="model_number" class="form-control" aria-label="購入機器の型番"></v-ons-input>
              </ValidationProvider>
              </v-ons-list-item>
            </v-ons-list>
            <div class="alert-text">{{ ObserverProps.errors.model_number | errmessage }}</div>
            
            <div class="mb-2"><span>■省エネ性能</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list>
                <v-ons-list-item>
                    <ValidationProvider name="省エネ性能" mode="eager" :rules="{required:true,numeric, min_value:1,max_value:5}" v-slot="ProviderProps" vid="energy_perform">
                    <input type="number" name="energy_perform" v-model.number="energy_perform" id="energy_perform" style="width:150px;font-size:20px;">
                    <div class="indent-6th">注：省エネラベルに記載されている1.0～5.0の数値を入力してください。</div>
                    <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                    </ValidationProvider>
                </v-ons-list-item>
            </v-ons-list>
            <div class="mb-2"><span>■購入日</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list>
                <v-ons-list-item>
                    <ValidationProvider name="購入日" :rules="{required:true,before_today:true,this_year:true}" v-slot="ProviderProps" vid="purchase_date">
                        <input type="date" class="date_input" name="purchase_date" v-model="purchase_date" id="purchase_date">
                    <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                    </ValidationProvider>
                </v-ons-list-item>
            </v-ons-list>

            <div class="mb-2"><span>■購入日が分かる領収書またはレシートのアップロード</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list>
                <v-ons-list-item>
                <ValidationProvider name="領収書またはレシート" :rules="{ required:true }" v-slot="ProviderProps" vid="invoice_image">
                    <label class="upload_btn" for="file_upload1">
                      領収書またはレシートを選択<br>／撮影する
                      <input type="file" ref="image" name="invoice_image" id="file1" @change="validate_uploads1" accept=".jpg,.jpeg,.png,.pdf" onchange="$('#fake_text_box1').val($(this).prop('files')[0].name)">
                      <input type="text" id="file_upload1" value="ファイル選択" onClick="$('#file1').click();">
                    </label>
                    <div v-show="isDisplay1" class="errmsg">ファイル選択済み</div>
                      <input type="text" v-show="isDisplay1" id="fake_text_box1" v-model="fake_text_box1" value="" class="file_text" readonly onClick="$('#file1').click();">
                    <div v-show="isDisplay1">
                        <a href="javascript:void(0);" class="clear_link" v-on:click="reset_upload('invoice_image')">ファイルをクリア</a></div>
                    <div v-show="ProviderProps.errors[0]" class="alert_txt">{{ ProviderProps.errors[0] }}</div>
                  </ValidationProvider>
                  <div class="indent-6th">注：JPEG、JPG、PNG、PDFファイルをアップロードすることができます。</div>
                  </v-ons-list-item>
            </v-ons-list>

            <div class="mb-2"><span>■購入機器の型番が分かる納品書または保証書のアップロード</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list>
                <v-ons-list-item>
                <ValidationProvider name="納品書または保証書" :rules="{ required:true }" v-slot="ProviderProps" vid="invoice_image2">
                    <label class="upload_btn" for="file_upload2">
                      納品書または保証書を選択<br>／撮影する
                      <input type="file" ref="image" name="invoice_image2" id="file2" @change="validate_uploads2" accept=".jpg,.jpeg,.png,.pdf" onchange="$('#fake_text_box2').val($(this).prop('files')[0].name)">
                      <input type="text" id="file_upload2" value="ファイル選択" onClick="$('#file2').click();">
                    </label>
                    <div v-show="isDisplay2" class="errmsg">ファイル選択済み</div>
                      <input type="text" v-show="isDisplay2" id="fake_text_box2" v-model="fake_text_box2" value="" class="file_text" readonly onClick="$('#file2').click();">
                    <div v-show="isDisplay2">
                        <a href="javascript:void(0);" class="clear_link" v-on:click="reset_upload('invoice_image2')">ファイルをクリア</a></div>
                    <div v-show="ProviderProps.errors[0]" class="alert_txt">{{ ProviderProps.errors[0] }}</div>
                  </ValidationProvider>
                  <div class="indent-6th">注：JPEG、JPG、PNG、PDFファイルをアップロードすることができます。</div>
                  </v-ons-list-item>
            </v-ons-list>

            <div class="mb-2"><span>■その他、必要な画像がありましたらアップロードしてください。</span></div>
            <v-ons-list>
                <v-ons-list-item>
                <ValidationProvider name="その他の画像" :rules="{ required:false }" v-slot="ProviderProps" vid="invoice_image3">
                    <label class="upload_btn" for="file_upload3">
                      その他の画像を選択<br>／撮影する
                      <input type="file" ref="image" name="invoice_image3" id="file3" @change="validate_uploads3" accept=".jpg,.jpeg,.png,.pdf" onchange="$('#fake_text_box3').val($(this).prop('files')[0].name)">
                      <input type="text" id="file_upload3" value="ファイル選択" onClick="$('#file3').click();">
                    </label>
                    <div v-show="isDisplay3" class="errmsg">ファイル選択済み</div>
                      <input type="text" v-show="isDisplay3" id="fake_text_box3" v-model="fake_text_box3" value="" class="file_text" readonly onClick="$('#file3').click();">
                    <div v-show="isDisplay3">
                        <a href="javascript:void(0);" class="clear_link" v-on:click="reset_upload('invoice_image3')">ファイルをクリア</a></div>
                    <div v-show="ProviderProps.errors[0]" class="alert_txt">{{ ProviderProps.errors[0] }}</div>
                  </ValidationProvider>
                  <div class="indent-6th">注：JPEG、JPG、PNG、PDFファイルをアップロードすることができます。</div>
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
                    省エネ家電への買い換えによるポイント獲得を申請します。エコアクト登録住所で使用する家電のみが対象となります。<br>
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
        <p>入力内容と書類を中央区環境土木部環境土木部環境課ゼロカーボン推進係で確認したあと、間違いがなければ最長5日程度（土日祝日を除く）でポイントが加算されます。ポイントが加算された後は通知でお知らせします。</p>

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

import expl04 from './expl/expl04.vue';

export default {
  props: ['pageStack'],

    data() {
    return {
        inputArea:true,
        compArea:false,
        confRegist:false,

        model_number:'',
        energy_perform:'',
        purchase_date:'',
        invoice_image:'',
        invoice_image2:'',
        invoice_image3:'',
        
        uploadFile1: null,
        isDisplay1:false,
        fake_text_box1:'',

        uploadFile2: null,
        isDisplay2:false,
        fake_text_box2:'',

        uploadFile3: null,
        isDisplay3:false,
        fake_text_box3:'',

        result:'',

        energy_p_setting5:3000,
        content:'',

        links:[
            {
            file:expl04,
            title:'省エネ性能が高いほど、多くのポイントを獲得',
            head_title:'省エネ家電への買い替え',
            }
        ],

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
        axios.post(this.$baseUrl + '/api/activities/appliances', this.param,this.config)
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
                this.energy_p_setting5 = this.getData.energy_p_setting5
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
        bag.model_number=this.model_number;
        bag.energy_perform=this.energy_perform;
        bag.purchase_date=this.purchase_date;
        let params = new FormData();
        let baggage = JSON.stringify(bag);
        params.append('baggage',baggage);

        const fileInput1 = document.getElementById('file1');
        if (fileInput1){console.log('fileInput1');
            if (fileInput1.files){console.log('fileInput1.files');
                let filer1=fileInput1.files;
                let l1=filer1.length;console.log('fileInput1.length='+l1);
                if (l1>0){
                    params.append("invoice_image", filer1[0]);
                }
            }
        }

        const fileInput2 = document.getElementById('file2');
        if (fileInput2){console.log('fileInput2');
            if (fileInput2.files){console.log('fileInput2.files');
                let filer2=fileInput2.files;
                let l2=filer2.length;console.log('fileInput2.length='+l2);
                if (l2>0){
                    params.append("invoice_image2", filer2[0]);
                }
            }
        }

        const fileInput3 = document.getElementById('file3');
        if (fileInput3){console.log('fileInput3');
            if (fileInput3.files){console.log('fileInput3.files');
                let filer3=fileInput3.files;
                let l3=filer3.length;console.log('fileInput3.length='+l3);
                if (l3>0){
                    params.append("invoice_image3", filer3[0]);
                }
            }
        }

console.log(JSON.stringify(params));
        //Ajaxリクエスト
        axios.post(this.$baseUrl + '/api/activities/appliances/setCheck',params,config)
        .then(function(res){
            console.log('sendスタート2');
            this.spinner = false;
          if(res.data.status == true){
            this.inputArea = false
            this.compArea = true
            this.spinner = false;
          }else{
            if(res.data.error == 1 ) {
                this.result = '会員認証ができませんでした。'
            }else if(res.data.error == 2){
                this.result = '今年度の申請は完了しています。'
            }else if(res.data.error == 3){
                this.result = '画像データに不備があります。'
            }else if(res.data.error == 4){
                this.result = res.data.confYear + '年度の申請は完了しています。'
            }else if(res.data.error == 5){
                this.result = res.data.confYear + '申請可能な購入日は4月から翌年の4月末までです。'
            }else{
                this.result = '登録できませんでした。入力内容をご確認ください。'
            }
          }
         
        }.bind(this))
        .catch(function(error){
            console.log('sendスタート3');
            this.spinner = false;
          this.result = '通信エラーが発生しました。時間をおいて登録をお願いします。'
        }.bind(this))
      },

      showModal: function() {
          this.$ons.notification.confirm('省エネ家電への買い換えによるポイント獲得を申請します。エコアクト登録住所で使用する家電のみが対象となります。<br>よろしいですか？')
          .then((response) => {
               if (response) {
                   this.spinner = true;
                   this.formSend()
               }else{
                   //キャンセル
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
        if (type != 'image/jpeg' && type != 'image/png' && type != 'application/pdf') {
            errors += '.jpeg、.jpg、.png、.pdfのいずれかのファイルのみ許可されています\n'
        }

        if (errors) {
            //errorsが存在する場合は内容をalert
            alert(errors)
            //valueを空にしてリセットする
            event.currentTarget.value = ''
            this.invoice_image = ''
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
            this.invoice_image2 = ''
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

    validate_uploads3: function (event) {
        let file3 = event.target.files[0],
            name = file3.name,
            size = file3.size,
            type = file3.type,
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
            this.invoice_image3 = ''
            this.isDisplay3 = false
        }else{
            this.isDisplay3 = true
            this.fake_text_box3 = name
        }
        
        
        // 選択された File の情報を保存しておく
        event.preventDefault();
        let files = event.target.files;
        this.uploadFile3 = files[0];

    },

    reset_upload: function (q){
        if(q == 'invoice_image'){
            this.invoice_image = '';
            this.fake_text_box1 = '';
            this.isDisplay1 = false;
        }

    },

    push: function(page, key, head_title) {
        this.pageStack.push({
            extends: page,
            data() {
                return {
                    toolbarInfo: {
                    backLabel: '戻る',
                    title: head_title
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
                let purchase_date = new Date(value);
                //console.log('purchase_date1:' + purchase_date);
                //purchase_date = new Date(purchase_date.getFullYear()+"/"+(purchase_date.getMonth()+1) + "/" + purchase_date.getDate()+" 00:00:00");
                let start_date;
                if((today.getMonth() + 1) < 4 ){
                    //start_date = new Date((today.getFullYear()-1) + '-04-01 00:00:00')
                    start_date = new Date((today.getFullYear()-1),"3","1","00","00","00")
                }else if((today.getMonth() + 1) == 4 ){
                    //start_date = new Date((today.getFullYear()-1) + '-04-01 00:00:00')
                    start_date = new Date((today.getFullYear()-1),"3","1","00","00","00")
                }else{
                    //start_date = new Date((today.getFullYear()-0) + '-04-01 00:00:00')
                    start_date = new Date((today.getFullYear()-0),"3","1","00","00","00")
                }
                //  console.log('purchase_date2:' + purchase_date);
                //  console.log('start_date:' + start_date);
                if(start_date.getTime() <= purchase_date.getTime()){
                    return true;
                }else{
                    return false;
                }
            }
        ,
        message:'ご指定いただいた「{_field_}」の申請期間は終了しています',
        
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

</style>
