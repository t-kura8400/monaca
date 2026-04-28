<template>
  <v-ons-page>
      <login :page-stack="pageStack" />

    <v-ons-list>
        <v-ons-list-item modifier="chevron" tappable v-for="btn of btns" :key="btn.label"  @click="push(btn.component, btn.label)"><v-ons-icon :icon="btn.icon" size="1x, material:1x" style="color: #66b091;"></v-ons-icon>　{{btn.label}}</v-ons-list-item>
    </v-ons-list>
  </v-ons-page>
</template>

<script>
import About from './About.vue';
import Merit from './Merit.vue';
import Logout from './Logout.vue';
import PointHistory from './PointHistory.vue';
import ChangeMail from './ChangeMail.vue';
import ChangePass from './ChangePass.vue';
import ChangeProfile from './ChangeProfile.vue';
import ChangeAddress from './ChangeAddress.vue';
import Withdrawal from './Withdrawal.vue';
import ChangeNickname from './ChangeNickname.vue';


export default {
  props: ['pageStack'],

  data() {
    return {
        btns: [
            {
            component: About,
            label: '中央エコアクトとは',
            icon: this.md() ? 'leaf' : 'leaf',
            },
            {
            component: Merit,
            label: '参加メリットを見る',
            icon: this.md() ? 'medal' : 'medal',
            },
            {
            component: PointHistory,
            label: 'ポイント獲得と交換の履歴を見る',
            icon: this.md() ? 'parking' : 'parking',
            },
            {
            component: ChangeMail,
            label: 'メールアドレスを変更する',
            icon: this.md() ? 'envelope' : 'envelope',
            },
            {
            component: ChangePass,
            label: 'パスワードを変更する',
            icon: this.md() ? 'key' : 'key',
            },
            {
            component: ChangeNickname,
            label: 'ニックネームを見る（変更する）',
            icon: this.md() ? 'user' : 'user',
            },
            {
            component: ChangeProfile,
            label: 'プロフィールを見る（変更する）',
            icon: this.md() ? 'user' : 'user',
            },
            {
            component: ChangeAddress,
            label: '住所を変更する',
            icon: this.md() ? 'address-card' : 'address-card',
            },
            {
            component: Withdrawal,
            label: '退会する',
            icon: this.md() ? 'trash' : 'trash',
            },
            {
            component: Logout,
            label: 'ログアウト',
            icon: this.md() ? 'lock-open' : 'lock-open',
            },
        ],

    };
  },
  methods: {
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
    md() {
      return this.$ons.platform.isAndroid();
    }
    
  }
};
</script>

<style scoped>

</style>
