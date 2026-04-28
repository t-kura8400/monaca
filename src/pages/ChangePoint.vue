<template>
  <v-ons-page>
    <div class="page-title">商品一覧</div>
    <div class="text-center mb-4 border" style="width:80%" v-show="role==5">
        <div class="page-sub-title mb-2">現在交換できるポイント</div>
        <div class="text-center">{{Number(points).toLocaleString()}}ポイント</div>
    </div>
    <div class="mb-4 border" style="width:80%" v-show="role > 0 && role<5 && appFlag!=2">
        <div class="text-start text-danger">現在、仮登録または住所変更申請中のため、商品の交換はできません。</div>
    </div>
    <div class="mb-4 border" style="width:80%" v-show="role > 0 && appFlag==2">
        <div class="text-danger text-start">現在、参加登録の申請が承認されていないため、商品を交換することはできません。<br>
        <span class="text-danger">★</span>エコアクト内通知・メールでお送りした「参加登録申請が承認されませんでした」をご確認ください。</div>
    </div>

    <v-ons-card>
    <div v-for="(plist, index) in plists" :key="plist.t1">
      <img :src="'https://www.chuo-ecoact.jp/images/point_redeem/'+plist.img_url1" :alt="plist.title" style="width: 100%">
      <div class="title">{{plist.title}}</div>
      <div class="content">
        <div align="right" style="margin:10px 5px" v-show="role > 4">
            <div class="text-danger" v-show="pointRestricted">ポイント交換制限中</div>
            <v-ons-button style="background-color:#58a17d" v-show="pointRestricted" disabled>交換</v-ons-button>
            <v-ons-button style="background-color:#58a17d" @click="openSafariChange(plist.t1)" v-show="!pointRestricted">交換</v-ons-button>
        </div>
        <v-ons-list>
          <v-ons-list-header class="p_text">詳細</v-ons-list-header>
          <v-ons-list-item v-html="plist.comments_app" class="p_text"></v-ons-list-item>
          <v-ons-list-item class="p_text">
            <div align="left" style="margin:10px 5px" v-show="!plist.btn_text1==''">
            <v-ons-button style="background-color:#58a17d" @click="openSafari(plist.btn_url1, false)">{{plist.btn_text1}}</v-ons-button><br>
            </div>
            
            <div align="left" style="margin:10px 5px" v-show="!plist.btn_text2==''">
            <v-ons-button style="background-color:#58a17d" @click="openSafari(plist.btn_url2, false)">{{plist.btn_text2}}</v-ons-button><br>
            </div>

            <div align="left" style="margin:10px 5px" v-show="!plist.btn_text3==''">
            <v-ons-button style="background-color:#58a17d" @click="openSafari(plist.btn_url3, false)">{{plist.btn_text3}}</v-ons-button>
            </div>
          </v-ons-list-item>
          <v-ons-list-item class="p_text">必要なポイント：{{plist.point.toLocaleString()}}P</v-ons-list-item>
          <v-ons-list-item class="p_text">残り：{{plist.stock.toLocaleString()}}個</v-ons-list-item>
        </v-ons-list>
      </div>
      <hr style="margin:40px 0">
    </div>
    </v-ons-card>
    <hr>
    <ul>
        <li>商品は予告なく変更されることがあります。</li>
        <li>中央区外へ転出した後に商品を受け取ることはできません。必ず中央区から転出する前に交換の申請をしてください。</li>
        <li>中央区以外への商品の郵送はいかなる理由があっても受付できませんのでご了承ください。</li>
    </ul>
  </v-ons-page>
</template>

