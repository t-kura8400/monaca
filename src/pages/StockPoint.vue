<template>
  <v-ons-page>
      <div v-show="!vup">

      <div class="page-title">取り組み一覧</div>
      <p class="attenbox_y" v-show="appFlag==2">現在、参加登録の申請が承認されていないため、商品へ交換することはできません。<br>
      <span class="text-danger">★</span>エコアクト内通知・メールでお送りした「参加登録申請が承認されませんでした」をご確認ください。</p>
      <div class="text-center">
        <v-ons-button v-show="role > 2 && communityInfoDisp" class="btn_style blink" @click="handleCommunityClick">みなさまの"ちょこっとエコアクト"を<br class="sp">情報交換掲示板にて紹介中！</v-ons-button>

        
        <v-ons-button v-show="role < 3 && communityInfoDisp" v-for="page of filter_pages" :key="page.label" class="btn_style blink" @click="push(page.component, page.label)">みなさまの"ちょこっとエコアクト"を<br class="sp">情報交換掲示板にて紹介中！<br class="sp">（ログインするとご確認いただけます）</v-ons-button>

      </div>
      <div class="text-center">
        <v-ons-button v-show="role > 2 && enq_title!=''" class="btn_style blink" @click="push(acts[16].regist, acts[16].title)">アンケート実施中　<br class="sp">回答してポイントを獲得しよう！</v-ons-button>
      </div>
         <ul class="activities">
            <li v-for="(act , index) in acts" :key="act.id">
                <!-- <div class="point_text">{{ act.point_txt}}</div>
                <div class="point_text_small">{{ act.point_txt2}}</div> -->
                <div class="icon"><img :src="act.image"></div>
               <!-- <div class="title">{{ act.title}}</div> -->
               <div class="campaign-title" v-show="act.content">{{campaign_title}}</div>
               <div class="campaign-text" v-show="act.content">{{ act.content}}</div>
               <div class="campaign-title" v-show="act.id==17&&enq_title!=''">{{enq_title}}</div>
               <div class="act_button">
                <v-ons-button class="btn_style btn_style_local" @click="push(act.explanation, act.title)">解説</v-ons-button>
                <v-ons-button v-show="role > 2" class="btn_style btn_style_local" @click="push(act.regist, act.title)" :disabled="act.active">{{ act.btn_txt}}</v-ons-button>
               </div>
            </li>
        </ul>
        <p class="attenbox">「QR」は、施設又は会場のQRコードを読み取って申請する必要があります。また、端末のGPS機能を利用して位置情報を確認しますので、スマートホンやタブレット等の位置情報取得に対応している端末で申請をお願いします。<br>
        なお、QRコードは株式会社デンソーウェーブの登録商標です。</p>


    <!-- <v-ons-list>
      <v-ons-list-item v-for="(act , index) in acts" :key="act.id">
          <v-ons-row>
            <v-ons-col width="25px">
                <span class="list-item__title">{{ act.id}}</span>
            </v-ons-col>
            <v-ons-col>
                <span class="list-item__title">{{ act.title}}</span><br>
                <span class="list-item__subtitle">{{ act.point_txt}}</span><br>
                <span class="list-item__subtitle">{{ act.point_txt2}}</span>
            </v-ons-col>
            <v-ons-col style="white-space:nowrap; min-width:145px">
                <v-ons-button class="btn_style btn_style_local" @click="push(act.explanation, act.title)">解説</v-ons-button>
                <v-ons-button class="btn_style btn_style_local" @click="push(act.regist, act.title)" :disabled="act.active">{{ act.btn_txt}}</v-ons-button>
            </v-ons-col>
          </v-ons-row>
      </v-ons-list-item>
    </v-ons-list> -->

    </div>
    <div v-show="vup">
        <div class="vup_text">
        ご利用のアプリのバージョンが古いようです。<br>
        アプリストアにてバージョンアップをお願いします。
        </div>
    </div>    

  </v-ons-page>
</template>

<script>
import expl01 from './activities/expl/expl01.vue';
import expl02 from './activities/expl/expl02.vue';
import expl03 from './activities/expl/expl03.vue';
import expl04 from './activities/expl/expl04.vue';
import expl05 from './activities/expl/expl05.vue';
import expl07 from './activities/expl/expl07.vue';
import expl08 from './activities/expl/expl08.vue';
import expl09 from './activities/expl/expl09.vue';
import expl10 from './activities/expl/expl10.vue';
import expl11 from './activities/expl/expl11.vue';
import expl12 from './activities/expl/expl12.vue';
import expl13 from './activities/expl/expl13.vue';
import expl14 from './activities/expl/expl14.vue';
import expl15 from './activities/expl/expl15.vue';
import expl16 from './activities/expl/expl16.vue';
import expl17 from './activities/expl/expl17.vue';

