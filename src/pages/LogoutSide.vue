<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>

    <section style="margin: 16px">
      ログアウトします。<br>
      よろしければ「ログアウト」を押してください。
    </section>

    <section style="text-align: center">
        <v-ons-button v-for="btn of btns" :key="btn.label" class="btn_style" @click="push(btn.component, btn.label)">{{btn.label}}</v-ons-button>
    </section>

   
  </v-ons-page>
</template>

<script>
import Home from '../AppNavigator.vue';


export default {
  props: ['pageStack'],

  data() {
    return {
        btns: [
            {
            component: Home,
            label: 'ログアウト',
            },
        ],
      
    };
  },
  computed:{
      filter_pages: function () {
          return this.pages.filter(function (el) {
                  return el.role !== this.getLoginStatus;
          }, this)
      }
  },
  methods: {
    push(page, key) {
        localStorage.setItem('email', '');
        localStorage.setItem('app_token', '');
        localStorage.setItem('app_date', '');
        localStorage.setItem('role', 0);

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
    loadView(index) {
      this.setIndex(index);
      this.toggleMenu();
    },
    
  }
};
</script>
<style scoped>

</style>