<script>
export default {
  props: ['pageStack'],

  data() {
    return {
        plists:[],
        role:0,
        pointRestricted:false,
        appFlag:0,
        points:0,


      
    };
  },
  components: {

  },
  created : function(){
    //this.getLists();
  },

  mounted: function() {
      this.getLists();
      this.role = this.getLoginStatus;
      this.getPointRestricted();
 
    
    
  },

  methods: {
    getLists() {
        axios.get(this.$baseUrl + '/api/privilege', {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type': 'application/json',
            },
        }).then(response => {
        //alert('OK:' + response.status)
        this.plists = response.data
        //this.plists.splice()
         //console.log(JSON.stringify( this.plists))
        // console.log('replaceTag1')

        //document.addEventListener('DOMContentLoaded', function(event) {
        if (this.$ons.platform.isIOS()) {
            let arrATag = document.getElementsByTagName('a');
            if (arrATag.length > 0) {
                // console.log('replaceTag2')
                replaceATag(arrATag);
            }
        }
        //}, false);

        function replaceATag(arrATag){
            for(let i = 0; i < arrATag.length; i++) {
                (function(a) {
                let href = a.href;
                a.href = '#';
                a.onclick = function(){
                    let ref = window.open(href, '_blank', 'location=yes, toolbarposition=top');
                    return false;
                }
                })(arrATag[i]);
                // console.log('replaceTag3')
            }
        }   


    }).catch(error => {
        //alert('error9:'+ error)
        this.plists = [{
            't1':1,
            'title':'通信エラーが発生しました。',
            
        }]
    });
    },

    getPointRestricted: function(){
        this.config = {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type':'application/json;charset=utf-8;',
            }
        },
        //パラメーターの設定
        this.param = {
            'email': localStorage.getItem('email'),
            'app_token': localStorage.getItem('app_token')
        }
        axios.post(this.$baseUrl + '/api/privilege', this.param,this.config)
        .then(function(response){
            if(response.data.status == true){
                this.pointRestricted = false;//制限しない
            }else{
                this.pointRestricted = true;//制限する
            }
            this.appFlag = response.data.appFlag;
            this.points = response.data.points;
        }.bind(this))
        .catch(function(error){
            this.result = '取得エラー'
            console.log('error:' + error)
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
    },
    p_change_web(id) {
        let target="_blank";
        //let options ="location=no, closebuttoncolor=#66b091,closebuttoncaption=完了,toolbar=yes,toolbarcolor=#d7ffe0, toolbartranslucent=yes, toolbarposition=top, navigationbuttoncolor=#66b091, usewkwebview=yes, clearsessioncache=yes, clearcache=yes";
        let options ="location=no, closebuttoncolor=#66b091,closebuttoncaption=完了,toolbar=yes,toolbarcolor=#d7ffe0, toolbartranslucent=no, navigationbuttoncolor=#66b091,toolbarposition=top, usewkwebview= yes";

        let url = '/home/hopix673isewoj/point_redeem';
        cordova.InAppBrowser.open(this.$baseUrl + url + id +'/' + localStorage.getItem('app_token'), target, options);
    },
    openSafariChange(id){
        let url = this.$baseUrl + '/home/hopix673isewoj/point_redeem'+ id +'/' + localStorage.getItem('app_token');

        SafariViewController.isAvailable(function (available) {
            if (available) {
            
            SafariViewController.show({
                    url: url,
                    hidden: false,
                    animated: false,
                    transition: 'curl',
                    enterReaderModeIfAvailable: false,
                    tintColor: "#deefe7",
                    barColor: "#deefe7",
                    controlTintColor: "#4b876e"
                },
                function(result) {
                    if (result.event === 'opened') {
                    //console.log('opened');
                    //１日前を取得
                    let today = new Date();
                    today.setDate(today.getDate() - 1)
                    let year1 = today.getFullYear();
                    let month1 = today.getMonth() + 1;
                    month1 = ( '00' + month1 ).slice( -2 );
                    let day1 = today.getDate();
                    let today2 = year1 + "-" + month1 + "-" + day1;
                    console.log(today2)
                    //app_token を１日前に設定
                    localStorage.setItem('app_date', today2);
                    } else if (result.event === 'loaded') {
                    //console.log('loaded');
                    } else if (result.event === 'closed') {
                    //console.log('closed');
                    }
                },
                function(msg) {
                    console.log("KO: " + msg);
                })
            } else {
            // potentially powered by InAppBrowser because that (currently) clobbers window.open
            window.open(url, '_blank', 'location=yes, usewkwebview= yes');
            }
        })
    },
    openSafari(url, mode){
        if(mode == true){
            url = this.$baseUrl + url;
        }else{
            url = url;
        }
        
        //console.log(url)

        SafariViewController.isAvailable(function (available) {
            if (available) {
            
            SafariViewController.show({
                    url: url,
                    hidden: false,
                    animated: false,
                    transition: 'curl',
                    enterReaderModeIfAvailable: false,
                    tintColor: "#deefe7",
                    barColor: "#deefe7",
                    controlTintColor: "#4b876e"
                },
                function(result) {
                    if (result.event === 'opened') {
                    //console.log('opened');
                    //１日前を取得
                    let today = new Date();
                    today.setDate(today.getDate() - 1)
                    let year1 = today.getFullYear();
                    let month1 = today.getMonth() + 1;
                    month1 = ( '00' + month1 ).slice( -2 );
                    let day1 = today.getDate();
                    let today2 = year1 + "-" + month1 + "-" + day1;
                    console.log(today2)
                    //app_token を１日前に設定
                    localStorage.setItem('app_date', today2);
                    } else if (result.event === 'loaded') {
                    //console.log('loaded');
                    } else if (result.event === 'closed') {
                    //console.log('closed');
                    }
                },
                function(msg) {
                    console.log("KO: " + msg);
                })
            } else {
            // potentially powered by InAppBrowser because that (currently) clobbers window.open
            window.open(url, '_blank', 'location=yes, usewkwebview= yes');
            }
        })
    },
    
    
  },
};

</script>



<style scoped>
.p_text {
    font-size:20px;
}

.content {
    width:100%;
}

.title {
    font-size:22px;
    font-weight:bold;
    margin: 15px 0;
}
</style>