import regist01_daily from './activities/regist01_daily.vue';
import regist02_monthly from './activities/regist02_monthly.vue';
import regist03_energy from './activities/regist03_energy.vue';
import regist04_appliances from './activities/regist04_appliances.vue';
import regist05_bicycle from './activities/regist05_bicycle.vue';
import regist06_use_bicycle from './activities/regist06_use_bicycle.vue';
import regist07_switch_100 from './activities/regist07_switch_100.vue';
import regist08_subsidy from './activities/regist08_subsidy.vue';
import regist09_eco_test from './activities/regist09_eco_test.vue';
import regist10_env_event from './activities/regist10_env_event.vue';
import regist11_hinohara from './activities/regist11_hinohara.vue';
import regist12_env_center from './activities/regist12_env_center.vue';
import regist13_kazaguruma from './activities/regist13_kazaguruma.vue';
import regist14_food_drive from './activities/regist14_food_drive.vue';
import regist15_friends from './activities/regist15_friends.vue';
import regist16_transfer from './activities/regist16_transfer.vue';
import regist17_survey from './activities/regist17_survey.vue';

import LoginTop from './LoginTop.vue';
import CommunitySide from './CommunitySide.vue';


export default {
  props: ['pageStack', 'setIndex'],

  data() {
    return {
        role:'',
        acts:[
{ id:1, title:'デイリーチェック', point_txt:'1日最大5P', point_txt2:'（毎月50Pまで）' , explanation:expl01, btn_txt:'入力', regist:regist01_daily, image:require('@/assets/activities/icon01.png') , active: false},
{ id:2, title:'マンスリーチェック', point_txt:'毎月最大20P', point_txt2:'' , explanation:expl02, btn_txt:'入力', regist:regist02_monthly, image:require('@/assets/activities/icon02.png') , active: false},
{ id:3, title:'エネルギー消費量等の記録', point_txt:'毎月最大30P', point_txt2:'＋ 削減率に応じて' , explanation:expl03, btn_txt:'申請', regist:regist03_energy, image:require('@/assets/activities/icon03.png') , active: false},
{ id:4, title:'省エネ家電への買い換え', point_txt:'最大3,000P', point_txt2:'（毎年度1回まで）' , explanation:expl04, btn_txt:'申請', regist:regist04_appliances, image:require('@/assets/activities/icon04.png') , active: false},
{ id:5, title:'コミュニティサイクルの登録', point_txt:'300P×人数', point_txt2:'' , explanation:expl05, btn_txt:'申請', regist:regist05_bicycle, image:require('@/assets/activities/icon05.png') , active: false},
{ id:6, title:'コミュニティサイクルの利用', point_txt:'30P×回数', point_txt2:'（毎月5回まで）' , explanation:expl05, btn_txt:'申請', regist:regist06_use_bicycle, image:require('@/assets/activities/icon06.png') , active: false},
{ id:7, title:'再エネ100%電気への切り替え・継続', point_txt:'2,000P', point_txt2:'（毎年度1回まで）' , explanation:expl07, btn_txt:'申請', regist:regist07_switch_100, image:require('@/assets/activities/icon07.png') , active: false},
{ id:8, title:'国や都の助成制度の活用', point_txt:'2,000P', point_txt2:'（毎年度1回まで）' , explanation:expl08, btn_txt:'申請', regist:regist08_subsidy, image:require('@/assets/activities/icon08.png') , active: false},
{ id:9, title:'ｅｃｏ検定への合格', point_txt:'2,000P×人数', point_txt2:'' , explanation:expl09, btn_txt:'申請', regist:regist09_eco_test, image:require('@/assets/activities/icon09.png') , active: false},
{ id:10, title:'環境イベントへの参加', point_txt:'100P×回数', point_txt2:'（毎年度12回まで）' , explanation:expl10, btn_txt:'QR', regist:regist10_env_event, image:require('@/assets/activities/icon10.png') , active: false},
{ id:11, title:'檜原村自然体験ツアーへの参加', point_txt:'500P×人数×回数', point_txt2:'' , explanation:expl11, btn_txt:'申請', regist:regist11_hinohara, image:require('@/assets/activities/icon11.png') , active: false},
{ id:12, title:'環境情報センターへの来館', point_txt:'30P', point_txt2:'（毎月1回まで）' , explanation:expl12, btn_txt:'QR', regist:regist12_env_center, image:require('@/assets/activities/icon12.png') , active: false},
{ id:13, title:'リサイクルハウスかざぐるまへの来館', point_txt:'30P', point_txt2:'（毎月1回まで）' , explanation:expl13, btn_txt:'QR', regist:regist13_kazaguruma, image:require('@/assets/activities/icon13.png') , active: false},
{ id:14, title:'フードドライブへの参加', point_txt:'100P', point_txt2:'（毎年度1回まで）' , explanation:expl14, btn_txt:'QR', regist:regist14_food_drive, image:require('@/assets/activities/icon14.png') , active: false},
{ id:15, title:'友達の招待', point_txt:'300P×人数', point_txt2:'（毎年度2人まで）' , explanation:expl15, btn_txt:'申請', regist:regist15_friends, image:require('@/assets/activities/icon15.png') , active: false},
{ id:16, title:'「りゆぽ～と」での標準服等の譲り受け', point_txt:'300P', point_txt2:'（毎年度1回まで）' , explanation:expl16, btn_txt:'QR', regist:regist16_transfer, image:require('@/assets/activities/icon16.png') , active: false},
{ id:17, title:'アンケート', point_txt:'アンケートごとに設定', point_txt2:'（1件につき1回まで）' , explanation:expl17, btn_txt:'回答', regist:regist17_survey, image:require('@/assets/activities/icon17.png') , active: false},

        ],
        vup:false,
        //campaign_texts:[],
        campaign_title:'',
        enq_title:'',
        appFlag:0,

        pages: [
        {
          component: LoginTop,
          label: 'ログイン',
          role:0,
        },
      ],

    };
  },
  computed: {
      dispActs: function(){
        return this.acts.filter(function (el) {
                return el.disp == 1
        }, this)
      },

      filter_pages: function () {
          return this.pages.filter(function (el) {
                  return el.role == this.getLoginStatus;
          }, this)
      },

      communityInfoDisp: function() {
          // 2025/12/12 14:00 ～ 2026/2/1 00:00 のみ true, それ以外は false
          const start = new Date('2025-12-12T14:00:00+09:00'); // JST
          const end = new Date('2026-02-01T00:00:00+09:00');   // JST
          const now = new Date();

          return now >= start && now < end;
      },
    },
  mounted: function() {
      this.getLatestVersion();
      this.role = this.getLoginStatus;
      this.getCampaignText();
      this.getEnqText();
      if(this.getLoginStatus > 2){
        this.getStatus()
      }
  },
  methods: {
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
    getLatestVersion(){
        axios.get(this.$baseUrl + '/api/build', {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type': 'application/json',
            },
        }).then(response => {
            //alert('Num:' + JSON.stringify(response.data.build));
            if(response.data.build > this.buildNum){
                this.vup = true;
            }
        }).catch(error => {
            this.vup = false;
        });
    },
    getCampaignText(){
        axios.get(this.$baseUrl + '/api/activities/all', {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type': 'application/json',
            },
        }).then(response => {
            //alert('Campaign:' + JSON.stringify(response.data.campaignText));
            //キャンペーン処理
            let stepend = Object.keys(response.data.campaignText).length;
            if(response.data.campaignText){
                for (let step = 0; step < stepend; step++) {
                    //alert(JSON.stringify(response.data.campaignText[step].content));
                    this.acts[response.data.campaignText[step].activity_id-1].content = response.data.campaignText[step].content;

                }
                this.campaign_title = '《キャンペーン中》';
                //this.campaign_texts = JSON.stringify(response.data.campaignText);
                //this.campaign_texts = response.data.campaignText;
                // this.campaign_texts = this.acts[0];
                //alert('0:'+response.data.campaignText[0].content);
                //alert('act:'+JSON.stringify(this.acts));

            }else{
                //this.campaign_texts = '';
                //alert('データなし');
                this.campaign_title = '';
            }
        }).catch(error => {
            this.campaign_title = '';
            this.enq_title = '';
        });
    },
    getEnqText(){
        this.config = {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type':'application/json;charset=utf-8;' ,
            }
        },
        //パラメーターの設定
        this.param = {
            'email': localStorage.getItem('email'),
            'app_token': localStorage.getItem('app_token'),
        }
        axios.post(this.$baseUrl + '/api/activities/enq', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //アンケート処理
                //alert(JSON.stringify(response.data));
                if(response.data.questionaireFlag==true){
                    this.enq_title = '《アンケート実施中》';

                }else{
                    this.enq_title = '';
                }
               

            }else{
                alert('OK:' + response.status)
                this.message="認証エラーが発生しました。"
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.result = '取得エラー'
            console.log('error:' + error)
            alert('error_getEnq:' + error)
        }.bind(this))
      },
      getStatus: function(){
        this.result = '取得中'
        this.config = {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type':'application/json;charset=utf-8;' ,
            }
        },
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
                console.log('OK1:' + JSON.stringify(response.data))
                this.appFlag = response.data.appFlag
            }else{
                //alert('NG1:' + response.status)
                this.appFlag = ''
            }

            
        }.bind(this))
        .catch(function(error){
            //alert('NG2:catcj errpr')
            this.result = error
            this.appFlag = ''
        }.bind(this))
      },
    handleCommunityClick() {
      console.log('handleCommunityClick called', { 
        CommunitySide, 
        pageStack: this.pageStack,
        role: this.role,
        setIndex: this.setIndex
      });
      
      if (!this.setIndex) {
        console.error('setIndex is not defined');
        // フォールバック: pageStack.pushを使用
        this.push(CommunitySide, '参加者同士で情報交換');
        return;
      }
      
      // CommunitySideのタブインデックスを計算
      // AppTabbar.vueのfilter_tabsロジックに基づいて計算
      const loginStatus = this.getLoginStatus;
      const tabs = [
        { page: 'Home', min_role: 0, max_role: 5 },
        { page: 'AboutSide', min_role: 0, max_role: 0 },
        { page: 'StockPoint', min_role: 0, max_role: 5 },
        { page: 'ChangePoint', min_role: 0, max_role: 5 },
        { page: 'MeritSide', min_role: 0, max_role: 0 },
        { page: 'CommunitySide', min_role: 3, max_role: 5 },
        { page: 'Transition', min_role: 3, max_role: 5 },
        { page: 'Other', min_role: 3, max_role: 5 },
        { page: 'Logout', min_role: 1, max_role: 2 },
      ];
      
      const filter_tabs = tabs.filter(tab => 
        tab.min_role <= loginStatus && tab.max_role >= loginStatus
      );
      
      const communityIndex = filter_tabs.findIndex(tab => tab.page === 'CommunitySide');
      
      if (communityIndex !== -1) {
        console.log('Switching to CommunitySide tab at index:', communityIndex);
        this.setIndex(communityIndex);
      } else {
        console.error('CommunitySide tab not found in filter_tabs');
        // フォールバック: pageStack.pushを使用
        this.push(CommunitySide, '参加者同士で情報交換');
      }
    },

    },
  
};
</script>

