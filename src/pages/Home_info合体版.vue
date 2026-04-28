<template>
  <v-ons-page>
    <v-ons-pull-hook
        threshold-height="380px"
        :action="refresh"
        @changestate="state = $event.state"
    >
      <span v-show="state === 'initial'"> 下に引くと、画面をリロードします </span>
      <span v-show="state === 'preaction'"> 離してください </span>
      <span v-show="state === 'action'"> 読み込み中... </span>
    </v-ons-pull-hook>
    <div class="intro" v-show="this.getLoginStatus < 3">
        <img src="../assets/top_guest_mv.png" style="width:100%; margin-bottom:-5px">
        <table style="border:5px solid #9bd1c3">
            <tr>
                <td style="text-align:left; padding:5px; background-color:#fff">
                    <div class="indent">地球温暖化がこのまま進んでしまうと、気温の上昇だけではなく、食糧不足や異常気象の頻発などの様々な影響が深刻化し、未来の子どもたちにみどりあふれる豊かな<ruby><rb>地球</rb><rp>（</rp><rt>ほし</rt><rp>）</rp></ruby>を残すことができません。</div>
                    <div class="indent">地球温暖化を止めるためには、毎日の生活から排出される二酸化炭素（CO<sub>2</sub>）をできるだけ早く減らしていくことがとても重要です。</div>
                    <div class="indent">そこで「中央エコアクト」では、区民の方々が簡単に省エネに取り組みつつ、楽しみながら継続できるように様々な参加メリットや商品を用意しました。WEB上の手続きのみで、気軽に始めることができます。未来の子どもたちのためにもまずは、「中央エコアクト」に参加して、身近なところからできる地球温暖化対策に取り組んでみませんか？</div>
                </td>
            </tr>
        </table>
        <p class="chuo_text">中央エコアクトは、東京都中央区にお住まいの方向けの事業です。<span v-show="this.test">{{this.getLoginStatus}}</span></p>
        <p class="btn_partci">
        <v-ons-button v-for="page of filter_pages" :key="page.label" modifier="large" style="margin: 6px 0; background-color:#58a17d" @click="push(page.component, page.label)">{{page.label}}</v-ons-button>
        </p>
        <p class="btn_partci" v-if="this.getLoginStatus == 1">
        <v-ons-button modifier="large" style="margin: 6px 0; background-color:#58a17d" @click="openSafari('/home/hopix673isewoj/email_verify/', false)">確認メールの再送信</v-ons-button>
        </p>
        <p class="btn_partci" v-if="this.getLoginStatus == 2">
        <v-ons-button modifier="large" style="margin: 6px 0; background-color:#58a17d" @click="openSafari('/home/hopix673isewoj/profile_regist/', false)">プロフィール登録</v-ons-button>
        </p>
    </div>
    <div class="intro" v-show="this.getLoginStatus > 2">
        <p v-show="pushMessage" style="color:#58a17d">情報が更新されました。<br>画面を下に引くと更新されます。</p>
        <img src="../assets/top_guest_mv.png" style="width:100%; margin-bottom:-5px">
        <table style="border:5px solid #9bd1c3; width:100%" >
            <tr>
                <td style="text-align:center; padding:5px; background-color:#fff">
                    <div class="text-center position-relative penguin_pos">
                    <img src="../assets/common/penguin_bubble_v.gif">
                    <div class="position-absolute text-danger penguin_text txt">
                        <span class="line" v-show="showText1">{{message1}}</span>
                        <span class="line" v-show="showText2">{{message2}}</span>
                    </div>
                    </div>

                    <p v-show="false" class="alert-text text-center">{{result}}</p>
                    <p class="text-primary fw-bold" style="margin-bottom:0">前々月（{{beforeMonth}}月）の二酸化炭素排出量</p>
                    <p style="margin-top:5px; margin-bottom:30px"><span class="myPageStatus" v-show="beforeEnergy !== -1">{{beforeEnergy.toFixed(1).toLocaleString()}}</span><span v-show="beforeEnergy == -1">-</span>ｇ <span v-if="beforeTwoEmissions <= 10 && beforeTwoEmissions !== -1"><img src="../assets/common/cracker.gif"></span>（<span class="myPageStatus" v-show="beforeTwoEmissions !== -1">{{beforeTwoEmissions}}</span><span v-show="beforeTwoEmissions == -1">-</span>位/{{numberFamily}}世帯中）*1</p>
                    <p class="text-primary fw-bold" style="margin-bottom:0">デイリーチェックによる今月の二酸化炭素排出削減量</p>
                    <p style="margin-top:5px; margin-bottom:30px"><span class="myPageStatus">{{sumCotwo.toLocaleString()}}</span>ｇ<span v-if="dairyMonthCo2Em <= 10 && dairyMonthCo2Em !== -1"><img src="../assets/common/cracker.gif"></span>（<span class="myPageStatus" v-show="dairyMonthCo2Em !== -1">{{dairyMonthCo2Em}}</span><span v-show="dairyMonthCo2Em == -1">-</span>位/{{numberFamily}}世帯中）</p>
                    <p class="text-primary fw-bold" style="margin-bottom:0">累積ポイント</p>
                    <p style="margin-top:5px; margin-bottom:30px"><span class="myPageStatus">{{Number(sumPoint).toLocaleString()}}</span>p <span v-if="sumPointRank <= 10 && sumPointRank !== -1"><img src="../assets/common/cracker.gif"></span>（<span class="myPageStatus" v-show="sumPointRank !== -1">{{sumPointRank}}</span><span v-show="sumPointRank == -1">-</span>位/{{numberFamily}}世帯中）*2</p>
                    <p class="text-primary fw-bold" style="margin-bottom:0">現在交換できるポイント</p>
                    <p style="margin-top:5px; margin-bottom:30px"><span class="myPageStatus">{{Number(keihinPoint).toLocaleString()}}</span>p*2</p>

                    <div style="text-align:left">
                    <p v-if="(beforeTwoEmissions <= 10 && beforeTwoEmissions !== -1) || (dairyMonthCo2Em <= 10 && dairyMonthCo2Em !== -1) || (sumPointRank <= 10 && sumPointRank !== -1)"><img src="../assets/common/cracker.gif">おめでとうございます！上位10世帯以内にランキングされました。</p>
                    <p>*1：順位は排出量が少ないほど高く表示されます。</p>
                    <p>*2：確定したポイントの累積が表示されています。ポイントを申請した後、承認される前のポイントなどは含みません。</p>
                    <p v-show="this.getLoginStatus < 5">*3：現在は、仮登録中のため、まだポイントを商品に交換することはできません。<br>
                    本登録が完了しましたら、通知とメールでご案内いたします。</p>
                    </div>
                </td>
            </tr>
        </table>
        <p class="btn_partci" v-if="this.getLoginStatus > 0">
        <v-ons-button v-for="ptpage of pointLinks" :key="ptpage.label" modifier="large" style="margin: 6px 0; background-color:#58a17d" @click="push(ptpage.component, ptpage.label)">{{ptpage.label}}</v-ons-button>
        </p>
        

    </div>

    <v-ons-list v-if="this.getLoginStatus > 1" modifier="inset" style="margin: 0 20px; margin-bottom:20px">
        <v-ons-list-header>
          <v-ons-row>
              <v-ons-col style="font-size:20px;" vertical-align="center">通知</v-ons-col>
              <v-ons-col style="text-align: right">
                  <div v-for="(noticeLink , index) in noticeLinks" :key="noticeLink.label">  
                    <v-ons-button modifier="cta" style="margin: 8px 10px; font-size:12px; background-color:#58a17d; border-radius:20px;" @click="push(noticeLink.component, noticeLink.label)">{{noticeLink.label}}</v-ons-button>
                </div>
              </v-ons-col>
          </v-ons-row>
        </v-ons-list-header>
        <notice :cnt="3" :clr="0" />
    </v-ons-list>
    
    <v-ons-list modifier="inset" style="margin: 0 20px">
        <v-ons-list-header>
          <v-ons-row>
              <v-ons-col style="font-size:20px;" vertical-align="center">お知らせ</v-ons-col>
              <v-ons-col style="text-align: right">
                <div v-for="(infoLink , index) in infoLinks" :key="infoLink.label">  
                  <v-ons-button modifier="cta" style="margin: 8px 10px; font-size:12px; background-color:#58a17d; border-radius:20px;" @click="push(infoLink.component, infoLink.label)">{{infoLink.label}}</v-ons-button>
                </div>
              </v-ons-col>
          </v-ons-row>
        </v-ons-list-header>
        <v-ons-list>
        <v-ons-list-item v-for="info in news" 
            v-bind:item="info"
            v-bind:index="index"
            v-bind:key="info.id"
        >
            <div class="date">{{info.startDate}}</div>
            <div class="title">{{info.title}}</div>
            <div v-show="info.url" class="link" align="right">
                <v-ons-button modifier="cta" style="margin: 3px 5px; font-size:12px; background-color:#58a17d; border-radius:10px; padding:1px 5px;" @click="openSafariLink(info.url)">リンク表示</v-ons-button>
            </div>
            <div v-html="info.body"></div>
        </v-ons-list-item>
        </v-ons-list>
    </v-ons-list>

    <v-ons-toast modifier="toastGreen" :visible.sync="toastVisible" animation="fall">
      {{toastMessage}}
      <button @click="toastVisible = false">ok</button>
    </v-ons-toast>

  </v-ons-page>
  
