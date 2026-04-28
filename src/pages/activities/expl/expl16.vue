<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">「りゆぽ～と」での標準服等の譲り受け</div>
    <section style="margin: 16px">
        <p class="indent">中央区では、卒業や成長に伴って着られなくなった区立学校・幼稚園の標準服・園服の寄付を募り、クリーニングや補修を行ったうえで、必要とする子どもの保護者に譲渡する標準服等リユース事業「りゆぽ～と」を行っています（譲り受ける側がクリーニング等の実費相当額を負担）。</p>
        <p class="indent">「りゆぽ～と」では、事業に参加している幼稚園や小中学校で標準服・園服を回収したうえで、毎月1回、園服・標準服の譲渡会を行います。</p>
        <p class="indent">譲渡会で園服・標準服を購入し、「中央エコアクト」専用QRコードをご自身のスマートフォンで読み取ることで、1回につき300Pを獲得することができます。</p>
        <p class="indent">対象となる幼稚園・小中学校、対象となる園服・標準服の種類、譲渡会の詳細などを下記のページで確認したうえで、是非、ご利用ください。</p>
        <p class="mt-4 mb-0">〔参照〕</p>
            <div class="indent-2nd">◯<a href="javascript:void(0);" @click="openSafari('https://www.city.chuo.lg.jp/a0036/machizukuri/bika/reuse/hyojunfukutou.html', false)">中央区標準服等リユース事業「りゆぽ～と」（中央区 WEBサイト）</a></div>


     <div>
        <div class="text-center" style="font-size: 110%; margin-top:25px;">《<a href="javascript:void(0);" @click="openSafari('https://www.chuo-ecoact.jp/home/activities/expl/exp16_app#more', false)">より知識を深めたい方へ</a>》</div>
    </div>       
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