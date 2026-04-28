<template>
  <v-ons-page>
    <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
    <div class="page-title">ポイント獲得と交換の履歴</div>
    
    
    <section style="margin: 16px">
        <div class="border" style="width:80%">
            <div class="text-center fw-bold; text-primary" style="width:100%; margin-bottom:5px">現在交換できるポイント</div>
            <div class="text-center fw-bold" style="margin-bottom5px;">{{points}}ポイント</div>
        </div>
    </section>

    <hr>
    
    <section>
    ■表示する年月<br>
    <div class="text-center mb-2">
        <v-ons-select 
        class="btn_select"
        v-model="selectedmonth"
        @change="changeMonth"
        >
        <option v-for="month in selectors" :value="month.date">
            {{ month.label }}
        </option>
        </v-ons-select>
    </div>
    
    <table>
        <tr>
            <th class="table_border" nowrap>登録日</th>
            <th class="table_border"></th>
            <th class="table_border">内容</th>
            <th class="table_border" nowrap>ポイント</th>
        </tr>
        <tr v-for="ph in pointhistories" :key="ph.id">
            <td class="table_border table_padding" style="font-size:80%">{{formatDate(ph.get_date, 'MM/dd HH:mm')}}</td>
            <td nowrap class="table_border table_padding" style="color:#66b091" v-if="ph.point > 0">獲得</td>
            <td nowrap class="table_border table_padding" style="color:#66b091" v-if="ph.point == 0">－</td>
            <td nowrap class="table_border table_padding" style="color:#FF0000" v-if="ph.point < 0">消費</td>
            <td class="table_border table_padding">{{ph.content}}</td>
            <td class="table_border text-end table_padding">{{Math.abs(Number(ph.point)).toLocaleString()}}P</td>
        </tr>
    </table>

    </section>

  </v-ons-page>
</template>

<script>
	
export default {
  props: ['pageStack'],

  data() {
    return {
        selectedmonth:'',
        months:[],
        pointhistories:[],
        points:'',
        selectors:[],
        parm:'',
    
    };
  },
  methods: {

      changeMonth: function() {
          this.getList(this.selectedmonth)
      },
      getList: function(yyyymm){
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
            'yyyymm':yyyymm,
        }
        axios.post(this.$baseUrl + '/api/history', this.param,this.config)
        .then(function(response){
            if(response.status == 200){
                //alert('OK:' + response.status)
                this.result = '取得完了'
                // alert('OK0:' + response.data)
                // alert('OK1:' + JSON.stringify(response.data))
                // alert('OK2:' + JSON.stringify(response.data.acts))
                // alert('OK3:' + JSON.stringify(response.data.situation))

                this.points = Number(response.data.points).toLocaleString()
                this.selectors = response.data.selectors
                this.selectedmonth = response.data.parm.yyyymm

                if(response.data.pointhistories.data.length > 0){
                    this.pointhistories = response.data.pointhistories.data
                }else{
                    this.pointhistories = [{"id":1,"get_date":"－","point":"0","content":"獲得・交換の履歴がありません"}]
                }
                

                //console.log('pointhistories:' + JSON.stringify(this.pointhistories))
                //console.log('points:' + this.points)
                //console.log('selectors:' + JSON.stringify(this.selectors))
                //console.log('parm:' + JSON.stringify(this.selectedmonth))


            }else{
                //alert('OK:' + response.status)
                this.message="認証エラーが発生しました。"
                console.log('response.status:' + response.status)
            }

            
        }.bind(this))
        .catch(function(error){
            this.result = '取得エラー'
            console.log('error:' + error)
            alert('error_getlist:' + error)
        }.bind(this))
      },

      formatDate: function(date, format) {
        date = new Date(date);
        format = format.replace(/yyyy/g, date.getFullYear());
        format = format.replace(/MM/g, ('0' + (date.getMonth() + 1)).slice(-2));
        format = format.replace(/dd/g, ('0' + date.getDate()).slice(-2));
        format = format.replace(/HH/g, ('0' + date.getHours()).slice(-2));
        format = format.replace(/mm/g, ('0' + date.getMinutes()).slice(-2));
        format = format.replace(/ss/g, ('0' + date.getSeconds()).slice(-2));
        format = format.replace(/SSS/g, ('00' + date.getMilliseconds()).slice(-3));
        return format;
      },
  },
  mounted() {

    this.getList();
 
  }
};
</script>

<style scoped>
.table_border {
    border-bottom: 1px solid #0B8886;
    height: 35px;
}
.table_padding{
    padding: 1px 2px;
}
</style>
