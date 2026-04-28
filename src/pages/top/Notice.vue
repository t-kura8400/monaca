<template>
  <div>
    <!-- <v-ons-list>
      <v-ons-list-item expandable :expanded.sync="isExpanded" v-for="notice in notices" 
        v-bind:item="notice"
        v-bind:index="index"
        v-bind:key="notice.id"
      >
        <div class="date">{{notice.regDate}}</div>
        <div class="title">{{notice.title}}</div>
        <div class="expandable-content" v-html="notice.body"></div>
      </v-ons-list-item>
    </v-ons-list> -->


    <v-ons-list>
        <div v-for="(notice, index) in notices" :key="index">
            <v-ons-list-item @click="toggleExpand(index)">
                <div class="list-item-content">
                {{ notice.title }}
                <v-icon :class="{ rotated: isExpanded[index] }"><v-ons-icon :icon="currentIcon"></v-ons-icon></v-icon>
                </div>
                
            </v-ons-list-item>

            <div v-show="isExpanded[index]" class="expandable-content">
                <span v-html="notice.body"></span>
            </div>
        </div>

    </v-ons-list>

  </div>
</template>

<script>
//import axios from 'axios';

export default {
    props: ['cnt','clr'],

  data () {
    return {
      notices:[],
      maxId:0,
      isExpanded: {}, // 各アイテムの開閉状態を管理
      currentIcon: '',
      
      
    };
  },

  methods: {
      getNotices: function(){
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
            'cnt': this.cnt,
        }
        axios.post(this.$baseUrl + '/api/top/notice', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //console.log('notice:' + JSON.stringify(response.data))
                this.notices = response.data.topAtten
                this.maxId = response.data.attMaxId
                //console.log('body:' + (this.notices[0].body))
                //console.log('length:' + this.notices.length)
                for(let i=0; i < this.notices.length; i++){
                    this.notices[i].body = this.notices[i].body.replace(/\n/g, '<br>')
                }
                //console.log('clear:' + this.clr)
                if(this.clr == '100'){
                    this.clearNotice();
                }
                
            }else{
                //console.log('notice2:' + response.data)
                this.notices = [{
                'id':1,
                'regDate':'',
                'title':'通知はありません',
                'body':''
                }]
            }
        }.bind(this))
        .catch(function(error){
            //console.log('notice3:' + response.data)
            this.notices = [{
                'id':1,
                'regDate':'',
                'title':'通知はありません',
                'body':''
            }]
        }.bind(this))
      },

      clearNotice: function(){
          console.log('Notice Clear')
          window.FirebasePlugin.setBadgeNumber(0);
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
                'maxid':this.maxId
            }
            axios.post(this.$baseUrl + '/api/attention/setRead', this.param,this.config)
            .then(function(response){
                if(response.status == 200){
                    //console.log('notice:' + JSON.stringify(response.data))
                    if(response.data.status == true){
                        console.log('success:通知のクリアが完了しました。')
                    }
                }else{
                    //console.log('notice2:' + response.data)
                    console.log('error1:通知のクリアができませんでした。')
                }
            }.bind(this))
            .catch(function(error){
                //console.log('notice3:' + response.data)
                console.log('error2:通知のクリアができませんでした。')
            }.bind(this))
        },

        toggleExpand(index) {
        this.$set(this.isExpanded, index, !this.isExpanded[index]);
        },

  },
  mounted() {
      this.getNotices();

      this.currentIcon = this.$ons.platform.isIOS() ? 'fa-angle-up' : 'md-chevron-up';

        
  },

};
</script>

<style scoped>
    div.date {
        width: 100%;
        margin: 10px 30px 0 0;
    }
    div.title {
        margin: 10px 30px 5px 0;
    }

    .list-item-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
    }

    .expandable-content {
        padding: 10px;
        background-color: #f7f7f7;
        border-top: 1px solid #ddd;
    }

    .rotated {
        transform: rotate(180deg);
        transition: transform 0.3s ease;
    }

</style>


