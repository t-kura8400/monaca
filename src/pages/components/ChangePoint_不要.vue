<template>
<v-ons-page>
    <div class="page-title">特典一覧</div>
</v-ons-page>
  <v-ons-page>
    <v-ons-card v-for="(plist , index) in plists" :key="index">
      <img :src="'https://www.chuo-ecoact.jp/images/point_redeem/'+plist.img_url1" :alt="plist.title" style="width: 100%">
      <div class="title">{{plist.title}}</div>
      <div class="content">
        <div align="right" style="margin:10px 5px" v-show="loginStatus > 4">
          <v-ons-button style="background-color:#58a17d" @click="p_change_web(plist.t1)">交換</v-ons-button>
        </div>
        <v-ons-list>
          <v-ons-list-header class="p_text">詳細</v-ons-list-header>
          <v-ons-list-item v-html="plist.comments" class="p_text"></v-ons-list-item>
          <v-ons-list-item class="p_text">必要なポイント：{{plist.point.toLocaleString()}}P</v-ons-list-item>
          <v-ons-list-item class="p_text">残り：{{plist.stock.toLocaleString()}}個</v-ons-list-item>
        </v-ons-list>
      </div>
    </v-ons-card>
  </v-ons-page>
</template>


<script>

export default {
  props: ['pageStack','loginStatus'],

  data() {
    return {
        plists:'',


      
    };
  },
  components: {

  },

  mounted: function() {

    this.getLists();    
    
    
  },

  methods: {
    getLists() {
        axios.get(this.$baseUrl + '/api/privilege', {
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type': 'application/json',
            },
        }).then(response => {
        //alert('OK:' + response.status)
        this.plists = response.data
        // console.log('getNews')
        // console.log('replaceTag1')

        //document.addEventListener('DOMContentLoaded', function(event) {
            let arrATag = document.getElementsByTagName('a');
            if (arrATag.length > 0) {
                // console.log('replaceTag2')
                replaceATag(arrATag);
            }
        //}, false);

        function replaceATag(arrATag){
            for(let i = 0; i < arrATag.length; i++) {
                (function(a) {
                let href = a.href;
                a.href = '#';
                a.onclick = function(){
                    let ref = cordova.InAppBrowser.open(href, '_blank', 'location=yes');
                    return false;
                }
                })(arrATag[i]);
                // console.log('replaceTag3')
            }
        }    



    }).catch(error => {
        //alert('error9:'+ error)
        this.news = [{
            'id':1,
            'startDate':'',
            'title':'お知らせはありません',
            'body':''
            
        }]
    });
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
    p_change_web(id) {
        let target="_blank";
        let options ="location=yes, closebuttoncolor=#66b091,closebuttoncaption=閉じる,toolbar=yes,toolbarcolor=#d7ffe0, toolbartranslucent=no, navigationbuttoncolor=#66b091, usewkwebview= yes";
        let url = '/home/point_redeem/detail/';
        cordova.InAppBrowser.open(this.$baseUrl + url + id, target, options);
    },
  },
};
</script>



<style scoped>
.p_text {
    font-size:120%;
}
.title {
    font-size:20px;
    font-weight:bold;
}


</style>
