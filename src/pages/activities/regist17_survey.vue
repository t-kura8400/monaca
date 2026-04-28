<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">アンケート（一覧）</div>
		  
    <section style="margin: 16px" v-show="ques.length!=0">
        <ul>
            <li>現在、以下のアンケートが実施中です。</li>
            <li>各アンケートをタップすると、アンケート回答ページが表示されます。</li>
            <li>一時保存機能はございません、ご注意ください。</li>
        </ul>
        <div class="text-danger text-center">{{message}}</div>
    </section>
    <section v-show="ques.length!=0">
        <div style="text-align:right">
            <v-ons-button modifier="outline" style="margin: 8px 0" @click="getInitData"><v-ons-icon icon="rotate-right"></v-ons-icon>アンケートリストを更新</v-ons-button>
        </div>
        
        <v-ons-list>
            <v-ons-list-item modifier="chevron" tappable v-for="(que , index) in ques" :key="que.id" @click="enqItem(que.id,que.answered)">
                <div class="enq_title">{{que.subject}}</div>
                <div class="enq_description">{{que.description}}</div>
                <div class="enq_limit">期限：{{que.enddates}}</div>
                <div class="enq_point">付与ポイント：{{que.point}}P</div>
                <div class="enq_done" v-show="que.answered">【回答済】</div>
            </v-ons-list-item>
        </v-ons-list>
    </section>

    <section style="margin: 24px 16px 0" v-show="ques.length==0">
        <div>現在公開中のアンケートはありません。</div>
    </section>

    <section style="margin-top:60px;">
        <div align="center">
            <v-ons-button class="btn_style" @click="pageStack.pop()">取り組み一覧へ戻る</v-ons-button>
        </div>
    </section>
  </v-ons-page>
</template>

<script>
import { ValidationObserver, ValidationProvider, extend, localize } from 'vee-validate';
import { required, email, length, regex, numeric, max, min, max_value, min_value, required_if, confirmed } from 'vee-validate/dist/rules';


export default {
  props: ['pageStack'],

    data() {
    return {
        message:'',

        ques:[],

        // param:[],             //Axios用
        // headers:[],
        // result:'',           //Axios用
        // config:[],          //Axios用

        pointPerTime:100,
        content:'',



    }

  },
    computed: {


    },
	methods: {
      getInitData: function(){
          //this.message = '取得中'
          //alert('data3:')

        const config = {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type':'application/json;charset=utf-8;' 
            }
        }
        //パラメーターの設定
        const param = {
            'email': localStorage.getItem('email'),
            'app_token': localStorage.getItem('app_token')
        }
        //console.log(JSON.stringify(this.param))
        //console.log('%j', this.param)
        //alert('URL:'+this.$baseUrl);
        axios.post(this.$baseUrl + '/api/activities/survey', param,config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                //this.message = '取得完了'
                // alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.getData))
                // alert('OK3:' + JSON.stringify(response.data.situation))
                
                this.ques = response.data.queLists
                //console.log('getData:' + JSON.stringify(this.getData))
                //console.log('getData:' + '%o', this.ques);
                //alert(this.getData.ques)
                
            
            }else{
                alert('OK:' + response.status)
                this.message="認証エラーが発生しました。"
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.message = '取得エラー'
            console.log('error:' + error)
            alert('error_getlist:' + error)
        }.bind(this))
      },

      enqItem: function(id,answered){
          if(answered==true){
              alert('回答済みです。');
          }else{
              //alert('回答します。');
              //console.log(localStorage.getItem('app_token'));
            let url = this.$baseUrl + '/home/hopix673isewok/survey/' + localStorage.getItem('app_token') + '/' + id;
            //console.log('url:' + url);
            //alert(url);
            
            let self = this;//thisのスコープ保持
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
                        console.log(result);
                        if (result.event === 'opened') {
                        //console.log('opened');
                        //１日前を取得
                        let today = new Date();
                        today.setDate(today.getDate() - 1)
                        let year1 = today.getFullYear();
                        let month1 = today.getMonth() + 1;
                        month1 = ( '00' + month1 ).slice( -2 );
                        let day1 = today.getDate();
                        let today2 = year1 + "-" + month1 + "-" + day1;
                        console.log(today2)
                        //app_token を１日前に設定
                        localStorage.setItem('app_date', today2);
                        } else if (result.event === 'loaded') {
                        //console.log('loaded');
                        } else if (result.event === 'closed') {
                        console.log('closed');
                        const config = {
                            headers: {
                                'X-Requested-With': 'XMLHttpRequest',
                                'Content-Type':'application/json;charset=utf-8;' 
                            }
                        }
                        console.log('config'+JSON.stringify(config));
                        //パラメーターの設定
                        const param = {
                            'email': localStorage.getItem('email'),
                            'app_token': localStorage.getItem('app_token')
                        }
                        console.log('param'+JSON.stringify(param));
                        //console.log(JSON.stringify(param))
                        //console.log('%j', param)
                        //console.log('URL:'+this.apiUrl);
                        
                        axios.post(self.$baseUrl + '/api/activities/survey', param,config)
                        .then(function(response){
                            if(response.status == 200){
                                //alert('OK:' + response.status)
                                //console.log('getData1:' + '%o', response.data.queLists);
                                self.ques = response.data.queLists;
                                //console.log('getData:' + JSON.stringify(this.getData))
                                
                            
                            }else{
                                alert('OK:' + response.status)
                                self.message="認証エラーが発生しました。"
                                console.log('response.status:' + response.status)
                            }

                            
                        }.bind(self))
                        .catch(function(error){
                            self.message = '取得エラー'
                            console.log('error:' + error)
                            alert('error_getlist:' + error)
                        }.bind(self))
                        }
                    },
                    function(msg) {
                        console.log("OK: " + msg);
                    })
                } else {
                // potentially powered by InAppBrowser because that (currently) clobbers window.open
                window.open(url, '_blank', 'location=yes, usewkwebview= yes');
                }
            })
          }
      },



	},
    mounted() {

        this.getInitData();
        
        
    },

}
</script>

<style scoped>
    div.enq_title {
        font-size:18px;
        font-weight:bold;
        color:#58a17d;
        width:100%;
    }

    div.enq_description{
        font-size:16px;
        color:#58a17d;
        width:95%;
    }

    div.enq_limit {
        font-size:16px;
        width:95%;
    }

    div.enq_point {
        font-size:16px;
        width:50%;
    }

    div.enq_done {
        font-size:16px;
        color:#FF0000;
        width:50%;
    }



</style>
