<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">アンケート</div>
    <section style="margin: 16px">
        <p class="indent">「中央エコアクト」では、今後も取り組み項目や交換できる商品、参加メリットなどを充実したものにしていきたいと考えています。</p>
        <p class="indent">「中央エコアクト」の充実化に当たり、みなさまのご意見やご意向を大事にしたいため、不定期にアンケートを実施するページを用意しました。また、アンケートを活用してアイデア大賞等も実施予定です！</p>
        <p class="indent">是非、アンケートに答えてポイントを獲得しましょう。</p>
        <br>
        <p class="indent">なお、回答は「中央エコアクト」の充実化以外の目的では使用しません。また、回答者の同意なしに第三者へ個人情報を提供することは一切ありません。</p>
        <p class="indent">ご協力のほど、お願いいたします！</p>
        <div class="text-danger indent-2nd" style="margin-top:10px;">※住所変更及びプロフィール変更申請中は回答できません。</div>
     
    </section>
  </v-ons-page>
</template>

<script>
	
export default {
  methods: {
    openSafari(url, mode){
        if(mode == true){
            url = this.$baseUrl + url;
        }else{
            url = url;
        }
        
        //console.log(url)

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

  }
};
</script>

<style scoped>
</style>