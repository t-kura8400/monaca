<template>
  <v-ons-page>
    <div class="profile-pic">
      <img src="../assets/menu_header.png">
    </div>

    <v-ons-list-title>Menu</v-ons-list-title>
    <v-ons-list>
      <v-ons-list-item v-for="(item, index) in filter_access" :key="item.title"
        @click="loadView(index)"
      >
        <div class="center">
          {{ item.title }}
        </div>
        
      </v-ons-list-item>
    </v-ons-list>

    

    <v-ons-list-title style="margin-top: 10px">Links</v-ons-list-title>
    <v-ons-list>
      <v-ons-list-item v-for="item in links" :key="item.title"
        @click="loadLink(item.url,item.token)"
      >
        <div class="center">
          {{ item.title }}
        </div>

        <div class="right">
          <v-ons-icon icon="fa-external-link"></v-ons-icon>
        </div>
      </v-ons-list-item>

    </v-ons-list>
    
    <div class="ver">Ver.{{version}}</div>
    <div class="copy">© Chuo CIty. All Rights Reserved.</div>
    
  </v-ons-page>
</template>

<script>
import Home from './Home.vue';
import AboutSide from './AboutSide.vue';
import StockPoint from './StockPoint.vue';
import ChangePoint from './ChangePoint.vue';
import MeritSide from './MeritSide.vue';
import CommunitySide from './CommunitySide.vue';
import Transition from './Transition.vue';
import LoginSide from './LoginSide.vue';
import LogoutSide from './LogoutSide.vue';
import Other from './Other.vue';

export default {
  props: ['toggleMenu', 'setIndex', 'pageStack'],

  data() {
    return {
      links: [
        {
          title: 'ゼロカーボンシティ中央区宣言に賛同する事業所を見る',
          icon: 'ion-document-text',
          url: '/home/zerocarbon_app',
          token: false
        },
        {
            title: 'よくある質問',
            icon: 'ion-document-text',
            url: '/home/faq_app',
            token: false
        },
        {
            title: 'お問い合わせ',
            icon: 'ion-document-text',
            url: '/home/hopix673isewoj/inquiry_app/',
            token: true
        },
        {
            title: '利用規約',
            icon: 'ion-document-text',
            url: '/home/kiyaku_app',
            token: false
        },
        {
            title: 'サイトポリシー',
            icon: 'ion-document-text',
            url: '/home/site_policy_app',
            token: false
        },
        {
            title: '個人情報保護とセキュリティ',
            icon: 'ion-document-text',
            url: '/home/privacy_policy_app',
            token: false
        },
      ],
      access: [
        {
          title: 'TOP',
          page: Home,
          min_role:0,
          max_role:5,
        },
        {
          title: '中央エコアクトとは',
          page: AboutSide,
          min_role:0,
          max_role:0,
        },
        {
          title: 'ポイントをためる',
          page: StockPoint,
          min_role:0,
          max_role:5,
        },
        {
          title: 'ポイントを交換する',
          page: ChangePoint,
          min_role:0,
          max_role:5,
        },
        {
          title: '参加メリットを見る',
          page: MeritSide,
          min_role:0,
          max_role:0,
        },
        {
          title: '参加者同士で情報交換',
          page: CommunitySide,
          min_role:3,
          max_role:5,
        },
        {
          title: 'エネルギーとCO2排出量推移',
          page: Transition,
          min_role:3,
          max_role:5,
        },
        {
          title: 'その他',
          page: Other,
          min_role:3,
          max_role:5,
        },
        {
          title: 'ログアウト',
          page: LogoutSide,
          min_role:1,
          max_role:2,
        },


      ],
      version:'',

    };
  },
computed:{
    filter_access: function () {
        return this.access.filter(function (el) {
            return el.min_role <= this.getLoginStatus && el.max_role >= this.getLoginStatus;
            //return true;
        }, this)
    }
  },
  methods: {
    loadView(index) {
      this.setIndex(index);
      this.toggleMenu();
    },
    // loadLink(url) {
    //     let target="_blank";
    //     let options ="location=yes, closebuttoncolor=#66b091,closebuttoncaption=閉じる,toolbar=yes,toolbarcolor=#d7ffe0, toolbartranslucent=no, navigationbuttoncolor=#66b091";
    //     cordova.InAppBrowser.open(this.$baseUrl + url, target, options);
    // },
    loadLink(url,token){
        if(token==true && localStorage.getItem('app_token').length > 5 ){
            url = this.$baseUrl + url + localStorage.getItem('app_token');
        }else if(url == '/home/hopix673isewoj/inquiry_app/'){
            url = this.$baseUrl + '/home/inquiry_app_g';
        }else{
            url = this.$baseUrl + url;
        }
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
    }

  },
  mounted() {
    
    document.addEventListener('deviceready', onDeviceReady.bind(this), false);
    function onDeviceReady() {
        cordova.getAppVersion.getVersionNumber(function (versionNum) {
            this.version = versionNum
        }.bind(this));
    }

  },
  
};
</script>

<style scoped>
.profile-pic {
  width: 200px;
  background-color: #fff;
  margin: 20px auto 10px;
  border: 1px solid #999;
  border-radius: 10px;
}

.profile-pic > img {
  display: block;
  max-width: 100%;
}

.btn_partci {
  text-align: center;
  padding: 5px 0;
  margin: 0 20px;
}

ons-list-item {
  color: #444;
}

.copy {
    font-size: 12px;
    text-align: center;
    margin-top: 10px;
    margin-bottom:30px
}

.ver {
    font-size: 14px;
    text-align: center;
    margin-top: 30px;
}
</style>
