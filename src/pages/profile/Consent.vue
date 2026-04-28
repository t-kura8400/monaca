<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>

    <div class="page-title">利用規約への同意</div>
    <p class="plane-text">「中央エコアクト」では、以下の利用規約が適用されます。<br>下記の利用規約に同意頂ける場合は、「同意して次へ」のボタンから次の手順にお進みください。<br>
      左上の「＜ 戻る」を押すと利用登録手続きを中止します。</p>


    <v-ons-list modifier="inset">
      <v-ons-list-header class="header-text">参加者利用規約</v-ons-list-header>
      <v-ons-list-title class="title-text">第1章　総則</v-ons-list-title>
      <v-ons-list-item expandable :expanded.sync="isExpanded">
        第1条　定義
        <div class="expandable-content">
            <p class="text_indent">1. 「中央エコアクト」とは、中央区が当参加者利用規約（以下「本規約」といいます。）に同意をした参加登録者に提供するサービスおよび仕組みを指すものとします。</p>
            <p class="text_indent">2. 「参加登録者」とは本規約の内容に同意した上で、「中央エコアクト」への参加を申し込み、中央区が承認した方を指すものとします。</p>
            <p class="text_indent">3. 「中央エコアクト」WEBサイト（以下「本サイト」といいます。）とは、「中央エコアクト」を提供することを目的として中央区が運営するサイトを指すものとします。</p>
            <p class="text_indent">4. 「中央エコアクト」スマートフォン用アプリケーション（以下「本アプリ」といいます。）とは、「中央エコアクト」を提供することを目的として中央区が運営するスマートフォン用アプリケーションを指すものとします。</p>
        </div>
      </v-ons-list-item>
      <v-ons-list-item expandable :expanded.sync="isExpanded">
        第2条　本規約の適用範囲
        <div class="expandable-content">
            <p class="text_indent">1. 本規約は、中央区が承認した方へ「中央エコアクト」を提供するにあたり、その諸条件を定めるものであり、すべての参加登録者に適用するものとします。</p> 
        </div>
      </v-ons-list-item>
      <v-ons-list-item expandable :expanded.sync="isExpanded">
        第3条　本規約の変更
        <div class="expandable-content">
            <p class="text_indent">1. 本規約の内容は中央区が必要と認めた場合は、参加登録者の承諾および事前の通知を行うことなく変更できるものとします。</p>
            <p class="text_indent">2. 変更後の本規約は、本サイトおよび本アプリに表示した時点より効力を生じるものとします。</p> 
        </div>
      </v-ons-list-item>

      <v-ons-list-title class="title-text">第2章　参加登録者</v-ons-list-title>
      <v-ons-list-item expandable :expanded.sync="isExpanded">
        第4条　参加申し込み
        <div class="expandable-content">
            <p class="text_indent">1. 「中央エコアクト」への参加を希望する方は、本規約の内容に同意した上で、中央区が定めた手続きにより参加を申し込み、中央区が承認することにより参加することができるものとします。</p>
            <p class="text_indent">2. 中央区は、「中央エコアクト」への参加の申し込みがあった場合、住民基本台帳に関する業務において、管理されている情報を利用することができるものとします。</p> 
        </div>
      </v-ons-list-item>
      <v-ons-list-item expandable :expanded.sync="isExpanded">
        第5条　参加資格
        <div class="expandable-content">
            <p class="text_indent">1． 「中央エコアクト」への参加資格は、次の条件をすべて満たす方が有するものとします。</p> 
	  <p class="indent-4th">（1） 中央区に在住の方</p>
	  <p class="indent-4th">（2） 中央区との連絡手段として、確実に疎通できる電子メールアドレスを提供し、中央区からのメール等の配信を許諾する方</p>
	  <p class="indent-4th">（3） 次の事項にすべて同意する方</p>
	  <p class="indent-5th">・申し込みにあたり、住民基本台帳に関する業務において、管理されている情報を利用すること</p>
	  <p class="indent-5th">・ポイントを商品に交換する際は、中央区内に住民票がある場合のみ申請が可能であり、中央区から転出した場合は申請することができないこと</p>
	  <p class="indent-5th">・いかなる理由があろうと、中央区外の住所で商品を受け取ることができないこと</p>
	  <p class="indent-5th">・商品を取り扱う主管課に対して、環境課から取組状況を提供すること</p>
            <p class="text_indent">2． 「中央エコアクト」は、1世帯につき代表者1名のみが参加登録できるものとします。</p>
        </div>
      </v-ons-list-item>  
      <v-ons-list-item expandable :expanded.sync="isExpanded">
        第6条　利用主体
        <div class="expandable-content">
            <p class="text_indent">1. 「中央エコアクト」は、参加登録者および同じ世帯に住む家族のみが利用できるものとし、参加登録者は、第三者に「中央エコアクト」を利用させてはならないものとします。</p> 
        </div>
      </v-ons-list-item>         
      <v-ons-list-item expandable :expanded.sync="isExpanded">
        第7条　利用終了
        <div class="expandable-content">
            <p class="text_indent">1. 参加登録者が、「中央エコアクト」の利用を終了する場合は、中央区が定めた手続きにより退会するものとします。なお、再度参加を希望する際には、中央区が定めた手続きにより参加を申し込み、あらためて中央区の承認を得るものとします。</p> 
        </div>
      </v-ons-list-item>        
       <v-ons-list-item expandable :expanded.sync="isExpanded">
        第8条　参加者情報の変更
        <div class="expandable-content">
            <p class="text_indent">1. 参加登録者のメールアドレス、氏名、住所、住宅の区分、世帯人数、家族の氏名、ガスの種類のいずれか（以下「参加者情報」といいます。）に変更が生じた場合、中央区が定めた手続きにより変更するものとします。なお、このうち住所に変更が生じた場合は、あらためて中央区の承認を得るものとします。</p> 
        </div>
      </v-ons-list-item>        
       <v-ons-list-item expandable :expanded.sync="isExpanded">
        第9条　参加資格の一時停止等
        <div class="expandable-content">
            <p class="text_indent">1. 参加登録者が次の事由のいずれかに該当する場合、中央区は参加登録者に事前の通知をすることなく、サービスの一部を制限もしくは、参加資格を一時停止または取り消すことができるものとします。</p> 
	  <p class="indent-4th">（1）本規約に違反した場合</p>
	  <p class="indent-4th">（2）第5条に定める条件を満たしていない場合</p>
	  <p class="indent-4th">（3）参加登録者の参加者情報に変更が生じたが、変更手続きを行わなかった場合</p>
	  <p class="indent-4th">（4）その他、参加登録者またはその家族が「中央エコアクト」の利用者として適当でないと判断した場合</p>
            <p class="text_indent">2. 前項に基づき中央区が参加登録者の参加資格を取り消したことにより、参加登録者またはその家族もしくは、第三者に生じた不利益、損害について、中央区は一切の責任を負わないものとします。また、参加登録者またはその家族もしくは、第三者に生じた不利益、損害に対する補償および費用の負担は参加登録者が行うものとします。</p>
        </div>
      </v-ons-list-item>    
      <v-ons-list-item expandable :expanded.sync="isExpanded">
        第10条　私的利用範囲外の禁止
        <div class="expandable-content">
            <p class="text_indent">1． 参加登録者およびその家族は、「中央エコアクト」を利用して取得したいかなる情報、データ、ソフトウェア等も、著作権法で定める参加登録者個人の私的使用範囲を超えて使用できないものとします。</p>
            <p class="text_indent">2． 参加登録者およびその家族は、前項に違反する行為を第三者に行わせることはできないものとします。</p> 
        </div>
      </v-ons-list-item>       
      <v-ons-list-item expandable :expanded.sync="isExpanded">
        第11条　譲渡、売買等の禁止
        <div class="expandable-content">
            <p class="text_indent">1. 参加登録者およびその家族は、その有する権利を第三者に譲渡または売買、名義変更、質権の設定、担保に供する行為等はできないものとします。</p>
        </div>
      </v-ons-list-item>      
      <v-ons-list-item expandable :expanded.sync="isExpanded">
        第12条　通知
        <div class="expandable-content">
            <p class="text_indent">1． 中央区は、参加登録者に対し、必要に応じ本サイトおよび本アプリ上への掲示により通知を行うことができるものとします。</p>
            <p class="text_indent">2． 中央区は、参加登録者に対し、必要に応じ電子メールにより連絡および要請を行うことができるものとします。</p> 
        </div>
      </v-ons-list-item> 
      
      <v-ons-list-title class="title-text">第3章　運営</v-ons-list-title>
       <v-ons-list-item expandable :expanded.sync="isExpanded">
        第13条　「中央エコアクト」の終了・中止・変更等
        <div class="expandable-content">
            <p class="text_indent">中央区は、参加登録者に事前の通知をすることなく、「中央エコアクト」を終了または中止すること、もしくは内容を変更することができるものとします。</p> 
            <p class="text_indent">「中央エコアクト」は、日本国の法令の下にサービスを制限されることがあります。</p> 
        </div>
      </v-ons-list-item>     
       <v-ons-list-item expandable :expanded.sync="isExpanded">
        第14条　免責
        <div class="expandable-content">
            <p class="text_indent">1. 参加登録者およびその家族は、「中央エコアクト」を利用して行う一切の判断および行為を、参加登録者の責任の下で行なうものとします。また、中央区は、当該判断および行為について、いかなる責任も負わないものとします。</p>
            <p class="text_indent">2. 参加登録者またはその家族と第三者との間で発生する全てのトラブルについては、参加登録者と当事者間で直接解決するものとし、中央区はいかなる責任も負わないものとします。</p> 
            <p class="text_indent">3. 中央区は、参加登録者またはその家族が「中央エコアクト」を利用して行う一切の判断および行為に起因して参加登録者またはその家族もしくは、第三者が被った損害について、いかなる責任も負わないものとします。</p> 
            <p class="text_indent">4． 中央区は、「中央エコアクト」の終了、中止、内容の変更もしくは、サービスの制限に際し、これに起因して参加登録者またはその家族もしくは、第三者が被った損害について、いかなる責任も負わないものとします。</p> 
        </div>
      </v-ons-list-item>    
      <v-ons-list-item expandable :expanded.sync="isExpanded">
        第15条　個人情報等の取得および利用
        <div class="expandable-content">
            <p class="text_indent">1． 中央区は、「中央エコアクト」の運営および充実ならびに、中央区の地球温暖化対策の充実および効果検証を目的として、本サイトおよび本アプリを用いて次の個人情報等を取得し、その目的の達成に必要な範囲内で利用するものとします。</p> 
		<table class="table table-bordered border-Secondary" style="font-size: 90%">
  <thead>
    <tr>
      <th scope="col" style="width: 30%" class="table-success"><div class="text-center">取得する個人情報等</div></th>
      <th scope="col" style="width: 30%" class="table-success"><div class="text-center">個人情報等の利用目的</div></th>
      <th scope="col" style="width: 30%" class="table-success"><div class="text-center">取得方法</div></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>メールアドレス、パスワード、氏名、ニックネーム、住所、住宅の区分、世帯人数、家族の氏名、ガスの種類</td>
      <td>・「中央エコアクト」の運営および拡充<br>
