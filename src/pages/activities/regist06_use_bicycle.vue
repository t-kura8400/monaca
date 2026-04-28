<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">コミュニティサイクルの利用</div>
		  
    <section>
        <ul>
            <li>「ドコモ・バイクシェア」を利用してポイントを獲得してください（3カ月前までさかのぼって申請することができます）。</li>
            <li>その月に複数人で利用した場合は、人数分繰り返し申請してください（エコアクト登録住所にお住いの家族のみが対象となります）。</li>
            <li>利用回数1回につき{{pointPerTime}}Pを獲得することができますが、獲得できるポイントの上限は1ヶ月につき{{monthlyTimesLimit * pointPerTime}}P（{{monthlyTimesLimit}}回分）です。</li>
            <li v-show="content" class="text-danger">{{content}}</li>
        </ul>
    </section>
    <section v-show="inputArea">
        <div class="border" style="width:80%">
            この月のポイント＝{{currentPoint}}P
            <div style="font-size:60%">事務局の確認が完了した場合の獲得ポイントです</div>
        </div>
        <div>
          <ValidationObserver v-slot="ObserverProps">
          <form name="hinohara">
            <div class="mb-2"><span>■利用者のお名前</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list>
                <v-ons-list-item>
              <span>姓：</span>
              <ValidationProvider name="利用者のお名前（姓）" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="sirname">
                  <v-ons-input type="text" name="sirname" v-model="sirname" class="form-control" aria-label="姓"></v-ons-input>
              </ValidationProvider>
              </v-ons-list-item>
              <v-ons-list-item>
              <span>名：</span>
              <ValidationProvider name="利用者のお名前（名）" mode="eager" :rules="{required:true}" v-slot="ProviderProps" vid="firstname">
                  <v-ons-input type="text" name="firstname" v-model="firstname" class="form-control" aria-label="名"></v-ons-input>
              </ValidationProvider>
              </v-ons-list-item>
            </v-ons-list>
            <div class="alert-text">{{ ObserverProps.errors.sirname | errmessage }}</div>
            <div class="alert-text">{{ ObserverProps.errors.firstname | errmessage }}</div>

            ■入力する年月
            <div class="text-center">
              <v-ons-select v-model="monthSelect" @change="changeSelect" class="btn_select">
                <option v-for="(selectMonth, index) in selectMonths" :key="selectMonth.id" :value="selectMonth.date">{{selectMonth.label}}</option>
              </v-ons-select>
            </div>
            <div class="indent-7th" style="font-size:80%; padding-bottom:1px;">
                注1：入力期限は{{inputLimit}}月末です。</div>
            <div class="alert-text indent-7th" style="font-size:80%">
                注2：入力期限の間際に申請した場合、内容に誤りがあると、再度の申請の際に入力期限を超え申請できなくなることがありますのでご注意ください。
            </div>
            
            <div class="mb-2"><span>■当該月の利用回数</span><span class="alert-text-dark">【必須】</span></div>
            <v-ons-list class="mb-2">
                <v-ons-list-item>
                    <ValidationProvider name="利用回数" :rules="{required:true,numeric:true,min_value:1}" v-slot="ProviderProps" vid="times">
                        <input type="number" class="date_input" name="times" v-model.number="times" id="times"> 回
                    <div v-show="ProviderProps.errors[0]" class="alert-text">{{ ProviderProps.errors[0] }}</div>
                    </ValidationProvider>
                </v-ons-list-item>
            </v-ons-list>

            <div class="mb-2"><span>■利用履歴画面のアップロード（３ファイルまで）</span></div>
            <v-ons-list>
              <v-ons-list-item>
                <ValidationProvider name="１枚目利用履歴画面" :rules="{ required:true }" v-slot="ProviderProps" vid="use_image">
                    <div>①１枚目画像　<span class="alert-text-dark">【必須】</span></div>
                    <label class="upload_btn" for="file_upload1">
                      利用履歴画面を選択<br>／撮影する
                      <input type="file" ref="image" name="use_image" id="file1" @change="validate_uploads1" accept=".jpg,.jpeg,.png,.pdf" onchange="$('#fake_text_box1').val($(this).prop('files')[0].name)">
                      <input type="text" id="file_upload1" value="ファイル選択" onClick="$('#file1').click();">
                    </label>
                    <div v-show="isDisplay1" class="errmsg">ファイル選択済み</div>
                      <input type="text" v-show="isDisplay1" id="fake_text_box1" v-model="fake_text_box1" value="" class="file_text" readonly onClick="$('#file1').click();">
                      <div class="text-danger text-center" style="font-size:75%" v-show="ele_slips">アップロード済</div>
                    <div v-show="isDisplay1">
                        <a href="javascript:void(0);" class="clear_link" v-on:click="reset_upload('use_image')">ファイルをクリア</a></div>
                    <div v-show="ProviderProps.errors[0]" class="alert_txt">{{ ProviderProps.errors[0] }}</div>
                  </ValidationProvider>
               </v-ons-list-item>
               <v-ons-list-item>
                  <ValidationProvider name="２枚目利用履歴画面" :rules="{ required:false }" v-slot="ProviderProps" vid="use_image2">
                    <div>②２枚目画像</div>
                    <label class="upload_btn" for="file_upload2">
                      利用履歴画面を選択<br>／撮影する
                      <input type="file" ref="image" name="use_image2" id="file2" @change="validate_uploads2" accept=".jpg,.jpeg,.png,.pdf" onchange="$('#fake_text_box2').val($(this).prop('files')[0].name)">
                      <input type="text" id="file_upload2" value="ファイル選択" onClick="$('#file2').click();">
                    </label>
                    <div v-show="isDisplay2" class="errmsg">ファイル選択済み</div>
                      <input type="text" v-show="isDisplay2" id="fake_text_box2" v-model="fake_text_box2" value="" class="file_text" readonly onClick="$('#file2').click();">
                      <div class="text-danger text-center" style="font-size:75%" v-show="ele_slips">アップロード済</div>
                    <div v-show="isDisplay2">
                        <a href="javascript:void(0);" class="clear_link" v-on:click="reset_upload('use_image2')">ファイルをクリア</a></div>
                    <div v-show="ProviderProps.errors[0]" class="alert_txt">{{ ProviderProps.errors[0] }}</div>
                   </ValidationProvider>
                 </v-ons-list-item>
                 <v-ons-list-item>
                  <ValidationProvider name="３枚目利用履歴画面" :rules="{ required:false }" v-slot="ProviderProps" vid="use_image3">
                    <div>③３枚目画像</div>
                    <label class="upload_btn" for="file_upload3">
                      利用履歴画面を選択<br>／撮影する
                      <input type="file" ref="image" name="use_image3" id="file3" @change="validate_uploads3" accept=".jpg,.jpeg,.png,.pdf" onchange="$('#fake_text_box3').val($(this).prop('files')[0].name)">
                      <input type="text" id="file_upload3" value="ファイル選択" onClick="$('#file3').click();">
                    </label>
                    <div v-show="isDisplay3" class="errmsg">ファイル選択済み</div>
                      <input type="text" v-show="isDisplay3" id="fake_text_box3" v-model="fake_text_box3" value="" class="file_text" readonly onClick="$('#file3').click();">
                      <div class="text-danger text-center" style="font-size:75%" v-show="ele_slips">アップロード済</div>
                    <div v-show="isDisplay3">
                        <a href="javascript:void(0);" class="clear_link" v-on:click="reset_upload('use_image3')">ファイルをクリア</a></div>
                    <div v-show="ProviderProps.errors[0]" class="alert_txt">{{ ProviderProps.errors[0] }}</div>
                   </ValidationProvider>
                 </v-ons-list-item>


                    <div class="indent-6th">注：「ドコモ・バイクシェア」の利用履歴画面のスクリーンショットを撮り、アップロードしてください。JPEG、JPG、PNG、PDFファイルを最大3ファイルまでアップロードすることができます。</div>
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
                    コミュニティサイクルの利用によるポイント獲得を申請します。エコアクト登録住所にお住いの家族のみが対象となります。<br>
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

    <div align="center">
        <v-ons-button class="btn_style" @click="pageStack.pop()">取り組み一覧へ戻る</v-ons-button>
    </div>
  </v-ons-page>
