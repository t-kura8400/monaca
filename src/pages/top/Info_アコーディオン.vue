<template>
    <v-ons-list>
      <v-ons-list-item v-for="(info, index) in news" :item="info" :index="index" :key="info.id">
        <div class="date">{{info.startDate}}</div>
        <div class="title">{{info.title}}</div>
        <div v-show="info.url" class="link" align="right">
            <v-ons-button modifier="cta" style="margin: 3px 5px; font-size:12px; background-color:#58a17d; border-radius:10px; padding:1px 5px;" @click="openSafariLink(info.url)">リンク表示</v-ons-button>
        </div>
        <div v-html="info.body"></div>
      </v-ons-list-item>
    </v-ons-list>


    <!-- <v-ons-list>
      <v-ons-list-item expandable :expanded.sync="isExpanded" v-for="info in news" 
        v-bind:item="info"
        v-bind:index="index"
        v-bind:key="info.id"
      >
        <div class="date">{{info.startDate}}</div>
        <div class="title">{{info.title}}</div>
        <div v-show="info.url" class="link" align="right">
            <v-ons-button modifier="cta" style="margin: 3px 5px; font-size:12px; background-color:#58a17d; border-radius:10px; padding:1px 5px;" @click="openSafariLink(info.url)">リンク表示</v-ons-button>
        </div>
        <div class="expandable-content" v-html="info.body"></div>
      </v-ons-list-item>
    </v-ons-list>   -->
</template>

<script>
//import axios from 'axios';

export default {
    props: ['cnt'],

  data () {
    return {
      news:[],
      isExpanded:true,
      
    };
  },

  methods: {
      getNews() {
        // alert($.fn.jquery)
        // alert('start2')
          axios.get(this.$baseUrl + '/api/top/info', {
            // auth: {
            //     'username': 'ecoact',
            //     'password': '951753'
            // },
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type': 'application/json',
            },
            params: {
                cnt: this.cnt,
            }
        }).then(response => {
            //alert('OK:' + response.status)
            this.news = response.data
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
                        console.log('click!:'+href)
                        let options ="location=no, closebuttoncolor=#66b091,closebuttoncaption=完了,toolbar=yes,toolbarcolor=#d7ffe0, toolbartranslucent=no, navigationbuttoncolor=#66b091,toolbarposition=top, usewkwebview= yes";
                        let ref = cordova.InAppBrowser.open(href, '_blank', options);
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
        loadLink(url) {
            let target="_blank";
            let options ="location=no, closebuttoncolor=#66b091,closebuttoncaption=完了,toolbar=yes,toolbarcolor=#d7ffe0, toolbartranslucent=no, navigationbuttoncolor=#66b091,toolbarposition=top";
            cordova.InAppBrowser.open(url, target, options);
        },
        openSafariLink(url){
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
                        //console.log('closed');
                        }
                    },
                    function(msg) {
                        console.log("KO: " + msg);
                    })
                } else {
                // potentially powered by InAppBrowser because that (currently) clobbers window.open
                window.open(url, '_blank', 'location=yes, usewkwebview= yes');
                }
            })
        },
        
  },
  mounted() {
    this.getNews();


       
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
    div.link {
        text-align:right;
    }

</style>


