// Webpack CSS import
import 'onsenui/css/onsenui.css';
import 'onsenui/css/onsen-css-components_eco.css';
//import 'onsenui/css/onsen-css-components.css';
//import '../src/assets/css/onsen-css-components_eco.css';
import './theme.css';

// JS import
import Vue from 'vue';
import VueOnsen from 'vue-onsenui'; // This already imports 'onsenui'
import ons from 'onsenui';
import gv from './mixins/globalValiables';


import CustomToolbar from './partials/CustomToolbar.vue';
import AppNavigator from './AppNavigator.vue';


Vue.use(VueOnsen);
Vue.component('custom-toolbar', CustomToolbar); // Common toolbar
Vue.mixin(gv);

Vue.filter('errmessage', function (value) {
    if (!value) return ''
    value = value.toString()
    return value
})


Vue.prototype.$baseUrl = 'https://www.chuo-ecoact.jp'
//Vue.prototype.$baseUrl = 'https://chuo-eco.medc.jp'

Vue.prototype.buildNum = 3


new Vue({
  el: '#app',
  render: h => h(AppNavigator),
    beforeCreate() {
    // Shortcut for Material Design
    Vue.prototype.md = this.$ons.platform.isAndroid();

    // Set iPhoneX flag based on URL
    if (ons.platform.isIPhoneX()) {
        document.documentElement.setAttribute('onsflag-iphonex-portrait', '');
        document.documentElement.setAttribute('onsflag-iphonex-landscape', '');
    }

    // document.addEventListener('resume', () => {
    //     setTimeout(() => {
    //         console.log('Resume!');
    //     }, 0);
    // });
    },

 });
