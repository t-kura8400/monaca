<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>

    <p class="plane-text">
        <img src="../../assets/profile/flow_02_s.png" style="width:100%;">
        <ul v-show="resendMailBtn">
            <li>まだメールの確認が完了していないようです。</li>
            <li>お手数ですが、メールソフトにて受信されているかご確認をお願いします。</li>
            <li>受信されている場合は、メールを開いて「プロフィール登録へ進む」ボタンを押してください。</li>
            <li>メールが届いていない場合は、以下の「再度確認メールを送信する」を押してください。</li>
            <li>URLの有効期間は24時間です。24時間が経過してしまった場合も、「再度確認メールを送信する」を押してください。</li>
        </ul>
        <ul v-show="backToTobBtn">
            <li>メールを送信しました。</li>
            <li>お手数ですが、メールソフトにて受信されているかご確認をお願いします。</li>
            <li>受信されている場合は、メールを開いて「プロフィール登録へ進む」ボタンを押してください。</li>
            <li>URLの有効期間は24時間です。24時間が経過してしまった場合は、再度トップページからアクセスしてください。</li>
        </ul>
    </p>

    <section style="text-align: center" v-show="resendMailBtn">
        <v-ons-button class="btn_style" @click="mailResend">再度確認メールを送信する</v-ons-button>
    </section>

    <section style="text-align: center" v-show="backToTobBtn">
        <v-ons-button v-for="btn of btns" :key="btn.label" class="btn_style" @click="push(btn.component, btn.label)">{{btn.label}}</v-ons-button>
    </section>



    

  </v-ons-page>
</template>

<script>
import Home from '../../AppNavigator.vue';

export default {
  props: ['pageStack'],

  data() {
    return {
        resendMailBtn:true,
        backToTobBtn:false,
        btns: [
            {
            component: Home,
            label: 'TOPへ',
            },
        ],


    };
  },

  methods: {
      mailResend: function() {
          //axios でサーバーに再送信依頼

          //表示を切り替え
            this.resendMailBtn = false
            this.backToTobBtn = true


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
    }
  }
};
</script>

<style scoped>




</style>
