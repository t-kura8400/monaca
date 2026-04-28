<template>
  <v-ons-page>
      <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
      <div class="page-title">エネルギー消費量とCO<sub>2</sub>排出量推移</div>
    <div class="contents">
        <div class="title">１．エネルギー消費量（単位：MJ）</div>
        <canvas id="energy_consumption" style="width:90%;" height="250"></canvas>

        <div class="atten">
          MJ（メガジュール）は、エネルギーの大きさを表す単位です。<br>
          1MJは、消費電力1,000Wの電気ストーブを1,000秒（16分40秒）使った時のエネルギー消費量に相当します。
        </div>
    </div>

    <div class="contents">
        <div class="title">２．CO<sub>2</sub>排出量（単位：kg）</div>
        <canvas  id="co2_emissions" style="width:90%" height="250"></canvas>

        <div class="atten">
          水道のCO<sub>2</sub>排出量は、２ヶ月分の入力を各月に分割して表示しています。
        </div>
    </div>

    
  </v-ons-page>
</template>

<script>
import Chart from 'chart.js';

export default {
  props: ['pageStack'],

  data() {
    return {
       getLabel:[],
       std_energy:[],
       ele_energy:[],
       gas_energy:[],

       std_co2:[],
       ele_co2:[],
       gas_co2:[],
       water_co2:[],

       result:'',

    };
  },
  methods: {
    getList: function(){
          this.result = '取得中'
          //alert('data3:')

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
        axios.post(this.$baseUrl + '/api/transition', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                this.result = '取得完了'
                //console.log('response.data.stdElectHistory:' + JSON.stringify(response.data.stdElectHistory))
                //console.log('response.data.stdElectHistory2:' + response.data.stdElectHistory)
                this.getLabel = response.data.arrayMonth
                // console.log('label:' + this.getLabel)

                this.std_energy = response.data.stdElectHistory
                this.ele_energy = response.data.arrayElectricConsumption
                this.gas_energy = response.data.arrayGasConsumption

                this.std_co2 = response.data.stdCo2History
                this.ele_co2 = response.data.arrayElectricCo2Emission
                this.gas_co2 = response.data.arrayGasCo2Emission
                this.water_co2 = response.data.arrayWaterCo2Emission

                //グラフの描画開始
                this.makeChart();

                

            }else{
               // alert('OK:' + response.status)
                this.message="認証エラーが発生しました。"
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.result = '取得エラー'
            console.log('error:' + error)
            //alert('error_getlist:' + error)
        }.bind(this))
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
    },

    makeChart(){
        let context = document.getElementById("energy_consumption").getContext('2d')
        new Chart(context, {
        type: 'bar',
        data: {
            labels:   this.getLabel,
            datasets: [
                {
                    label: '標準世帯（電気・ガス合計）',
                    type: "line",
                    fill: false,
                    data: this.std_energy,
                    borderColor: "rgb(154, 162, 235)",
                    y: "line-standard",
                    
                },
                {
                    label: "電気",
                    data: this.ele_energy,
                    backgroundColor: "rgb(228, 221, 22)",
                },
                {
                    label: "ガス",
                    data: this.gas_energy,
                    backgroundColor: "rgb(255, 76, 76)",
                }
            ]
        },
        options: {
            responsive: false,
            plugins: {
            title: {
                display: false,
                text: 'CO2排出量',
                
                
            },
            },
            legend: {
                position: 'bottom'
            },                
            scales: {
                // X軸
                xAxes: [{
                scaleLabel: {
                    display: true,
                },
                stacked: true,
                }],
                // Y軸
                yAxes: [{
                stacked: true
                }]
            }
        }
        })
        
        
        let context2 = document.getElementById("co2_emissions").getContext('2d')
        new Chart(context2, {
        type: 'bar',
        data: {
            labels:  this.getLabel,
            datasets: [
                {
                    label: '標準世帯（電気・ガス・水道合計）',
                    type: "line",
                    fill: false,
                    data: this.std_co2,
                    borderColor: "rgb(154, 162, 235)",
                    y: "line-standard",
                },
                {
                    label: "電気",
                    data: this.ele_co2,
                    backgroundColor: "rgb(228, 221, 22)",
                },
                {
                    label: "ガス",
                    data: this.gas_co2,
                    backgroundColor: "rgb(255, 76, 76)",
                },
                {
                    label: "水道",
                    data: this.water_co2,
                    backgroundColor: "rgb(31, 173, 246)",

                }
            ]
        },
        options: {
            responsive: false,
            plugins: {
            title: {
                display: false,
                text: 'CO2排出量'
            },
            },
            legend: {
                position: 'bottom'
            },                
            scales: {
                // X軸
                xAxes: [{
                scaleLabel: {
                    display: true,
                },
                stacked: true,
                }],
                // Y軸
                yAxes: [{
                stacked: true
                }]
            }
        }
        })
    }
    
  },
  mounted: function() {
      this.getList();

    //   this.getLabel=["2月",
    //     "3月",
    //     "4月",
    //     "5月",
    //     "6月",
    //     "7月",
    //     "8月",
    //     "9月",
    //     "10月",
    //     "11月",
    //     "12月",
    //     "1月",]

        // this.std_energy=[
        //     6495,
        //     6495,
        //     6495,
        //     3627,
        //     2899,
        //     2899,
        //     2899,
        //     2899,
        //     3627,
        //     6495,
        //     6495,
        //     6495,                
        // ]

        // this.ele_energy=[
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     1620,
        //     1368,
        //     1584,
        //     1450.8,
        // ]

        // this.gas_energy=[
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     2609.97,
        //     3479.96,
        //     3914.95,
        //     4349.95,
        // ]

        // this.std_co2=[
        //     528,
        //     528,
        //     528,
        //     302,
        //     308,
        //     308,
        //     308,
        //     308,
        //     302,
        //     528,
        //     528,
        //     528,
        // ]

        // this.ele_co2=[
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     220.05,
        //     185.82,
        //     215.16,
        //     197.07,
        // ]

        // this.gas_co2=[
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     130.2,
        //     173.6,
        //     195.3,
        //     217,
        // ]

        // this.water_co2=[
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     0,
        //     33.3,
        //     33.3,
        //     26.64,
        //     26.64,
        // ]

        //this.makeChart()


  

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

</style>
