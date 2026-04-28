<template>
  <v-ons-page>
    <custom-toolbar>
      {{ title }}
      <v-ons-toolbar-button slot="right" v-show="noticeNumber > 0">
        <v-ons-icon icon="ion-ios-notifications, notifications-active" size="2x, material:2x" style="color:#f00" @click="pushNotice()"><span class="noticeNum">{{noticeNumber}}</span></v-ons-icon>
      </v-ons-toolbar-button>
      <v-ons-toolbar-button slot="right" @click="toggleMenu()">
        <v-ons-icon icon="ion-ios-menu, material:md-menu" size="2x, material:2x"></v-ons-icon>
      </v-ons-toolbar-button>
    </custom-toolbar>

    <v-ons-tabbar position="bottom" hide-tabs="false"
      :tabs="filter_tabs"
      :visible="true"
      :index.sync="tabIndex"
    >
    </v-ons-tabbar>
  </v-ons-page>
</template>

<script>
import Home from './pages/Home.vue';
import AboutSide from './pages/AboutSide.vue';
import StockPoint from './pages/StockPoint.vue';
import ChangePoint from './pages/ChangePoint.vue';
import MeritSide from './pages/MeritSide.vue';
import CommunitySide from './pages/CommunitySide.vue';
import Transition from './pages/Transition.vue';
import LoginSide from './pages/LoginSide.vue';
import Logout from './pages/Logout.vue';
import Other from './pages/Other.vue';
import NoticeAll from './pages/NoticeAll.vue';

export default {
  props: ['pageStack', 'setOptions', 'toggleMenu', 'setIndex'],

  data () {
    return {
      noticeNumber:0,
      noticeLinks:[
        { 
          component:NoticeAll,
          label: '通知一覧',
        }
      ],
      tabs: [
        {
          title: 'TOP',
          label: 'TOP',
          icon: this.md() ? 'home' : 'home',
          page: Home,
          props: { pageStack: this.pageStack, setIndex: this.setIndex },
          min_role:0,
          max_role:5,
        },
        {
          title: '中央エコアクトとは',
          label: '中央エコアクト',
          icon: this.md() ? 'leaf' : 'leaf',
          page: AboutSide,
          props: { pageStack: this.pageStack, setIndex: this.setIndex },
          min_role:0,
          max_role:0,
        },
        {
          title: 'ポイントをためる',
          label: 'ためる',
          icon: this.md() ? 'parking' : 'parking',
          page: StockPoint,
          props: { pageStack: this.pageStack, setIndex: this.setIndex },
          min_role:0,
          max_role:5,
        },
        {
          title: 'ポイントを交換する',
          label: '交換',
          icon: this.md() ? 'sync' : 'sync',
          page: ChangePoint,
          props: { pageStack: this.pageStack, setIndex: this.setIndex },
          min_role:0,
          max_role:5,
        },
        {
          title: '参加メリットを見る',
          label: 'メリット',
          icon: this.md() ? 'medal' : 'medal',
          page: MeritSide,
          props: { pageStack: this.pageStack, setIndex: this.setIndex },
          min_role:0,
          max_role:0,
        },
        {
          title: '参加者同士で情報交換',
          label: '情報交換',
          icon: this.md() ? 'comments' : 'comments',
          page: CommunitySide,
          props: { pageStack: this.pageStack, setIndex: this.setIndex },
          min_role:3,
          max_role:5,
        },
        {
          title: 'エネルギーとCO2排出量推移',
          label: '推移',
          icon: this.md() ? 'chart-bar' : 'chart-bar',
          page: Transition,
          props: { pageStack: this.pageStack, setIndex: this.setIndex },
          min_role:3,
          max_role:5,
        },
        {
          title: 'その他',
          label: 'その他',
          icon: this.md() ? 'gear' : 'gear',
          page: Other,
          props: { pageStack: this.pageStack, setIndex: this.setIndex },
          min_role:3,
          max_role:5,
        },
        {
          title: 'ログアウト',
          label: 'ログアウト',
          icon: this.md() ? 'lock-open' : 'lock-open',
          page: Logout,
          props: { pageStack: this.pageStack, setIndex: this.setIndex },
          min_role:1,
          max_role:2,
        },

        
        
      ]
    };
  },
  computed: {
    title() {
      return this.md() ? '中央エコアクト' : this.filter_tabs[this.index].title;
    },
    index: {
      get() {
        return this.setIndex(); // Without args returns the current index
      },
      set(index) {
        this.setIndex(index);
      }
    },
    tabIndex: {
      get() {
        // let result = this.setIndex();
        // if(result >= 100){
        //     result = 100;
        // }
        return this.setIndex(); // Without args returns the current index
      },
      set(index) {
        this.setIndex(index);
      },
    },
    filter_tabs: function () {
        return this.tabs.filter(function (el) {
            return el.min_role <= this.getLoginStatus && el.max_role >= this.getLoginStatus;
        }, this)
    }
  },
  methods: {
    md() {
      return this.$ons.platform.isAndroid();
    },
    pushNotice() {
      this.pageStack.push({
        extends: NoticeAll,
        data() {
          return {
            toolbarInfo: {
              backLabel: '戻る',
              title: '通知一覧',
            }
          }
        }
      });
    },
    getNotice: function(){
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
        axios.post(this.$baseUrl + '/api/attention', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                // alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                
                this.noticeNumber = response.data.unreadCount
                //console.log('acts:' + this.acts)

            }else{
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.result = '取得エラー'
            console.log('error:' + error)
            alert('error_getlist:' + error)
        }.bind(this))
      },
  },
  mounted(){
        if(this.getLoginStatus > 0){
            this.getNotice();
        }


      
  },
};
</script>