・中央区の地球温暖化対策の充実及び効果検証
</td>
      <td>参加登録者またはその家族の手入力により登録</td>
    </tr>
    <tr>
      <td>取り組み状況（省エネ行動の実施状況、電気、ガス、水道の使用量等）およびそれを証明する書類（電気、ガス、水道の検針票等）</td>
      <td>・取り組みに対してポイントを付与する際に、条件を満たしているかを確認するため<br>
・中央区の地球温暖化対策の充実及び効果検証
</td>
      <td>参加登録者またはその家族の手入力および手作業により登録</td>
    </tr>
    <tr>
      <td>スマートフォンの位置情報</td>
      <td>・取り組みに対してポイントを付与する際に、条件を満たしているかを確認するため</td>
      <td>スマートフォンによる自動取得</td>
    </tr>
    <tr>
      <td>友達（被紹介者）の氏名</td>
      <td>・「友達紹介」の取り組みに対してポイントを付与する際に、紹介者と被紹介者を明確にするため</td>
      <td>参加登録者（紹介者）の手入力により登録</td>
    </tr>
  </tbody>
</table>

            <p class="text_indent">2． 本サイトおよび本アプリを用いた個人情報等の取得にあたっては、入力時における確認操作によって本人の同意を得たものとします。</p> 
            <p class="text_indent">3． 中央区は、本サイトおよび本アプリを用いて取得した情報について、統計処理により個人が特定できない情報に加工し、公開できるものとします。</p> 
        </div>
      </v-ons-list-item>        
      <v-ons-list-item expandable :expanded.sync="isExpanded">
        第16条　個人情報等の第三者提供の制限
        <div class="expandable-content">
            <p class="text_indent">1. 中央区環境課は、参加登録者に対する商品を取り扱う主管課に対して、参加登録者の個人情報等を提供できるものとします。</p>
            <p class="text_indent">2. 中央区は、参加登録者の個人情報等を次のいずれかに該当する場合を除き、前項を除く第三者に提供しないものとします。</p> 
		<p class="indent-4th">（1）本人の承諾を得た場合</p>
		<p class="indent-4th">（2）業務委託先に業務遂行上必要な範囲内で提供する場合</p>
		<p class="indent-4th">（3）その他、法令等により開示を要請された場合</p>
        </div>
      </v-ons-list-item>
    
    </v-ons-list>
    <section style="text-align: center; margin: 20px">
      <v-ons-button class="btn_style" @click="openSafariRegist('/home/profile/regist01_emailApp', false)">同意して次へ</v-ons-button>
      <p class="text-center" style="font-size:80%">Webブラウザでの登録となります。</p>
    </section>
  </v-ons-page>
</template>

<script>
import Regist01 from './Regist01Email.vue';

export default {
  props: ['pageStack'],

  data() {
    return {
      btns: [
        {
          component: Regist01,
          label: '参加登録',
        },
      ]
    };
  },

  methods: {
    openSafariRegist(url, readerMode){
        url = this.$baseUrl + url;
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
    push(page, key) {
      this.pageStack.push({
        extends: page,
        data() {
          return {
            toolbarInfo: {
              backLabel: '戻る',
              title: key
            }
          }
        }
      });
    }
  }
};
</script>

<style scoped>
.header-text {
  font-size:18px;
  font-weight:bold;
  padding: 5px 10px;
}
.title-text {
  margin-top: 20px;
  font-size:16px;
  font-weight:bold;
  padding: 5px 10px 18px;
  border-bottom: 1px solid #333;
  color: #0B8886;
}

.text_indent {
	padding-left:1.1em;
	text-indent:-1.1em;
}


</style>
