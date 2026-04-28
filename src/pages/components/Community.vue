<template>
  <v-ons-page>
    <div class="page-title">情報交換掲示板</div>

    <section style="margin: 16px">
        <div class="border" style="width:95%; text-align:left">
            ここは、中央エコアクトへ参加登録している方同士で情報交換ができるページです。<br>
            <br>
            <div class="text-center fw-bold alert-text">【ご利用に当たっての注意事項】</div>
            <ul>
                <li>他人を誹謗中傷するような内容、他人のプライバシーや機微情報を曝すことになりかねない投稿は禁止します。</li>
                <li>他人の（肖像権に触れる可能性のある）画像や著作物等を投稿する場合は、本人の承諾を得てください。</li>
                <li>その他、投稿された内容に問題あると管理者が判断した場合は、当該投稿を削除しますのでご了承ください。</li>
                <li>投稿した内容は修正できません。また、自分の投稿の削除を希望される場合は、お問い合わせフォームを利用してご連絡ください。</li>
            </ul>

            <div align="center">
                <v-ons-button  class="btn_comm" @click="openSafariComm('/home/hopix673isewoj/community/', false)" style="text-align:center"><v-ons-icon icon="comments, material:comments" size="2x, material:2x" style="margin:4px 4px 0 4px;"></v-ons-icon><br>
                情報交換掲示板を開く</v-ons-button>
            </div>

            <div align="center" style="margin-top:35px;">
                <v-ons-button class="btn_style" @click="openSafari('https://www.chuo-ecoact.jp/home/inquiry_app')">お問い合わせフォームを開く</v-ons-button>
            </div>

        </div>

    </section>

  </v-ons-page>
</template>


<script>



	
export default {
  props: ['pageStack'],
  data() {
    return {
        param:[],             //Axios用
        headers:[],
        result:'準備中',           //Axios用
        config:[],          //Axios用
    };
  },

  mounted: function() {
    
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
    },

    openSafari(url){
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
    
    openSafariComm(url, readerMode){
        url = this.$baseUrl + url + localStorage.getItem('app_token');
        //console.log(url)

        SafariViewController.isAvailable(function (available) {
            if (available) {
            
            SafariViewController.show({
                    url: url,
                    hidden: false,
                    animated: false,
                    transition: 'curl',
                    enterReaderModeIfAvailable: readerMode,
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

  }
};
</script>



<style scoped>
.btn_comm {
        margin: 20px auto;
        background-color:#58a17d;
        padding:10px;
        width:200px;
        text-align:center;
    }
</style>