<style scoped>
.vup_text {
  text-align: left;
  padding: 0 20px;
  margin-top: 10px;
  margin-bottom: 5px;
  font-size:16px;
  color: #FF0000;
  font-weight: bold;
}
.header-text {
  font-size:18px;
  font-weight:bold;
  padding: 5px 10px;
}
.title-text {
  margin-top: 20px;
  font-size:16px;
  font-weight:bold;
  padding: 5px 10px 18px;
  border-bottom: 1px solid #333;
  color: #0B8886;
}
.campaign-title {
  margin: 2px 0 0;
  font-size:14px;
  font-weight:bold;
  padding: 5px 0;
  color: #FF0000;
  text-align:center;
  background:#deefe7;
}
.campaign-text {
  margin: 0 2px 5px;
  font-size:15px;
  font-weight:bold;
  padding: 5px;
  color: #0B8886;
  text-align:left;
  background:#deefe7;
}
.text_indent {
	padding-left:1.1em;
	text-indent:-1.1em;
}

.btn_style_local {
    margin: 6px 3px;
    font-size:85%;
    width:65px; 
    text-align:center;
}

ul.activities{
   display:flex;
   flex-wrap:wrap;
   justify-content:space-between;
   list-style:none;
   padding:0;
   margin:0 4%;
 }