</template>

<script>
import Consent from './profile/Consent.vue';
import LoginTop from './LoginTop.vue';
import Info from './top/Info.vue';
import Notice from './top/Notice.vue';
import InfoAll from './InfoAll.vue';
import NoticeAll from './NoticeAll.vue';
//import SendConfMail from './profile/SendConfMail.vue';
//import Regist03Profile from './profile/Regist03Profile.vue';
import PointHistory from './PointHistory.vue';

import Home from '../AppNavigator.vue';

import jQuery from "jquery";
	
export default {
  props: ['pageStack'],
  //props: ['toggleMenu', 'setIndex', 'pageStack'],

  data () {
    return {
        beforeMonth:0,//前々月
        state: 'initial',
        beforeEnergy:0,//前々月の二酸化炭素排出量
        beforeTwoEmissions:0,//世帯ランキング

        sumCotwo:0,//二酸化炭素削減量
        dairyMonthCo2Em:0,//世帯ランキング

        sumPoint:0,//累積ポイント
        sumPointRank:0,//世帯ランキング

        keihinPoint:0,//交換可能ポイント

        result:'',
        message1:'画面を下に引いて',
        message2:'更新してください',
        showText1:false,
        showText2:false,
        toastVisible: false,
        toastMessage:'',
        fcm_token:'準備中',

        pushMessage:false,

        news:[],
        isExpanded:true,



      pages: [
        {
          component: Consent,
          label: '参加する',
          role:0,
        },
        {
          component: LoginTop,
          label: 'ログイン',
          role:0,
        },
        // {
        //   component: Regist03Profile,
        //   label: 'プロフィール登録',
        //   role:2,
        // },
      ],
      infoLinks:[
        { 
          component:InfoAll,
          label: 'お知らせ一覧',
        }
      ],
      noticeLinks:[
        { 
          component:NoticeAll,
          label: '通知一覧',
        }
      ],
      pointLinks:[
        { 
          component:PointHistory,
          label: 'ポイント履歴を見る',
        }
      ],
      
    };
  },
  computed:{
      filter_pages: function () {
          return this.pages.filter(function (el) {
                  return el.role == this.getLoginStatus;
          }, this)
      },
      
  },
  methods: {
    test_date(){
        localStorage.setItem('app_date', '2023-02-23');
    },
    closeToast: function(){
        this.toastVisible = false
    },
    openSafari(url, readerMode){
        url = this.$baseUrl + url + localStorage.getItem('app_token');
        //console.log(url)

        SafariViewController.isAvailable(function (available) {
            if (available) {
            
            SafariViewController.show({
                    url: url,
                    hidden: false,
                    animated: false,
                    transition: 'curl',
                    enterReaderModeIfAvailable: readerMode,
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
    refresh() {
        let today = new Date();
        let year1 = today.getFullYear();
        let month1 = today.getMonth() + 1;
        month1 = ( '00' + month1 ).slice( -2 );
        let today2 = year1 + "-" + month1 + "-00";
        localStorage.setItem('app_date', today2);
      this.pageStack.push({
        extends: Home,
        onsNavigatorOptions: {
            animation: 'fade',
            animationOptions: {duration: 0.2, timing: 'ease-in'}
        },
        data() {
          return {
            toolbarInfo: {
              backLabel: '戻る',
              title: 'TOP'
            }
          }
        }
      });
    },
    getStatus: function(){
        let nowDate = new Date()
        let resultM = nowDate.getMonth()-2
        // if(resultM < 1){
        //     resultM = 13 + resultM
        // }
        this.beforeMonth=resultM+1

          
          this.result = '取得中'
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
        axios.post(this.$baseUrl + '/api/mypage', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                this.result = '取得完了'
                // alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                
                this.beforeEnergy = response.data.beforeEnergy
                this.beforeTwoEmissions = response.data.beforeTwoEmissions
                this.sumCotwo = response.data.sumCotwo
                this.dairyMonthCo2Em = response.data.dairyMonthCo2Em
                this.sumPoint = response.data.sumPoint
                this.sumPointRank = response.data.sumPointRank
                this.keihinPoint = response.data.keihinPoint
                this.numberFamily = response.data.numberFamily

                if(this.sumPoint < 1000){
                    this.message1='どんどん'
                    this.message2='ポイントをためよう！'
                }else if(this.sumPoint < 2000){
                    this.message1= '1,000P達成！'
                    this.message2= 'その調子！！'
                }else if(this.sumPoint < 3000){
                    this.message1= '2,000P達成！'
                    this.message2= 'ポイントを交換してみよう！'
                }else if(this.sumPoint < 5000){
                    this.message1= '3,000P達成！'
                    this.message2= '他の人と情報交換してみよう！'
                }else if(this.sumPoint < 10000){
                    this.message1= '5,000P達成！'
                    this.message2= 'すごい！！'
                }else if(this.sumPoint < 20000){
                    this.message1= '10,000P達成！'
                    this.message2= 'おめでとう！！'
                }else if(this.sumPoint < 30000){
                    this.message1= '20,000P達成！'
                    this.message2= 'エキスパートだね！'
                }else if(this.sumPoint < 50000){
                    this.message1= '30,000P達成！'
                    this.message2= '信じられない！'
                }else if(this.sumPoint < 100000){
                    this.message1= '50,000P達成！'
                    this.message2= 'ブラボー！！'
                }else if(this.sumPoint >= 100000){
                    this.message1= '100,000P達成！'
                    this.message2= 'アンビリーバボー！！'
                }

                this.textStart();

                

            }else{
                alert('NG:' + response.status)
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

    getNews() {
        // alert($.fn.jquery)
        // alert('start2')
          axios.get(this.$baseUrl + '/api/top/info', {
            // auth: {
            //     'username': 'ecoact',
            //     'password': '951753'
            // },
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type': 'application/json',
            },
            params: {
                cnt: this.cnt,
            }
        }).then(response => {
            //alert('OK:' + response.status)
            this.news = response.data
            // console.log('getNews')
            // console.log('replaceTag1')

            //document.addEventListener('DOMContentLoaded', function(event) {
                let arrATag = document.getElementsByTagName('a');
                if (arrATag.length > 0) {
                    // console.log('replaceTag2')
                    replaceATag(arrATag);
                }
            //}, false);

            function replaceATag(arrATag){
                for(let i = 0; i < arrATag.length; i++) {
                    (function(a) {
                    let href = a.href;
                    a.href = '#';
                    a.onclick = function(){
                        console.log('click!:'+href)
                        let options ="location=no, closebuttoncolor=#66b091,closebuttoncaption=完了,toolbar=yes,toolbarcolor=#d7ffe0, toolbartranslucent=no, navigationbuttoncolor=#66b091,toolbarposition=top, usewkwebview= yes";
                        let ref = cordova.InAppBrowser.open(href, '_blank', options);
                        return false;
                    }
                    })(arrATag[i]);
                    // console.log('replaceTag3')
                }
            }    



        }).catch(error => {
            //alert('error9:'+ error)
            this.news = [{
                'id':1,
                'startDate':'',
                'title':'お知らせはありません',
                'body':''
                
            }]
        });
      },

    loadLink(url) {
            let target="_blank";
            let options ="location=no, closebuttoncolor=#66b091,closebuttoncaption=完了,toolbar=yes,toolbarcolor=#d7ffe0, toolbartranslucent=no, navigationbuttoncolor=#66b091,toolbarposition=top";
            cordova.InAppBrowser.open(url, target, options);
        },
        openSafariLink(url){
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
    
    push(page, key) {
      this.pageStack.push({
        extends: page,
        data() {
          return {
            toolbarInfo: {
              backLabel: '戻る',
              title: key,
            }
          }
        }
      });
    },



    textStart(){
        window.setTimeout(() => {
            this.textStart1();
        }, 1);
    },

    textStart1(){
        this.showText1 = true;
        window.setTimeout(() => {
            this.textStart2();
        }, 1000);
    },
    textStart2(){
        this.showText2 = true
        //alert('FireStart00')
        this.getNotifications();
    },

    getNotifications: function(){
        Promise.resolve()
        .then(getPermission)
        .then(getToken2)
        .then(function(){
            this.registToken();
        });


        function getPermission(){
            return new Promise (function(resolve, reject){
                setTimeout(function(){
                    window.FirebasePlugin.hasPermission(function(hasPermission){
                        if(hasPermission){
                            //alert("通知の受信が許可されています。");
                            resolve();
                        }else{
                            window.FirebasePlugin.grantPermission(function(){
                                //alert("通知の受信許可を設定しました。");
                                resolve();
                            }, function(error){
                                alert(error);
                                resolve();
                            });
                        }
                    })
                    
                }, 0);
            });
        }

        function getToken2(){
            return new Promise (function(resolve, reject){
                setTimeout(function(){
                    window.FirebasePlugin.getToken(function(token) {
                    // save this server-side and use it to push notifications to this device
                    //console.log('getToken:' + token);
                    //alert('getToken:' + token);
                    this.fcm_token = token;
                    resolve();
                    }.bind(this), function(error) {
                        //console.error('eroor01:'+error);
                        resolve();
                    })
                   
                }, 0);
            });
        }

        // Get notified when a token is refreshed
        window.FirebasePlugin.onTokenRefresh(function(token) {
            // save this server-side and use it to push notifications to this device
            //console.log("Refresh to get new token: " + token);
            //alert("Refresh to get new token: " + token);
            this.registToken(token);
        }.bind(this), function(error) {
            alert('eroor02:'+error);
        })


        // Get notified when the user opens a notification
        window.FirebasePlugin.onMessageReceived(function(message) {
            console.log("Message type: " + message.messageType);
            if(message.messageType === "notification"){
                this.toastMessage = '通知メッセージを受信しました。'
                this.toastVisible = true
                this.pushMessage = true
                setTimeout(this.closeToast,2000);
                // if(message.tap){
                //     alert("Tapped in " + message.tap);
                // }
            }
        }.bind(this), function(error) {
            console.error(error);
        }); 

    },

    registToken(token) {
        if(token == ''){
            token = this.fcm_token
        }
        let token_type = '';
        if(this.$ons.platform.isAndroid()){
            token_type = 'android'
        }else{
            token_type = 'ios'
        }
        //Axiosを使ったAJAX
        //リクエスト時のオプションの定義
        this.config = {
          headers:{
            'X-Requested-With': 'XMLHttpRequest',
            'Content-Type':'application/json;charset=utf-8;' 
          },
        }
        this.param = {
            'email': localStorage.getItem('email'),
            'app_token': localStorage.getItem('app_token'),
            'fcm_token':token,
            'token_type':token_type,
        }
        //Ajaxリクエスト
        axios.post(this.$baseUrl + '/api/fcmtoken',this.param,this.config)
        .then(function(res){
          if(res.data.status == true){
            //alert('token 登録完了')
          }else{
            //alert('token 登録エラー' + JSON.stringify(res.data))
          }
          
          //this.result = res.data
          //console.log('res1:' + JSON.stringify(res))
          //console.log('res1:' +'%o', res)
          
        }.bind(this))

        .catch(function(error){
          //console.log(this.result)
          //alert('tokenエラー:' + error)
        }.bind(this))
      },
    


  },
  mounted() {
    window.$ = window.jQuery = jQuery;
    if(this.getLoginStatus > 2){
        this.getStatus()
        //this.getNotifications()
    }
    this.getNews();
  },

  components: { Info , Notice }
};
</script>

<style scoped>
.intro {
  text-align: center;
  padding: 0 10px;
  margin-top: 10px auto 0;
}

.chuo_text {
  text-align: left;
  padding: 0 20px;
  margin-top: 10px;
  margin-bottom: 5px;
  font-size:16px;
  color: #ad7616;
  font-weight: bold;
}

.btn_partci {
  text-align: center;
  padding: 5px 0;
  margin: 0 20px;
}

.position-absolute {
    position: absolute;
}

.position-relative {
    position: relative;
}

.penguin_pos {
    min-height: 100px;
    margin-top:15px;
    margin-bottom: -15px;
}

.penguin_pos img {
    max-width: 350px;
    width:95%;
}

@media screen and (max-width: 550px) {
    .penguin_text{
        top:3vw;
        margin-left: calc(18vw * 0.9);
        font-size: 16px;
    }
}
@media screen and (min-width: 551px) and (max-width: 1000px) {
    .penguin_text{
        /* top:17px; */
        top:1.7vw;
        /* margin-left: 60px; */
        margin-left: calc(50vw - 130px);
        font-size: 18px;
    }
}
@media screen and (min-width: 1001px) {
    .penguin_text{
        /* top:17px; */
        top:1.3vw;
        /* margin-left: 60px; */
        margin-left: calc(50vw - 130px);
        font-size: 18px;
    }
}

/*
 * 1文字ずつ出現させるためのCSS
 */
.line {
  display: block;
  font-weight: bold;
}

.txtInner {
  animation-name: show;
  animation-duration: 0.8s;
  animation-fill-mode: backwards;
}

@keyframes show {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

</style>
