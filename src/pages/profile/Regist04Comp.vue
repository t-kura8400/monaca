<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>

    <p class="plane-text">
        <img src="../../assets/profile/flow_05_s.png" style="width:100%;">
        <ul>
            <li>仮登録完了のメールをお送りしました。</li>
            <li>事前に入力したメールアドレスとパスワードを使ってログインすれば、仮登録の状態でも中央エコアクトを始めることができます。ただし、正式な登録が完了するまでは、ポイントを商品に交換することができませんのでご了承ください。</li>
            <li>入力内容を中央区環境土木部環境課ゼロカーボン推進係で確認したあと、最長5日程度（土日祝日を除く）で正式な登録完了のメールをお送りします。正式な登録が完了した後は、すべての機能を利用することができるようになります。</li>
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
    }
  }
};
</script>

<style scoped>




</style>