@media screen and (max-width: 400px) {
    ul.activities li{
        width:40%;
        margin:5px;
        padding:5px;  
        text-align:center;
        /* position: relative; */
    }
}
 
@media screen and (min-width: 401px) and (max-width: 800px) {
    ul.activities li{
        width:44%;
        margin:5px;
        padding:5px;  
        text-align:center;
        /* position: relative; */
    }
}

@media screen and (min-width: 801px) {
    ul.activities li{
        width:220px;
        margin:10px;
        padding:5px;  
        text-align:center;
        /* position: relative; */
    }
 }

div.point_text{
    font-size:16px;
}

div.point_text_small {
    font-size:14px;
}

div.icon img {
    /* display:block;
    position:absolute; */
    /* left: 0;
    right: 0;
    margin: auto; */
    width:100%;
    margin:5px auto;
}

div.title {
    font-size:18px;
    font-weight:bold;
    margin: 5px 0 50px 0;
}

div.act_button {
    /* display:block;
    position:absolute; */
    /* bottom:5px;
    left: 0;
    right: 0; */
    margin: auto;
    white-space: nowrap;
    background:#deefe7;
    padding:5px 0;
}

p.attenbox {
    background-color:#dbece5;
    padding: 15px;
    border-radius:5px;
    margin: 5px 15px;
}

p.attenbox_y {
    background-color:#fff3cd;
    padding: 15px;
    border-radius:5px;
    margin: 5px 15px;
    color:#664d03;
}


</style>
