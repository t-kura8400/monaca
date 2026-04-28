export default {
    computed: {
        getLoginStatus() {
            let today = new Date();
            let app_date = localStorage.getItem('app_date');
            let year1 = today.getFullYear();
            let month1 = today.getMonth() + 1;
            month1 = ( '00' + month1 ).slice( -2 );
            let day1 = today.getDate();
            day1 = ( '00' + day1 ).slice( -2 );
            let today2 = year1 + "-" + month1 + "-" + day1;

            // console.log('app_date:' + app_date)
            // console.log('today2:' + today2)

            if(today2 == app_date){ //今日取得したapp_tokenであれば、
                return localStorage.getItem('role');
            }else{
                console.log('check')
                localStorage.setItem('app_date', today2);
                return this.getServer();
            }
        },
        test() {
            return false
        },
    },


    methods: {
        getServer() {

            let role = localStorage.getItem('role');
            // console.log('today2:' + today2)
            // console.log('app_date:' +app_date )

            if(localStorage.getItem('app_token') !== '' && localStorage.hasOwnProperty('app_token')){ //app_token が空欄でなかったら
                //サーバーへ送信して取得
                const config = {
                headers:{
                    'X-Requested-With': 'XMLHttpRequest',
                    'Content-Type':'application/json;charset=utf-8;'
                }
                }
                //パラメーターの設定
                const param = {
                'email': localStorage.getItem('email'),
                'app_token': localStorage.getItem('app_token'),
                }
                //axios送信
                axios.post(this.$baseUrl + '/api/session',param,config)
                .then(function(res){
                    console.log('start axios')
                    this.result = res.data
                    // console.log('res0:' + JSON.stringify(res.data))
                    // console.log('token:' + this.result.app_token)
                    // console.log('token_date:' + this.result.token_date)
                    // console.log('role1:' + this.result.role)
                    if(this.result.status == true){
                        localStorage.setItem('app_token', this.result.app_token);
                        localStorage.setItem('app_date', this.result.token_date);
                        localStorage.setItem('role', this.result.role);

                        role = this.result.role;
                        //console.log('role2:' + role)                     
                
                    }else {
                        role = 0;
                        localStorage.setItem('app_token', '');
                        localStorage.setItem('app_date', '');
                        localStorage.setItem('role', 0);
                        console.log('eroor:' + this.result.error )
                    }
                    //console.log('res1:' +'%o', this.result)
                }.bind(this))
                .catch(function(error){
                    role = 0;
                    localStorage.setItem('app_token', '');
                    localStorage.setItem('app_date', '');
                    localStorage.setItem('role', 0);
                    console.log('結果:' + error.message)
                }.bind(this))

            }else{
                role = 0;
                localStorage.setItem('app_token', '');
                localStorage.setItem('app_date', '');
                localStorage.setItem('role', 0);
            }
            //console.log('role3:' + role) 
            return role;

        }
   },

}