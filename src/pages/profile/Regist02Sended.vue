<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>

    <p class="plane-text">
        <img src="../../assets/profile/flow_01_s.png" style="width:100%;">
        <ul>
            <li>入力いただいたメールアドレス宛にプロフィール入力ページへアクセスするためのURL（アドレス）をお送りしました。</li>
            <li>メールソフトにて、受信されているかご確認をお願いします。</li>
            <li>しばらく経ってもメールが届かない場合は、メールアドレスの入力に誤りがある可能性がありますので、恐れ入りますがもう1度入力をお願いいたします。</li>
            <li>URLの有効期間は24時間です。24時間が経過してしまった場合は、再度手続きをお願いします。</li>
        </ul>
    </p>

    <section style="text-align: center">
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
        btns: [
            {
            component: Home,
            label: 'TOPへ',
            },
        ]
      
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
    }
  }
};
</script>

<style scoped>




</style>