</template>

<script>
import { ValidationObserver, ValidationProvider, extend, localize } from 'vee-validate';
import { required, email, length, regex, max, min, required_if, confirmed } from 'vee-validate/dist/rules';

import jQuery from "jquery";

import howToDoCoMoUse from './howToDoCoMoUse.vue';

export default {
  props: ['pageStack'],

    data() {
    return {
        inputArea:true,
        compArea:false,

        monthSelect:'', //入力する年月の初期値{{$initYYMM}}
        selectMonths:[],//{!!$listString!!}
        cTimes:0,
        sirname:'',
        firstname:'',
        active_year:"",//{{$active_year}}
        active_month:"",//{{$active_month}}
        times:'',
        use_image:'',
        use_image2:'',
        use_image3:'',
        
        uploadFile1: null,
        uploadFile2: null,
        uploadFile3: null,

        isDisplay1:false,
        isDisplay2:false,
        isDisplay3:false,

        fake_text_box1:'',
        fake_text_box2:'',
        fake_text_box3:'',

        result:'',

        howtoLinks:[
        { link:howToDoCoMoUse, title:'利用履歴画面のサンプル'},
        ],

        monthlyTimesLimit:5,
        pointPerTime:30,
        content:'',
            
        spinner:false,

    }

  },
    components: {
    ValidationProvider,
    ValidationObserver,
  },
    computed: {
      inputLimit: function() {
        let selectDate = new Date(this.monthSelect.substr(0,4) + '/' + this.monthSelect.substr(4,2) + '/01')
        let result = selectDate.setMonth(selectDate.getMonth() + 4)
        result = new Date(result)
        return result.getMonth()
      },
      inputMonth: function() {
        let selectDate = new Date(this.monthSelect.substr(0,4) + '/' + this.monthSelect.substr(4,2) + '/01')
        let result = selectDate.setMonth(selectDate.getMonth() + 0)
        result = new Date(result)
        return result.getMonth() + 1
      },
      currentPoint: function() {
        return this.cTimes * this.pointPerTime
      },


    },
	methods: {
        changeSelect: function(){
            const dateValue = this.monthSelect
            this.getInitData(dateValue)
        },
        getInitData: function(yyyymm){
          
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
            'yyyymm':yyyymm,
        }
        //console.log(JSON.stringify(this.param))
        //console.log('%j', this.param)
        axios.post(this.$baseUrl + '/api/activities/usebicycle', this.param,this.config)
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

                this.cTimes = this.getData.current_times
                this.monthSelect = this.getData.initYYMM
                this.selectMonths = JSON.parse(this.getData.listString)
                this.dispflag = this.getData.dispflag

                this.active_year = this.getData.active_year
                this.active_month = this.getData.active_month

                this.inputMonth=this.getData.active_month

                this.monthlyTimesLimit = this.getData.monthlyTimesLimit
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
        bag.sirname=this.sirname;
        bag.firstname=this.firstname;
        bag.monthSelect=this.monthSelect;
        bag.times=this.times;
        let params = new FormData();
        let baggage = JSON.stringify(bag);
        params.append('baggage',baggage);

        const fileInput1 = document.getElementById('file1');
        if (fileInput1){console.log('fileInput1');
            if (fileInput1.files){console.log('fileInput1.files');
                let filer1=fileInput1.files;
                let l1=filer1.length;console.log('fileInput1.length='+l1);
                if (l1>0){
                    params.append("use_image", filer1[0]);
                }
            }
        }
        const fileInput2 = document.getElementById('file2');
        if (fileInput2){console.log('fileInput2');
            if (fileInput2.files){console.log('fileInput2.files');
                let filer2=fileInput2.files;
                let l2=filer2.length;console.log('fileInput2.length='+l2);
                if (l2>0){
                    params.append("use_image2", filer2[0]);
                }
            }
        }
        const fileInput3 = document.getElementById('file3');
        if (fileInput3){console.log('fileInput3');
            if (fileInput3.files){console.log('fileInput3.files');
                let filer3=fileInput3.files;
                let l3=filer3.length;console.log('fileInput3.length='+l3);
                if (l3>0){
                    params.append("use_image3", filer3[0]);
                }
            }
        }

//console.log(JSON.stringify(params));
        //Ajaxリクエスト
        axios.post(this.$baseUrl + '/api/activities/usebicycle/setCheck',params,config)
        .then(function(res){
            console.log('sendスタート2');
          if(res.data.status == true){
            this.spinner=false;
            this.inputArea = false
            this.compArea = true
          }else{
            if(res.data.error == 1 ) {
                this.spinner=false;
                this.result = '会員認証ができませんでした。'
            // }else if(res.data.error == 2){
            //     this.result = '入力いただいたお名前はすでに登録されています。'
            }else if(res.data.error == 3){
                this.spinner=false;
                this.result = '画像データに不備があります。'
            }else{
                this.spinner=false;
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
          this.$ons.notification.confirm('コミュニティサイクルの利用によるポイント獲得を申請します。エコアクト登録住所にお住いの家族のみが対象となります。<br>よろしいですか？')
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
            this.use_image3 = ''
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
            if(q == 'use_image'){
                this.use_image = '';
                this.fake_text_box1 = '';
                this.isDisplay1 = false;
            }else if(q == 'use_image2'){
                this.use_image2 = '';
                this.fake_text_box2 = '';
                this.isDisplay2 = false;
            }else if(q == 'use_image3'){
                this.use_image3 = '';
                this.fake_text_box3 = '';
                this.isDisplay3 = false;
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
         validate: 
            function (value) {
                let today = new Date();
                let times = new Date(value);
                //console.log('times1:' + times);
                times = new Date(times.getFullYear()+"/"+(times.getMonth()+1) + "/" + times.getDate()+" 00:00:00");
                let start_date;
                if((today.getMonth() + 1) < 4 ){
                    start_date = new Date((today.getFullYear()-2) + '-04-01 00:00:00')
                }else{
                    start_date = new Date((today.getFullYear()-1) + '-04-01 00:00:00')
                }
                //  console.log('times2:' + times);
                //  console.log('start_date:' + start_date);
                if(times < today && start_date <= times){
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

</style>
