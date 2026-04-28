<template>
  <v-ons-page>
      <div class="page-title">エネルギー消費量とCO<sub>2</sub>排出量の推移</div>
    <section>
        <ul>
            <li>エネルギー消費量とCO<sub>2</sub>排出量の推移をグラフで確認できます。</li>
            <li>以下の「グラフを表示する」ボタンを押してください。</li>
        </ul>
    </section>
    <p class="btn_partci">
    <v-ons-button v-for="page of pages" :key="page.label" modifier="large" class="btn_chart" @click="push(page.component, page.label)" style="text-align:center"><v-ons-icon icon="chart-bar, material:chart-bar" size="2x, material:2x" style="margin:4px 4px 0 4px;"></v-ons-icon><br>
    {{page.label}}</v-ons-button>
    </p>
        

    
  </v-ons-page>
</template>

<script>
import Chart from './TransitionPage.vue';


export default {
  props: ['pageStack'],

  data() {
    return {
    pages: [
        {
          component: Chart,
          label: 'グラフを表示する',
        },

      ],

    };
  },
  methods: {
    push(page, key) {

      this.pageStack.push({
        extends: page,
        onsNavigatorOptions: {
            // animation: 'lift',
            // animationOptions: { duration: 0.5 }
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
    
  },
  mounted: function() {

 

  }

};
</script>

<style scoped>
    .contents {
        margin:10px;
    }

    .title {
        font-size:20px;
        font-weight:bold;
        margin:20px 5px 10px;
    }

    .atten {
        background-color:#94d1c4;
        border-radius:15px;
        padding:15px;
        font-size: 16px;
        border: 1px solid #66b091;
    }

    .btn_chart {
        margin: 20px auto;
        background-color:#58a17d;
        padding:10px;
        width:200px;
        text-align:center;
    }

    .btn_partci {
    text-align: center;
    padding: 5px 0;
    margin: 0 20px;
    }

</style>
