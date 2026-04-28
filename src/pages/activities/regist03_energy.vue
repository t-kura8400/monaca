<template>
    <v-ons-page>
        <custom-toolbar v-bind="toolbarInfo"></custom-toolbar>
        <div class="page-title">エネルギー消費量等の記録</div>

        <section style="margin: 16px">
            <div class="atten_box_y">
                <p>
                    【重要】2025年4月1日以降のエネルギー消費量等の入力方法について
                </p>
                <ul>
                    <li>
                        電気、ガス、水道の使用量の入力月を2025年4月1日以降の登録から、「使用日数の多い月」での登録とさせていただくことになりました。
                    </li>
                </ul>
            </div>
            <ul>
                <li>
                    毎月の電気、ガス、1ヶ月おきの水道の使用量を入力してください（3カ月前までさかのぼって入力することができます）。
                </li>
                <li>
                    <span class="text-danger"
                        >請求月ではなく、「使用日数の多い月」での入力をお願いします。</span
                    ><br />
                    複数月にまたがって使用している場合は、使用期間のうち、日数の多い月での登録をお願いします。<br />
                    【電気・ガスの場合】<br />
                    4月20日から5月19日の使用期間であれば5月での登録をお願いします。<br />
                    【水道の場合】<br />
                    4月20日から6月19日の使用期間であれば5月での登録をお願いします。
                </li>
                <li>
                    申請された入力月と検針票等の「使用日数の多い月」が一致していない場合は、修正をお願いする場合があります。
                </li>
                <li>
                    入力して登録ボタンを押すと、1項目につき{{pointPerRegist}}Pを獲得することができます。
                </li>
                <li>
                    検針票をアップロードすると、さらに標準世帯のエネルギー消費量と水道使用量に対する削減率に応じたポイントをそれぞれ獲得することができます（削減率（%）×{{reductionRatePoint}}Pで算出されますが、１ヶ月の削減率によるポイント獲得の上限は、電気・ガスで{{reductionRatePoint*50}}P、水道で{{reductionRatePoint*50}}P、合計{{reductionRatePoint*50*2}}Pとなります）。
                </li>
                <li v-show="content" class="text-danger">{{content}}</li>
                <li>
                    入力内容と検針票を中央区環境土木部環境課ゼロカーボン推進係で確認したあと、ポイントが加算されます（入力に間違いがあった場合は、通知でお知らせしますので、修正のうえ再度検針票のアップロードをお願いします）。
                </li>
                <li>
                    エネルギー消費量は、電気とガスの検針票を2つともアップロードした時点から<span
                        style="color:red"
                        >最長5日程度（土日祝日を除く）</span
                    >でポイントが加算されます（電気使用量とガス使用量が同じ検針票に記載されている場合は、同じ検針票を電気とガスのそれぞれの欄にアップロードする必要があります）。
                </li>
                <li>
                    水道使用量は、水道の検針票をアップロードした時点から<span
                        class="text-danger"
                        >最長5日程度（土日祝日を除く）</span
                    >でポイントが加算されます。
                </li>
            </ul>
            <div class="atten_box">
                <p>オール電化住宅にお住いの場合</p>
                <ul>
                    <li>
                        ガスの種類を「都市ガス」又は「
                        LPガス」と登録している方は、「プロフィール変更」ページで「オール電化住宅」に変更をお願いします。<span
                            class="text-danger"
                            >※2024年7月１日からシステムを変更しましたので、ご協力をお願いします。</span
                        >
                    </li>
                    <li>
                        ガスの種類を「オール電化住宅」と登録している場合は、毎月ガスの使用量を登録する必要はありません。
                    </li>
                    <li>
                        電気使用量を入力して登録ボタンを押すと、電気使用量の登録分の{{pointPerRegist}}Pに加え、ガス使用量も登録したとみなしてプラス{{pointPerRegist}}Pを獲得することができます。
                    </li>
                    <li>
                        さらに電気使用量の検針票をアップロードすると、電気使用量から算出したエネルギー消費量をもとに、標準世帯のエネルギー消費量に対する削減率に応じたポイントを獲得することができます（削減率（％）×{{reductionRatePoint}}P）。
                    </li>
                </ul>
            </div>
        </section>
        <section>
            <div class="">
                ■入力する年月
                <div class="text-center mb-2">
                    <v-ons-select
                        v-model="monthSelect"
                        @change="changeSelect"
                        class="btn_select"
                    >
                        <option
                            v-for="(selectMonth, index) in selectMonths"
                            :key="selectMonth.id"
                            :value="selectMonth.date"
                        >
                            {{selectMonth.label}}
                        </option>
                    </v-ons-select>
                </div>
                <div
                    class="indent-7th"
                    style="font-size:80%; padding-bottom:1px;"
                >
                    注1：入力期限は{{inputLimit}}月末です。
                </div>
                <div class="alert-text indent-7th" style="font-size:80%">
                    注2：入力期限の間際に検針票を登録した場合、内容に誤りがあると、再度の申請の際に入力期限を超え申請できなくなることがありますのでご注意ください。
                </div>

                <div
                    class="border text-center"
                    style="margin: 5px; auto; width:90%;"
                >
                    {{inputMonth}}月のポイント＝{{monthly_sum_point}}P
                    <div style="font-size:70%">
                        検針票の確認が完了した場合の獲得ポイントです。
                    </div>
                    <div v-show="max_message" class="text-start text-danger" style="font-size:70%">2025年7月までに承認された月の獲得ポイントは、上記の表示ポイントと異なる場合があります。正しい獲得ポイントはポイント履歴からご確認ください。</div>
                </div>

                <div class="std_box">
                    <table>
                        <thead>
                            <tr>
                                <th colspan="2">
                                    【標準世帯】　{{housing_type_text}}・{{household_size_text}}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>・エネルギー消費量</td>
                                <td class="text-end">
                                    ＝{{std_energy_format}}MJ
                                </td>
                            </tr>
                            <tr>
                                <td>・水道使用量（2カ月分）</td>
                                <td class="text-end">
                                    ＝{{std_water_format}}㎥
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="alert-text text-center">{{message}}</div>

            <div class="std_box">
                <table>
                    <thead>
                        <tr>
                            <th colspan="3">
                                【標準世帯に対する削減率】{{result}}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>・エネルギー消費量</td>
                            <td class="text-end" nowrap>
                                <span v-show="reduction_energy_point !== -1"
                                    >＝{{reduction_energy}}％{{reduction_energy_word}}</span
                                >
                            </td>
                            <td class="text-end">
                                ⇒<span v-show="reduction_energy_point !== -1"
                                    >{{reduction_energy_point}}P</span
                                ><span v-show="reduction_energy_point === -1"
                                    >電気とガスを入力してください</span
                                >
                            </td>
                        </tr>
                        <tr v-show="eg_max">
                            <td colspan="3">
                                <div v-show="eg_max" class="text-danger" style="font-size: 85%">⇑削減量に応じたポイント獲得の上限に達しました</div>
                            </td>
                        </tr>
                        <tr>
                            <td>・水道使用量（2カ月分）</td>
                            <td
                                class="text-end"
                                v-show="dispflag.water && water_usage!==''"
                                nowrap
                            >
                                ＝{{reduction_water}}％{{reduction_water_word}}
                            </td>
                            <td
                                class="text-end"
                                v-show="dispflag.water && water_usage!=='' && reduction_water_point>=0"
                            >
                                ⇒{{reduction_water_point}}P
                            </td>
                            <td
                                class="text-end"
                                colspan="2"
                                v-show="water_usage=='' && dispflag.water&& water_usage!=0"
                            >
                                ⇒水道を入力してください。
                            </td>
                            <td
                                class="text-end"
                                colspan="2"
                                v-show="!dispflag.water"
                            >
                                この月はポイント獲得対象外
                            </td>
                        </tr>
                        <tr v-show="w_max">
                            <td colspan="4">
                                <div v-show="w_max" class="text-danger" style="font-size: 85%">⇑削減量に応じたポイント獲得の上限に達しました</div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="table-scroll">
                <table class="perform">
                    <ValidationObserver v-slot="ObserverProps">
                        <form name="monthly1" method="post">
                            <tr>
                                <th rowspan="2" class="text-center type_name">
                                    項目
                                </th>
                                <th rowspan="2" class="text-center">使用量</th>
                                <th colspan="2" class="text-center">
                                    {{inputMonth}}月の実績
                                </th>
                                <th rowspan="2" class="text-center">
                                    使用量の登録<br />
                                    1項目につき{{pointPerRegist}}P
                                </th>
                                <th rowspan="2" class="text-center">
                                    削減量に応じた<br />ポイントの獲得<span
                                        style="font-size: 70%"
                                        >*4</span
                                    ><br />
                                    （削減率（％）×{{reductionRatePoint}}P）
                                </th>
                            </tr>
                            <tr>
                                <th>エネルギー消費量</th>
                                <th>CO<sub>2</sub>排出量</th>
                            </tr>
                            <tr>
                                <td class="text-center type_name">電気</td>
                                <td class="text-start" style="width:80px">
                                    <ValidationProvider
                                        name="電気使用量"
                                        :rules="{min_value:0}"
                                        v-slot="ProviderProps"
                                        vid="ele_usage"
                                    >
                                        <input
                                            type="number"
                                            name="ele_usage"
                                            v-model="ele_usage"
                                            style="width:50px;font-size:18px"
                                            min="0"
                                        />kWh
                                        <div
                                            v-show="ProviderProps.errors[0]"
                                            class="alert_txt"
                                        >
                                            {{ ProviderProps.errors[0] }}
                                        </div>
                                    </ValidationProvider>
                                </td>
                                <td class="text-center" style="width:130px">
                                    {{ele_energy}}MJ
                                </td>
                                <td class="text-center" style="width:140px">
                                    {{ele_co2}}kg
                                </td>
                                <td class="text-center" style="width:90px">
                                    <button
                                        type="button"
                                        class="btn_style text-white"
                                        style="font-size:20px"
                                        :disabled="ele_usage == '' || ele_disabled == 1"
                                        @click="if(dispflag.gas){monthlysend(1,ele_usage)}else{monthlysend_nogas(1,ele_usage)}"
                                    >
                                        登録
                                    </button>
                                    <div
                                        v-show="ele_disabled == 1"
                                        class="text-danger"
                                        style="font-size:80%"
                                    >
                                        承認済
                                    </div>
                                </td>
                                <td class="text-end" style="width:180px">
                                    <div
                                        class="text-danger text-center"
                                        style="font-size:75%; margin:-5px 0 7px;"
                                        v-show="ele_usage == '' && ele_disabled !== 1"
                                    >
                                        使用量を入力してから「検針票画像を選択/撮影」<br
                                            class="sp"
                                        />ボタンを押してください。
                                    </div>
                                    <div
                                        class="text-danger text-center"
                                        style="font-size:75%"
                                        v-show="!ele_slips_3 && ele_disabled !== 1"
                                    >
                                        ３枚まで登録可。<br
                                            class="sp"
                                        />１枚ずつ登録してください。
                                    </div>
                                    <!--Spinner-->
                                    <div
                                        v-show="spinner1"
                                        class="spinner_sending"
                                    >
                                        <v-ons-progress-bar
                                            indeterminate
                                        ></v-ons-progress-bar>
                                        <v-ons-progress-circular
                                            indeterminate
                                        ></v-ons-progress-circular>
                                    </div>
                                    <ValidationProvider
                                        name="電気検針票（１枚目）"
                                        :rules="{ required:false }"
                                        v-slot="ProviderProps"
                                        vid="ele_file_1"
                                    >
                                        <label
                                            class="upload_btn"
                                            for="file_upload1_1"
                                        >
                                            検針票を選択<br />／撮影する（１枚目）
                                            <input
                                                type="file"
                                                ref="image"
                                                name="ele_file_1"
                                                id="file1_1"
                                                @change="validate_uploads1_1"
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onchange="$('#fake_text_box1_1').val($(this).prop('files')[0].name)"
                                                :disabled="ele_disabled == 1"
                                            />
                                            <input
                                                type="text"
                                                id="file_upload1_1"
                                                value="ファイル選択"
                                                onClick="$('#file1_1').click();"
                                                :disabled="ele_usage == '' || ele_disabled == 1"
                                            />
                                        </label>
                                        <div
                                            v-show="isDisplay1_1"
                                            class="errmsg"
                                        >
                                            ファイル選択済み(「画像登録」を押してください）
                                        </div>
                                        <input
                                            type="text"
                                            v-show="isDisplay1_1"
                                            id="fake_text_box1_1"
                                            v-model="fake_text_box1_1"
                                            value=""
                                            class="file_text"
                                            readonly
                                            onClick="$('#file1_1').click();"
                                        />
                                        <div
                                            class="text-danger text-center"
                                            style="font-size:75%"
                                            v-show="ele_slips_1"
                                        >
                                            アップロード済
                                        </div>
                                        <div v-show="isDisplay1_1">
                                            <button
                                                type="button"
                                                class="btn_style text-white"
                                                style="font-size:20px"
                                                :disabled="ele_usage == '' || ele_disabled == 1 || spinner1==true"
                                                @click="if(dispflag.gas){monthlysend(1,ele_usage,'ele_file_1',1,1)}else{monthlysend_nogas(1,ele_usage,'ele_file_1',1,1)}"
                                            >
                                                画像登録
                                            </button>
                                            <a
                                                href="javascript:void(0);"
                                                class="clear_link"
                                                v-on:click="reset_upload('ele_file_1')"
                                                >ファイルをクリア</a
                                            >
                                        </div>
                                        <div
                                            v-show="ProviderProps.errors[0]"
                                            class="alert_txt"
                                        >
                                            {{ ProviderProps.errors[0] }}
                                        </div>
                                    </ValidationProvider>
                                    <ValidationProvider
                                        name="電気検針票（２枚目）"
                                        :rules="{ required:false }"
                                        v-slot="ProviderProps"
                                        vid="ele_file_2"
                                    >
                                        <label
                                            class="upload_btn"
                                            for="file_upload1_2"
                                            v-show="ele_slips_1 && (ele_disabled !== 1 || ele_slips_2)"
                                        >
                                            検針票を選択<br />／撮影する（２枚目）
                                            <input
                                                type="file"
                                                ref="image"
                                                name="ele_file_2"
                                                id="file1_2"
                                                @change="validate_uploads1_2"
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onchange="$('#fake_text_box1_2').val($(this).prop('files')[0].name)"
                                                :disabled="ele_disabled == 1"
                                            />
                                            <input
                                                type="text"
                                                id="file_upload1_2"
                                                value="ファイル選択"
                                                onClick="$('#file1_2').click();"
                                                :disabled="ele_usage == '' || ele_disabled == 1"
                                            />
                                        </label>
                                        <div
                                            v-show="isDisplay1_2"
                                            class="errmsg"
                                        >
                                            ファイル選択済み(「画像登録」を押してください）
                                        </div>
                                        <input
                                            type="text"
                                            v-show="isDisplay1_2"
                                            id="fake_text_box1_2"
                                            v-model="fake_text_box1_2"
                                            value=""
                                            class="file_text"
                                            readonly
                                            onClick="$('#file1_2').click();"
                                        />
                                        <div
                                            class="text-danger text-center"
                                            style="font-size:75%"
                                            v-show="ele_slips_2"
                                        >
                                            アップロード済
                                        </div>
                                        <div v-show="isDisplay1_2">
                                            <button
                                                type="button"
                                                class="btn_style text-white"
                                                style="font-size:20px"
                                                :disabled="ele_usage == '' || ele_disabled == 1 || spinner1==true"
                                                @click="monthlysend(1,ele_usage,'ele_file_2',1,2)"
                                            >
                                                画像登録
                                            </button>
                                            <a
                                                href="javascript:void(0);"
                                                class="clear_link"
                                                v-on:click="reset_upload('ele_file_2')"
                                                >ファイルをクリア</a
                                            >
                                        </div>
                                        <div
                                            v-show="ProviderProps.errors[0]"
                                            class="alert_txt"
                                        >
                                            {{ ProviderProps.errors[0] }}
                                        </div>
                                    </ValidationProvider>
                                    <ValidationProvider
                                        name="電気検針票（３枚目）"
                                        :rules="{ required:false }"
                                        v-slot="ProviderProps"
                                        vid="ele_file_3"
                                        v-show="ele_slips_2 && (ele_disabled !== 1 || ele_slips_3)"
                                    >
                                        <label
                                            class="upload_btn"
                                            for="file_upload1_3"
                                        >
                                            検針票を選択<br />／撮影する（３枚目）
                                            <input
                                                type="file"
                                                ref="image"
                                                name="ele_file_3"
                                                id="file1_3"
                                                @change="validate_uploads1_3"
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onchange="$('#fake_text_box1_3').val($(this).prop('files')[0].name)"
                                                :disabled="ele_disabled == 1"
                                            />
                                            <input
                                                type="text"
                                                id="file_upload1_3"
                                                value="ファイル選択"
                                                onClick="$('#file1_3').click();"
                                                :disabled="ele_usage == '' || ele_disabled == 1"
                                            />
                                        </label>
                                        <div
                                            v-show="isDisplay1_3"
                                            class="errmsg"
                                        >
                                            ファイル選択済み(「画像登録」を押してください）
                                        </div>
                                        <input
                                            type="text"
                                            v-show="isDisplay1_3"
                                            id="fake_text_box1_3"
                                            v-model="fake_text_box1_3"
                                            value=""
                                            class="file_text"
                                            readonly
                                            onClick="$('#file1_3').click();"
                                        />
                                        <div
                                            class="text-danger text-center"
                                            style="font-size:75%"
                                            v-show="ele_slips_3"
                                        >
                                            アップロード済
                                        </div>
                                        <div v-show="isDisplay1_3">
                                            <button
                                                type="button"
                                                class="btn_style text-white"
                                                style="font-size:20px"
                                                :disabled="ele_usage == '' || ele_disabled == 1 || spinner1==true"
                                                @click="monthlysend(1,ele_usage,'ele_file_3',1,3)"
                                            >
                                                画像登録
                                            </button>
                                            <a
                                                href="javascript:void(0);"
                                                class="clear_link"
                                                v-on:click="reset_upload('ele_file_3')"
                                                >ファイルをクリア</a
                                            >
                                        </div>
                                        <div
                                            v-show="ProviderProps.errors[0]"
                                            class="alert_txt"
                                        >
                                            {{ ProviderProps.errors[0] }}
                                        </div>
                                    </ValidationProvider>
                                </td>
                            </tr>
                            <input type="hidden" name="token" v-model="token" />
                            <input
                                type="hidden"
                                name="user_id"
                                v-model="user_id"
                            />
                        </form>
                    </ValidationObserver>
                    <br />
                    <hr style="margin-top:8px;" />
                    <ValidationObserver v-slot="ObserverProps">
                        <form name="monthly2" method="post">
                            <tr v-show="dispflag.gas || gas_disabled == 1">
                                <td class="text-center type_name">
                                    ガス<span style="font-size: 70%">*1*2</span>
                                </td>
                                <td class="text-start" style="width:90px">
                                    <ValidationProvider
                                        name="ガス使用量"
                                        :rules="{min_value:0}"
                                        v-slot="ProviderProps"
                                    >
                                        <input
                                            type="number"
                                            name="gas_usage"
                                            v-model="gas_usage"
                                            style="width:50px;font-size:18px"
                                            min="0"
                                        />㎥
                                        <div
                                            v-show="ProviderProps.errors[0]"
                                            class="alert_txt"
                                        >
                                            {{ ProviderProps.errors[0] }}
                                        </div>
                                    </ValidationProvider>
                                </td>
                                <td class="text-center" style="width:140px">
                                    {{gas_energy}}MJ
                                </td>
                                <td class="text-center" style="width:135px">
                                    {{gas_co2}}kg
                                </td>
                                <td class="text-center" style="width:115px">
                                    <button
                                        type="button"
                                        class="btn_style text-white"
                                        style="font-size:20px"
                                        :disabled="gas_usage == '' || gas_disabled == 1"
                                        @click="monthlysend(2,gas_usage)"
                                    >
                                        登録
                                    </button>
                                    <div
                                        v-show="gas_disabled == 1"
                                        class="text-danger"
                                        style="font-size:80%"
                                    >
                                        承認済
                                    </div>
                                </td>
                                <td class="text-end" style="width:180px">
                                    <div
                                        class="text-danger text-center"
                                        style="font-size:75%; margin:-5px 0 7px;"
                                        v-show="gas_usage == '' && gas_disabled !== 1"
                                    >
                                        使用量を入力してから「検針票画像を選択/撮影」<br
                                            class="sp"
                                        />ボタンを押してください。
                                    </div>
                                    <div
                                        class="text-danger text-center"
                                        style="font-size:75%"
                                        v-show="!gas_slips_3 && gas_disabled !== 1"
                                    >
                                        ３枚まで登録可。<br
                                            class="sp"
                                        />１枚ずつ登録してください。
                                    </div>
                                    <!--Spinner-->
                                    <div
                                        v-show="spinner2"
                                        class="spinner_sending"
                                    >
                                        <v-ons-progress-bar
                                            indeterminate
                                        ></v-ons-progress-bar>
                                        <v-ons-progress-circular
                                            indeterminate
                                        ></v-ons-progress-circular>
                                    </div>
                                    <ValidationProvider
                                        name="ガス検針票（１枚目）"
                                        :rules="{ required:false }"
                                        v-slot="ProviderProps"
                                    >
                                        <label
                                            class="upload_btn"
                                            for="file_upload2_1"
                                        >
                                            検針票を選択<br />／撮影する（１枚目）
                                            <input
                                                type="file"
                                                ref="image"
                                                name="gas_file_1"
                                                id="file2_1"
                                                @change="validate_uploads2_1"
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onchange="$('#fake_text_box2_1').val($(this).prop('files')[0].name)"
                                                :disabled="gas_disabled == 1"
                                            />
                                            <input
                                                type="text"
                                                id="file_upload2_1"
                                                value="ファイル選択"
                                                onClick="$('#file2_1').click();"
                                            />
                                        </label>
                                        <div
                                            v-show="isDisplay2_1"
                                            class="errmsg"
                                        >
                                            ファイル選択済み(「画像登録」を押してください）
                                        </div>
                                        <input
                                            type="text"
                                            v-show="isDisplay2_1"
                                            id="fake_text_box2_1"
                                            v-model="fake_text_box2_1"
                                            value=""
                                            class="file_text"
                                            readonly
                                            onClick="$('#file2_1').click();"
                                        />
                                        <div
                                            class="text-danger text-center"
                                            style="font-size:75%"
                                            v-show="gas_slips_1"
                                        >
                                            アップロード済
                                        </div>
                                        <div v-show="isDisplay2_1">
                                            <button
                                                type="button"
                                                class="btn_style text-white"
                                                style="font-size:20px"
                                                :disabled="gas_usage == '' || gas_disabled == 1 || spinner2==true"
                                                @click="monthlysend(2,gas_usage,'gas_file_1',1,1)"
                                            >
                                                画像登録
                                            </button>
                                            <a
                                                href="javascript:void(0);"
                                                class="clear_link"
                                                v-on:click="reset_upload('gas_file_1')"
                                                >ファイルをクリア</a
                                            >
                                        </div>
                                        <div
                                            v-show="ProviderProps.errors[0]"
                                            class="alert_txt"
                                        >
                                            {{ ProviderProps.errors[0] }}
                                        </div>
                                    </ValidationProvider>
                                    <ValidationProvider
                                        name="ガス検針票（２枚目）"
                                        :rules="{ required:false }"
                                        v-slot="ProviderProps"
                                        v-show="gas_slips_1 && (gas_disabled !== 1 || gas_slips_2)"
                                    >
                                        <label
                                            class="upload_btn"
                                            for="file_upload2_2"
                                        >
                                            検針票を選択<br />／撮影する（２枚目）
                                            <input
                                                type="file"
                                                ref="image"
                                                name="gas_file_2"
                                                id="file2_2"
                                                @change="validate_uploads2_2"
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onchange="$('#fake_text_box2_2').val($(this).prop('files')[0].name)"
                                                :disabled="gas_disabled == 1"
                                            />
                                            <input
                                                type="text"
                                                id="file_upload2_2"
                                                value="ファイル選択"
                                                onClick="$('#file2_2').click();"
                                            />
                                        </label>
                                        <div
                                            v-show="isDisplay2_2"
                                            class="errmsg"
                                        >
                                            ファイル選択済み(「画像登録」を押してください）
                                        </div>
                                        <input
                                            type="text"
                                            v-show="isDisplay2_2"
                                            id="fake_text_box2_2"
                                            v-model="fake_text_box2_2"
                                            value=""
                                            class="file_text"
                                            readonly
                                            onClick="$('#file2_2').click();"
                                        />
                                        <div
                                            class="text-danger text-center"
                                            style="font-size:75%"
                                            v-show="gas_slips_2"
                                        >
                                            アップロード済
                                        </div>
                                        <div v-show="isDisplay2_2">
                                            <button
                                                type="button"
                                                class="btn_style text-white"
                                                style="font-size:20px"
                                                :disabled="gas_usage == '' || gas_disabled == 1 || spinner2==true"
                                                @click="monthlysend(2,gas_usage,'gas_file_2',1,2)"
                                            >
                                                画像登録
                                            </button>
                                            <a
                                                href="javascript:void(0);"
                                                class="clear_link"
                                                v-on:click="reset_upload('gas_file_2')"
                                                >ファイルをクリア</a
                                            >
                                        </div>
                                        <div
                                            v-show="ProviderProps.errors[0]"
                                            class="alert_txt"
                                        >
                                            {{ ProviderProps.errors[0] }}
                                        </div>
                                    </ValidationProvider>
                                    <ValidationProvider
                                        name="ガス検針票（３枚目）"
                                        :rules="{ required:false }"
                                        v-slot="ProviderProps"
                                        v-show="gas_slips_2 && (gas_disabled !== 1 || gas_slips_3)"
                                    >
                                        <label
                                            class="upload_btn"
                                            for="file_upload2_3"
                                        >
                                            検針票を選択<br />／撮影する（３枚目）
                                            <input
                                                type="file"
                                                ref="image"
                                                name="gas_file_3"
                                                id="file2_3"
                                                @change="validate_uploads2_3"
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onchange="$('#fake_text_box2_3').val($(this).prop('files')[0].name)"
                                                :disabled="gas_disabled == 1"
                                            />
                                            <input
                                                type="text"
                                                id="file_upload2_3"
                                                value="ファイル選択"
                                                onClick="$('#file2_3').click();"
                                            />
                                        </label>
                                        <div
                                            v-show="isDisplay2_3"
                                            class="errmsg"
                                        >
                                            ファイル選択済み(「画像登録」を押してください）
                                        </div>
                                        <input
                                            type="text"
                                            v-show="isDisplay2_3"
                                            id="fake_text_box2_3"
                                            v-model="fake_text_box2_3"
                                            value=""
                                            class="file_text"
                                            readonly
                                            onClick="$('#file2_3').click();"
                                        />
                                        <div
                                            class="text-danger text-center"
                                            style="font-size:75%"
                                            v-show="gas_slips_3"
                                        >
                                            アップロード済
                                        </div>
                                        <div v-show="isDisplay2_3">
                                            <button
                                                type="button"
                                                class="btn_style text-white"
                                                style="font-size:20px"
                                                :disabled="gas_usage == '' || gas_disabled == 1 || spinner2==true"
                                                @click="monthlysend(2,gas_usage,'gas_file_3',1,3)"
                                            >
                                                画像登録
                                            </button>
                                            <a
                                                href="javascript:void(0);"
                                                class="clear_link"
                                                v-on:click="reset_upload('gas_file_3')"
                                                >ファイルをクリア</a
                                            >
                                        </div>
                                        <div
                                            v-show="ProviderProps.errors[0]"
                                            class="alert_txt"
                                        >
                                            {{ ProviderProps.errors[0] }}
                                        </div>
                                    </ValidationProvider>
                                </td>
                            </tr>
                            <tr v-show="!dispflag.gas && gas_disabled !== 1">
                                <td class="text-center type_name">
                                    ガス<span style="font-size: 70%">*1*2</span>
                                </td>
                                <td colspan="5" style="width:100%">
                                    オール電化住宅のためガス不使用
                                </td>
                            </tr>
                            <input type="hidden" name="token" v-model="token" />
                            <input
                                type="hidden"
                                name="user_id"
                                v-model="user_id"
                            />
                        </form>
                    </ValidationObserver>

                    <br />
                    <hr style="margin-top:8px;" />

                    <ValidationObserver v-slot="ObserverProps">
                        <form name="monthly3" method="post">
                            <tr v-show="dispflag.water">
                                <td class="text-center type_name">
                                    水道<span style="font-size: 70%">*3</span>
                                </td>
                                <td class="text-start" style="width:90px">
                                    <ValidationProvider
                                        name="水道使用量"
                                        :rules="{min_value:0}"
                                        v-slot="ProviderProps"
                                    >
                                        <input
                                            type="number"
                                            name="water_usage"
                                            v-model="water_usage"
                                            style="width:50px;font-size:18px"
                                            min="0"
                                        />㎥
                                        <div
                                            v-show="ProviderProps.errors[0]"
                                            class="alert_txt"
                                        >
                                            {{ ProviderProps.errors[0] }}
                                        </div>
                                    </ValidationProvider>
                                </td>
                                <td class="text-center" style="width:140px">
                                    <div v-show="dispFlagCleaWater">
                                        <button
                                            type="button"
                                            class="btn_style_outline_danger text-danger"
                                            @click="clearRecord(3)"
                                            :disabled="water_disabled == 1"
                                        >
                                            クリア</button
                                        ><span
                                            class="ms-1"
                                            style="font-size: 70%"
                                            >*3</span
                                        >
                                    </div>
                                </td>
                                <td class="text-center" style="width:135px">
                                    {{water_co2}}kg
                                </td>
                                <td class="text-center" style="width:115px">
                                    <button
                                        type="button"
                                        class="btn_style text-white"
                                        style="font-size:20px"
                                        :disabled="water_usage == '' || water_disabled == 1"
                                        @click="monthlysend(3,water_usage)"
                                    >
                                        登録
                                    </button>
                                    <div
                                        v-show="water_disabled == 1"
                                        class="text-danger"
                                        style="font-size:80%"
                                    >
                                        承認済
                                    </div>
                                </td>
                                <td class="text-end" style="width:180px">
                                    <div
                                        class="text-danger text-center"
                                        style="font-size:75%; margin:-5px 0 7px;"
                                        v-show="water_usage == '' && water_disabled !== 1"
                                    >
                                        使用量を入力してから「検針票画像を選択/撮影」<br
                                            class="sp"
                                        />ボタンを押してください。
                                    </div>
                                    <div
                                        class="text-danger text-center"
                                        style="font-size:75%"
                                        v-show="!water_slips_3 && water_disabled !== 1"
                                    >
                                        ３枚まで登録可。<br
                                            class="sp"
                                        />１枚ずつ登録してください。
                                    </div>
                                    <!--Spinner-->
                                    <div
                                        v-show="spinner3"
                                        class="spinner_sending"
                                    >
                                        <v-ons-progress-bar
                                            indeterminate
                                        ></v-ons-progress-bar>
                                        <v-ons-progress-circular
                                            indeterminate
                                        ></v-ons-progress-circular>
                                    </div>
                                    <ValidationProvider
                                        name="水道検針票（１枚目）"
                                        :rules="{ required:false }"
                                        v-slot="ProviderProps"
                                    >
                                        <label
                                            class="upload_btn"
                                            for="file_upload3_1"
                                        >
                                            検針票を選択<br />／撮影する（１枚目）
                                            <input
                                                type="file"
                                                ref="image"
                                                name="water_file_1"
                                                id="file3_1"
                                                @change="validate_uploads3_1"
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onchange="$('#fake_text_box3_1').val($(this).prop('files')[0].name)"
                                                :disabled="water_disabled == 1"
                                            />
                                            <input
                                                type="text"
                                                id="file_upload3_1"
                                                value="ファイル選択"
                                                onClick="$('#file3_1').click();"
                                            />
                                        </label>
                                        <div
                                            v-show="isDisplay3_1"
                                            class="errmsg"
                                        >
                                            ファイル選択済み(「画像登録」を押してください）
                                        </div>
                                        <input
                                            type="text"
                                            v-show="isDisplay3_1"
                                            id="fake_text_box3_1"
                                            v-model="fake_text_box3_1"
                                            value=""
                                            class="file_text"
                                            readonly
                                            onClick="$('#file3_1').click();"
                                        />
                                        <div
                                            class="text-danger text-center"
                                            style="font-size:75%"
                                            v-show="water_slips_1"
                                        >
                                            アップロード済
                                        </div>
                                        <div v-show="isDisplay3_1">
                                            <button
                                                type="button"
                                                class="btn_style text-white"
                                                style="font-size:20px"
                                                :disabled="water_usage == '' || water_disabled == 1 || spinner3==true"
                                                @click="monthlysend(3,water_usage,'water_file_1',1,1)"
                                            >
                                                画像登録
                                            </button>
                                            <a
                                                href="javascript:void(0);"
                                                class="clear_link"
                                                v-on:click="reset_upload('water_file_1')"
                                                >ファイルをクリア</a
                                            >
                                        </div>
                                        <div
                                            v-show="ProviderProps.errors[0]"
                                            class="alert_txt"
                                        >
                                            @{{ ProviderProps.errors[0] }}
                                        </div>
                                    </ValidationProvider>
                                    <ValidationProvider
                                        name="水道検針票（２枚目）"
                                        :rules="{ required:false }"
                                        v-slot="ProviderProps"
                                        v-show="water_slips_1 && (water_disabled !== 1 || water_slips_2)"
                                    >
                                        <label
                                            class="upload_btn"
                                            for="file_upload3_2"
                                        >
                                            検針票を選択<br />／撮影する（２枚目）
                                            <input
                                                type="file"
                                                ref="image"
                                                name="water_file_2"
                                                id="file3_2"
                                                @change="validate_uploads3_2"
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onchange="$('#fake_text_box3_2').val($(this).prop('files')[0].name)"
                                                :disabled="water_disabled == 1"
                                            />
                                            <input
                                                type="text"
                                                id="file_upload3_2"
                                                value="ファイル選択"
                                                onClick="$('#file3_2').click();"
                                            />
                                        </label>
                                        <div
                                            v-show="isDisplay3_2"
                                            class="errmsg"
                                        >
                                            ファイル選択済み(「画像登録」を押してください）
                                        </div>
                                        <input
                                            type="text"
                                            v-show="isDisplay3_2"
                                            id="fake_text_box3_2"
                                            v-model="fake_text_box3_2"
                                            value=""
                                            class="file_text"
                                            readonly
                                            onClick="$('#file3_2').click();"
                                        />
                                        <div
                                            class="text-danger text-center"
                                            style="font-size:75%"
                                            v-show="water_slips_2"
                                        >
                                            アップロード済
                                        </div>
                                        <div v-show="isDisplay3_2">
                                            <button
                                                type="button"
                                                class="btn_style text-white"
                                                style="font-size:20px"
                                                :disabled="water_usage == '' || water_disabled == 1 || spinner3==true"
                                                @click="monthlysend(3,water_usage,'water_file_2',1,2)"
                                            >
                                                画像登録
                                            </button>
                                            <a
                                                href="javascript:void(0);"
                                                class="clear_link"
                                                v-on:click="reset_upload('water_file_2')"
                                                >ファイルをクリア</a
                                            >
                                        </div>
                                        <div
                                            v-show="ProviderProps.errors[0]"
                                            class="alert_txt"
                                        >
                                            @{{ ProviderProps.errors[0] }}
                                        </div>
                                    </ValidationProvider>
                                    <ValidationProvider
                                        name="水道検針票（３枚目）"
                                        :rules="{ required:false }"
                                        v-slot="ProviderProps"
                                        v-show="water_slips_2 && (water_disabled !== 1 || water_slips_3)"
                                    >
                                        <label
                                            class="upload_btn"
                                            for="file_upload3_3"
                                        >
                                            検針票を選択<br />／撮影する（３枚目）
                                            <input
                                                type="file"
                                                ref="image"
                                                name="water_file_3"
                                                id="file3_3"
                                                @change="validate_uploads3_3"
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onchange="$('#fake_text_box3_3').val($(this).prop('files')[0].name)"
                                                :disabled="water_disabled == 1"
                                            />
                                            <input
                                                type="text"
                                                id="file_upload3_3"
                                                value="ファイル選択"
                                                onClick="$('#file3_3').click();"
                                            />
                                        </label>
                                        <div
                                            v-show="isDisplay3_3"
                                            class="errmsg"
                                        >
                                            ファイル選択済み(「画像登録」を押してください）
                                        </div>
                                        <input
                                            type="text"
                                            v-show="isDisplay3_3"
                                            id="fake_text_box3_3"
                                            v-model="fake_text_box3_3"
                                            value=""
                                            class="file_text"
                                            readonly
                                            onClick="$('#file3_3').click();"
                                        />
                                        <div
                                            class="text-danger text-center"
                                            style="font-size:75%"
                                            v-show="water_slips_3"
                                        >
                                            アップロード済
                                        </div>
                                        <div v-show="isDisplay3_3">
                                            <button
                                                type="button"
                                                class="btn_style text-white"
                                                style="font-size:20px"
                                                :disabled="water_usage == '' || water_disabled == 1 || spinner3==true"
                                                @click="monthlysend(3,water_usage,'water_file_3',1,3)"
                                            >
                                                画像登録
                                            </button>
                                            <a
                                                href="javascript:void(0);"
                                                class="clear_link"
                                                v-on:click="reset_upload('water_file_3')"
                                                >ファイルをクリア</a
                                            >
                                        </div>
                                        <div
                                            v-show="ProviderProps.errors[0]"
                                            class="alert_txt"
                                        >
                                            @{{ ProviderProps.errors[0] }}
                                        </div>
                                    </ValidationProvider>
                                </td>
                            </tr>
                            <input type="hidden" name="token" v-model="token" />
                            <input
                                type="hidden"
                                name="user_id"
                                v-model="user_id"
                            />
                            <tr v-show="!dispflag.water">
                                <td class="text-center type_name">
                                    水道<span style="font-size: 70%">*2</span>
                                </td>
                                <td colspan="5" style="width:100%">
                                    前月または翌月に使用量を入力済
                                </td>
                            </tr>

                            <br />
                            <hr style="margin-top:8px;" />
                            <tr>
                                <td
                                    colspan="2"
                                    class="text-center fw-bold"
                                    style="width:30%"
                                >
                                    合計
                                </td>
                                <td
                                    class="text-center fw-bold"
                                    style="width:20%"
                                >
                                    {{sum_energy}}MJ
                                </td>
                                <td
                                    class="text-center fw-bold"
                                    style="width:20%"
                                >
                                    {{sum_co2}}kg
                                </td>
                                <td colspan="2" style="width:30%"></td>
                            </tr>
                        </form>
                    </ValidationObserver>
                </table>
            </div>

            <div class="col-12 col-lg-8 mb-4">
                <div class="activity_atten_text" v-show="gas_type==0">
                    *1：現在、都市ガスが選択されています。LPガス、オール電化住宅に切り替えた場合は、「プロフィール変更」ページで変更をお願いします。
                </div>

                <div class="activity_atten_text" v-show="gas_type==1">
                    *1：現在、LPガスが選択されています。都市ガス、オール電化住宅に切り替えた場合は、「プロフィール変更」ページで変更をお願いします。
                </div>

                <div class="activity_atten_text" v-show="gas_type==2">
                    *1：現在、オール電化住宅が選択されています。都市ガス、LPガスに切り替えた場合は、「プロフィール変更」ページで変更をお願いします。
                </div>

                <div class="activity_atten_text">
                    *2：水道の使用量は1ヶ月おきの入力となります。検針票に記載されている2ヶ月分の使用量を入力してください（例：使用期間が、4月20日から6月19日の場合、5月の入力画面を開いて入力）。
                </div>
                <div class="activity_atten_text">
                    *3：もし、水道使用量を間違えた月に入力してしまった場合は「クリア」ボタンを押してください。クリアボタンを押すと、入力したデータが削除されますので、改めて正しい月の欄に入力してください。なお、入力したデータが承認された後は、データを削除することができませんので、間違いに気づいた場合には、「お問い合わせフォーム」からご連絡をお願いします。<br />
                </div>
                <div class="activity_atten_text">
                    *4：検針票を撮影するか、スクリーンショットを撮り、アップロードしてください。JPEG、JPG、PNG、PDFファイルを最大3ファイルまでアップロードすることができます。削減量に応じたポイントを獲得しない方は、アップロードする必要はありません。
                </div>
            </div>

            <v-ons-row style="margin:10px auto; text-align:center">
                <v-ons-col
                    v-for="howtoLink in howtoLinks"
                    :key="howtoLink.link"
                >
                    <v-ons-button
                        class="btn_style btn_style_local"
                        @click="push(howtoLink.link, howtoLink.title)"
                        >{{howtoLink.title}}</v-ons-button
                    >
                </v-ons-col>
            </v-ons-row>

            <div align="center">
                <v-ons-button class="btn_style" @click="pageStack.pop()"
                    >取り組み一覧へ戻る</v-ons-button
                >
            </div>
        </section>
        <v-ons-toast
            modifier="toastGreen"
            :visible.sync="toastVisible"
            animation="ascend"
        >
            {{toastMessage}}<br />
            <div>{{toastMessage2}}</div>
            <div class="text-yellow" v-show="toastMessage3">
                {{toastMessage3}}
            </div>
            <button @click="toastVisible = false">ok</button>
        </v-ons-toast>
    </v-ons-page>
</template>

<script>
    import { ValidationObserver, ValidationProvider, extend, localize } from 'vee-validate';
    import { required, email, length, regex, numeric, max, min, max_value, min_value, required_if, confirmed } from 'vee-validate/dist/rules';

    import jQuery from "jquery";

    import howToEle from './howToEle.vue';
    import howToGas from './howToGas.vue';
    import howToWater from './howToWater.vue';

    export default {
      props: ['pageStack'],

        data() {
        return {
          housing_type:'', //対象者プロフィール{{$residence_type}}
          housing_type_text:'',
          household_size:'', //対象者プロフィール{{$household_number}}
          household_size_text:'',
          monthSelect:'', //入力する年月の初期値{{$initYYMM}}
          selectMonths:[],//{!!$listString!!}

          //std_energy:[{"id":1,"month":1,"energy_consum":6495,"water_consum":23.1}],//標準世帯の設定値（エネルギー消費{!!$stdFamilyData!!}量）
          std_energy:0,
          //std_energy2:6495,
          //std_water:[{"id":1,"month":1,"energy_consum":6495,"water_consum":23.1}],//標準世帯の設定値（水道資料料）{!!$stdFamilyData!!}
          std_water:0,

          getData:[],
          act1: '',
          act2: '',
          act3: '',

          gas_type:'',

          ele_usage:'',//{{$amountEle}}
          ele_file_1:'',
          ele_disabled:'',//{{$appflagEle}}
          ele_slips_1:'',//{{$slipsEle}}

          ele_file_2:'',
          ele_slips_2:'',//{{$slipsEle}}

          ele_file_3:'',
          ele_slips_3:'',//{{$slipsEle}}

          gas_usage:'',//{{$amountGas}}
          gas_file_1:'',
          gas_disabled:'',//{{$appflagGas}}
          gas_slips_1:'',//{{$slipsGas}}

          gas_file_2:'',
          gas_slips_2:'',//{{$slipsGas}}

          gas_file_3:'',
          gas_slips_3:'',//{{$slipsGas}}

          water_usage:'',//{{$amountWat}}
          water_file_1:'',
          water_disabled:'',//{{$appflagWat}}
          water_slips_1:'',//{{$slipsWat}}

          water_file_2:'',
          water_slips_2:'',//{{$slipsWat}}

          water_file_3:'',
          water_slips_3:'',//{{$slipsWat}}

          dispflag:'',

          isDisplay1_1:false,
          isDisplay1_2:false,
          isDisplay1_3:false,
          isDisplay2_1:false,
          isDisplay2_2:false,
          isDisplay2_3:false,
          isDisplay3_1:false,
          isDisplay3_2:false,
          isDisplay3_3:false,

          fake_text_box1_1:'',
          fake_text_box1_2:'',
          fake_text_box1_3:'',
          fake_text_box2_1:'',
          fake_text_box2_2:'',
          fake_text_box2_3:'',
          fake_text_box3_1:'',
          fake_text_box3_2:'',
          fake_text_box3_3:'',


          uploadFile1_1: null,
          uploadFile1_2: null,
          uploadFile1_3: null,
          uploadFile2_1: null,
          uploadFile2_2: null,
          uploadFile2_3: null,
          uploadFile3_1: null,
          uploadFile3_2: null,
          uploadFile3_3: null,

          spinner1:false,
          spinner2:false,
          spinner3:false,

          user_id:'',//{{$user_id}}
          token:'',//{{$token}}
          active_year:"",//{{$active_year}}
          active_month:"",//{{$active_month}}

          toastVisible:false,
          toastMessage:'',
          toastMessage2:'',
          toastMessage3:'',
          conf_mes:'',

          params:'{}',             //Axios用
          result_mes:'',           //Axios用
          message:'',
          switch100:'',


          //対象者のエネルギー消費量、CO2排出量の設定値
          actselect:[],
    	  acts:[
                    { id:1, title:'電気',name:'act1', cal:'3.6', coefficient:'0.421'},//通常電気
                    { id:2, title:'ガス',name:'act2', cal:'40.0', coefficient:'2.05'},//都市ガス
                    { id:3, title:'水道',name:'act3', cal:'0', coefficient:'0.606'}
                    ],
          howtoLinks:[
            { link:howToEle, title:'電気入力方法'},
            { link:howToGas, title:'ガス入力方法'},
            { link:howToWater, title:'水道入力方法'},
          ],

          reductionRatePoint:5,
          pointPerRegist:10,
          content:'',

          param:'{}',             //Axios用
          result:'準備中',           //Axios用
          config:[],          //Axios用


          dispFlagCleaWater:'',

          eg_max:false,
          w_max:false,
          max_message:false,



        };
      },
      components: {
        ValidationProvider,
        ValidationObserver,
      },
        computed: {
          inputLimit: function() {
            let selectDate = new Date(this.monthSelect.substr(0,4) + '/' + this.monthSelect.substr(4,2) + '/01')
            let result = selectDate.setMonth(selectDate.getMonth() + 3)
            result = new Date(result)
            return result.getMonth()+1
          },
          inputMonth: function() {
            let selectDate = new Date(this.monthSelect.substr(0,4) + '/' + this.monthSelect.substr(4,2) + '/01')
            let result = selectDate.setMonth(selectDate.getMonth() + 0)
            result = new Date(result)
            return result.getMonth() + 1
          },
          ele_energy: function() {
            return Number(((this.ele_usage * this.acts[0].cal)).toFixed(1)).toLocaleString()
          },
          gas_energy: function() {
            return Number(((this.gas_usage * this.acts[1].cal)).toFixed(1)).toLocaleString()
          },
          sum_energy: function() {
            return Number(((this.ele_usage * this.acts[0].cal) + (this.gas_usage * this.acts[1].cal)).toFixed(1)).toLocaleString()
          },
          sum_energy_num: function() {
            return (this.ele_usage * this.acts[0].cal) + (this.gas_usage * this.acts[1].cal)
          },

          ele_co2: function() {
            return Number(((this.ele_usage * this.acts[0].coefficient)).toFixed(1)).toLocaleString()
          },
          gas_co2: function() {
            return Number(((this.gas_usage * this.acts[1].coefficient)).toFixed(1)).toLocaleString()
          },
          water_co2: function() {
            return Number(((this.water_usage * this.acts[2].coefficient)).toFixed(1)).toLocaleString()
          },
          sum_co2: function() {
            return Number(((this.ele_usage * this.acts[0].coefficient) + (this.gas_usage * this.acts[1].coefficient) + (this.water_usage * this.acts[2].coefficient)).toFixed(1)).toLocaleString()
          },
          std_energy_format: function() {
            return Number(this.std_energy).toLocaleString()
          },
          std_water_format: function(){
            return Number(this.std_water).toLocaleString()
          },
          //削減率の計算（エネルギー）
          reduction_energy: function() {
            return Number(Math.floor(Math.abs(100 - (((this.sum_energy_num*10) / (this.std_energy*10))*100)))).toLocaleString()
          },
          //削減率の計算（水道）
          reduction_water: function() {
            return Number(Math.floor(Math.abs(100 - (((this.water_usage*10) / (this.std_water*10))*100)))).toLocaleString()
          },
          //削減率ポイントの計算（エネルギー）
          reduction_energy_point: function() {
            const energy_num = Math.floor(100 - (((this.sum_energy_num*10) / (this.std_energy*10))*100))
            let result
            this.eg_max = false
            if(energy_num < 0) {
              result = 0
            }else if(this.ele_usage === '' || (this.gas_usage === '' && this.gas_type !== 2)){
              result = -1
            }else{
              let resultP =energy_num * this.reductionRatePoint
              if(resultP > (this.reductionRatePoint*50)){
                resultP=this.reductionRatePoint*50
                this.eg_max = true
              }
              result = resultP
            }
            return result
          },
          reduction_energy_word: function() {
            let result = ''
            if((100 - (((this.sum_energy_num*10) / (this.std_energy*10))*100)).toFixed(2) > 0) {
              result = '削減'
            }else{
              result = '増加'
            }
            return result
          },
          //削減率ポイントの計算（水道）
          reduction_water_point: function() {
            const water_num = Math.floor(100 - (((this.water_usage*10) / (this.std_water*10))*100))
            let result
            this.w_max = false
            if(water_num < 0) {
              result = 0
            }else if(this.water_usage === 0){
               let resultP =water_num * this.reductionRatePoint
              if(resultP > (this.reductionRatePoint*50)){
                resultP=this.reductionRatePoint*50
                this.w_max = true
                if(this.water_usage === ''){
                    this.w_max = false
                }
              }
              result = resultP
            }else if(this.water_usage === ''){
              result = 0
              this.w_max = false
            }else{
              let resultP =water_num * this.reductionRatePoint
              if(resultP > (this.reductionRatePoint*50)){
                resultP=this.reductionRatePoint*50
                this.w_max = true
              }
              result = resultP
            }
            return result
          },
          reduction_water_word: function() {
            let result = ''
            if((100 - (((this.water_usage*10) / (this.std_water*10))*100)).toFixed(2) > 0) {
              result = '削減'
            }else{
              result = '増加'
            }
            return result
          },

          //今月のポイント
          monthly_sum_point: function() {
            let sum1_point
            if(this.reduction_energy_point == -1){
              sum1_point =this.reduction_water_point
            }else{
              sum1_point =this.reduction_energy_point + this.reduction_water_point
            }

            let result =+ sum1_point

            if(this.ele_usage >= 0 && this.ele_usage !== ''){
              result =result+ this.pointPerRegist
            }
            if(this.ele_usage >= 0 && this.ele_usage !== '' && this.gas_type==2){
              result =result+ this.pointPerRegist
            }
            if(this.gas_usage >= 0 && this.gas_usage !== '' && this.gas_type!=2){
              result =result+ this.pointPerRegist
            }
            if(this.water_usage >= 0 && this.water_usage !== ''){
              result =result+ this.pointPerRegist
            }

            return result
          },

        },
    	methods: {
            switch100set:function(){
                //再エネ100の処理
                if(this.switch100===true){
                    this.acts[0].coefficient='0'
                }else{
                    this.acts[0].coefficient='0.421'
                }
            },
            gas_type_change: function(){
                //LPガスの処理
                if(this.gas_type === 1){
                    this.acts[1].cal='109.3886463'
                    this.acts[1].coefficient='6.53779476'
                }
            },

            changeSelect: function(){
                const dateValue = this.monthSelect
                this.getInitData(dateValue)

                // ポイントの最大50％制限のための臨時メッセージ（2025年5月～2025年7月限定） added 2025-08-01
                if(dateValue=="202505" || dateValue=="202506" || dateValue=="202507"){
                    this.max_message = true;
                }else{
                    this.max_message = false;
                }
            },
            monthlysend_nogas(id,data,filename,btn_pict,pict_num) {
                try {
                this.monthlysend(id,data,filename,btn_pict,pict_num,0);
                } catch (error) {
                alert('エラーが発生しました...');
                }
                setTimeout(this.monthlysend_gas0send,1);
            },
            monthlysend_gas0send:function(){
                this.monthlysend(2,0,'','',0,1)
            },

            getInitData: function(yyyymm){

              this.result = '取得中'
              //alert('data3:')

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
                'yyyymm':yyyymm,
            }
            //console.log(JSON.stringify(this.param))
            //console.log('%j', this.param)
            axios.post(this.$baseUrl + '/api/activities/energyconsumption', this.param,this.config)
            .then(function(response){
                if(response.status == 200){
                    //alert('OK:' + response.status)
                    this.result = '取得完了'
                    // alert('OK0:' + response.data)
                    // alert('OK1:' + JSON.stringify(response.data))
                    // alert('OK2:' + JSON.stringify(response.data.getData))
                    // alert('OK3:' + JSON.stringify(response.data.situation))

                    this.getData = response.data
                    //console.log('getData:' + JSON.stringify(this.getData))
                    //console.log('getData:' + '%o', this.getData);
                    //alert(this.getData.listString)
                    //alert(this.getData.stdFamilyData[0].energy_consum)

                    this.housing_type = this.getData.residence_type
                    this.household_size = this.getData.household_number
                    this.monthSelect = this.getData.initYYMM
                    this.selectMonths = JSON.parse(this.getData.listString)
                    this.dispflag = this.getData.dispflag
                    this.switch100 = this.getData.switch100


                    // this.selectMonths = [
                    //     {id:1, date:'202302',label:'2023年02月',active:'true'},
                    //     {id:2, date:'202301',label:'2023年01月',active:''},
                    //     {id:3, date:'202212',label:'2022年12月',active:''},
                    //     {id:4, date:'202211',label:'2022年11月',active:''},
                    //     ]
                    //console.log(this.selectMonths)
                    this.std_energy = this.getData.stdFamilyData[0].energy_consum
                    this.std_water = (this.getData.stdFamilyData[0].water_consum)*2

                    this.gas_type = this.getData.gas_type

                    this.ele_usage = this.getData.amountEle
                    this.ele_disabled = this.getData.appflagEle
                    this.ele_slips_1 = this.getData.slipsEle1
                    this.ele_slips_2 = this.getData.slipsEle2
                    this.ele_slips_3 = this.getData.slipsEle3

                    this.gas_usage = this.getData.amountGas
                    this.gas_disabled = this.getData.appflagGas
                    this.gas_slips_1 = this.getData.slipsGas1
                    this.gas_slips_2 = this.getData.slipsGas2
                    this.gas_slips_3 = this.getData.slipsGas3

                    this.water_usage = this.getData.amountWat
                    this.water_disabled = this.getData.appflagWat
                    this.water_slips_1 = this.getData.slipsWat1
                    this.water_slips_2 = this.getData.slipsWat2
                    this.water_slips_3 = this.getData.slipsWat3

                    this.active_year = this.getData.active_year
                    this.active_month = this.getData.active_month

                    this.inputMonth=this.getData.active_month //{{date("n")}}

                    if(this.housing_type == 0) {
                    this.housing_type_text = '集合住宅'
                    }else{
                    this.housing_type_text = '戸建住宅'
                    }

                    if(this.household_size == 4){
                    this.household_size_text = '4人以上'
                    }else{
                    this.household_size_text = this.household_size+'人'
                    }

                    this.switch100set();
                    this.gas_type_change();

                    this.reductionRatePoint= this.getData.reductionRatePoint
                    this.pointPerRegist= this.getData.pointPerRegist
                    this.content= this.getData.content

                    this.dispFlagCleaWater = this.getData.dispflag.clearWater




                }else{
                    alert('OK:' + response.status)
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

            push: function(page, key) {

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
            },
    //			submit: function(){
    //        $('form[name=daily]')[0].submit(); //サーバーに送信
    //			},
          backToTop: function(){
            location.href = '/home/'
          },
          backToActivities: function(){
            location.href = '/home/activities/all'
          },

          monthlysend: function(id,data,filename,btn_pict,pict_num,nogas_flag=0) {
            if(id==1){
              this.spinner1=true
            }else if(id==2){
              this.spinner2=true
            }else if(id==3){
              this.spinner3=true
            }
            console.log({id});
            console.log({data});

            if(id==1){
              this.conf_mes = '電気'
            }else if(id==2){
              this.conf_mes = 'ガス'
            }else if(id==3){
              this.conf_mes = '水道'
            }
            let res
            if(btn_pict == 1 && nogas_flag !== 1){
              res = window.confirm(this.conf_mes + "の使用量と検針票を登録します。よろしいですか。");
            }else if(nogas_flag !== 1){
              res = window.confirm(this.conf_mes + "の使用量を登録します。よろしいですか。");
            }
            if( res && nogas_flag !== 1) {
              this.spinner_disp=true;
            }
            else if(nogas_flag !== 1) {
              this.spinner_disp=false;
              return
            }



            let params = new FormData();

            //Axiosを使ったAJAX
            //リクエスト時のオプションの定義
            let config= {
              headers:{
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type':'application/json;charset=utf-8;'
              },
            }
    		//if ((id=='1'&&this.uploadFile1)||(id=='2'&&this.uploadFile2)||(id=='3'&&this.uploadFile3)){
        if ((id=='1'&&(filename))||(id=='2'&&(filename))||(id=='3'&&(filename))){
            config= {
              headers:{
                'X-Requested-With': 'XMLHttpRequest',
                "content-type": "multipart/form-data",
              },
            }
            }
    		//if (!(id=='1'&&this.uploadFile1)&&!(id=='2'&&this.uploadFile2)&&!(id=='3'&&this.uploadFile3)){
        if (!(id=='1'&&(filename))&&!(id=='2'&&(filename))&&!(id=='3'&&(filename))){
            params = {
                'id':id,
                'data':data,
                'email': localStorage.getItem('email'),
                'app_token': localStorage.getItem('app_token'),
            };

    //        if(id == '1'&&this.uploadFile1){
    //          params.upfile=("file", this.uploadFile1);
    //        }else if(id == '2'&&this.uploadFile2){
    //          params.upfile=("file", this.uploadFile2);
    //        }else if(id == '3'&&this.uploadFile3){
    //          params.upfile=("file", this.uploadFile3);
    //        }

            //params.user_id=this.user_id;
            params.active_year=this.active_year;
            params.active_month=this.active_month;
    		    console.log('params:'+ JSON.stringify(params));
            //this.result = '送信中'
            } else {
    	        let bag = {'id':id, 'data':data};
    	        bag.email=localStorage.getItem('email');
    	        bag.app_token=localStorage.getItem('app_token');
    	        bag.active_year=this.active_year;
    	        bag.active_month=this.active_month;
    	        params = new FormData();
    	        let baggage = JSON.stringify(bag);
    	        params.append('baggage',baggage);
    	        if(id == '1'/*&&this.uploadFile1*/){console.log('fileInput');
    	          const fileInput1_1 = document.getElementById('file1_1');
    	          if (fileInput1_1){console.log('fileInput1_1');
    		          if (fileInput1_1.files){console.log('fileInput1_1.files');
    			          let filer1_1=fileInput1_1.files;
    					      let l1_1=filer1_1.length;console.log('fileInput1.length='+l1_1);
    					      if (l1_1>0){
    				          params.append("upfile_1", filer1_1[0]);
    					      }
    		          }
    			      }
                const fileInput1_2 = document.getElementById('file1_2');
                if (fileInput1_2){console.log('fileInput1_2');
    		          if (fileInput1_2.files){console.log('fileInput1_2.files');
    			          let filer1_2=fileInput1_2.files;
                    let l1_2=filer1_2.length;console.log('fileInput1_2.length='+l1_2);
                    if (l1_2>0){
                          params.append("upfile_2", filer1_2[0]);
                    }
    		          }
    			       }
                const fileInput1_3 = document.getElementById('file1_3');
                if (fileInput1_3){console.log('fileInput1_3');
    		          if (fileInput1_3.files){console.log('fileInput1_3.files');
    			          let filer1_3=fileInput1_3.files;
                    let l1_3=filer1_3.length;console.log('fileInput1_3.length='+l1_3);
                    if (l1_3>0){
                          params.append("upfile_3", filer1_3[0]);
                    }
    		          }
    			       }
    	        }else if(id == '2'/*&&this.uploadFile2*/){
    	          const fileInput2_1 = document.getElementById('file2_1');
    	          if (fileInput2_1){
    		          if (fileInput2_1.files){
    			          let filer2_1=fileInput2_1.files;
                    let l2_1=filer2_1.length;
                    if (l2_1>0){
                          params.append("upfile_1", filer2_1[0]);
                    }
    		          }
    			       }
                const fileInput2_2 = document.getElementById('file2_2');
    	          if (fileInput2_2){
    		          if (fileInput2_2.files){
    			          let filer2_2=fileInput2_2.files;
                    let l2_2=filer2_2.length;
                    if (l2_2>0){
                          params.append("upfile_2", filer2_2[0]);
                    }
    		          }
    			       }
                const fileInput2_3 = document.getElementById('file2_3');
    	          if (fileInput2_3){
    		          if (fileInput2_3.files){
    			          let filer2_3=fileInput2_3.files;
                    let l2_3=filer2_3.length;
                    if (l2_3>0){
                          params.append("upfile_3", filer2_3[0]);
                    }
    		          }
    			       }
    	        }else if(id == '3'/*&&this.uploadFile3*/){
    	          const fileInput3_1 = document.getElementById('file3_1');
    	          if (fileInput3_1){
    		          if (fileInput3_1.files){
    			          let filer3_1=fileInput3_1.files;
                    let l3_1=filer3_1.length;
                    if (l3_1>0){
                          params.append("upfile_1", filer3_1[0]);
                    }
    		          }
    			      }
                const fileInput3_2 = document.getElementById('file3_2');
    	          if (fileInput3_2){
    		          if (fileInput3_2.files){
    			          let filer3_2=fileInput3_2.files;
                    let l3_2=filer3_2.length;
                    if (l3_2>0){
                          params.append("upfile_2", filer3_2[0]);
                    }
    		          }
    			      }
                const fileInput3_3 = document.getElementById('file3_3');
    	          if (fileInput3_3){
    		          if (fileInput3_3.files){
    			          let filer3_3=fileInput3_3.files;
                    let l3_3=filer3_3.length;
                    if (l3_3>0){
                          params.append("upfile_3", filer3_3[0]);
                    }
    		          }
    			      }
    	        }
            }
            //Ajaxリクエスト
            axios.post(this.$baseUrl + '/api/activities/energyconsumption/setCheck',params,config)
            .then(function(res){
            //  this.result_mes = '成功'
            //  this.result_mes = res.data
            //  console.log('res1:' + res)
            //  alert('res.data:' + res.data)
            if(id==1){
              this.conf_mes = '電気'
            }else if(id==2){
              this.conf_mes = 'ガス'
            }else if(id==3){
              this.conf_mes = '水道'
            }
              if(res.data.status == true){
                this.spinner1=false
                this.spinner2=false
                this.spinner3=false
                if(id == 3 && this.uploadFile3 != null){
                    this.toastMessage = '申請を受け付けました。'
                    this.toastMessage2 = '入力内容と検針票を中央区環境土木部環境課ゼロカーボン推進係で確認したあと、最長5日程度（土日祝日を除く）でポイントが加算されます（入力に間違いがあった場合は、通知でお知らせします）。'
                    this.dispFlagCleaWater = true;
                    if(pict_num==1||pict_num==2){
                        this.toastMessage3= '2枚目、3枚目をアップロードする場合は追加で登録をお願いします。'
                    }else{
                        this.toastMessage3= ''
                    }
                }else if(this.uploadFile1_1 != null || this.uploadFile1_2 != null || this.uploadFile1_3 != null || this.uploadFile2_1 != null || this.uploadFile2_2 != null || this.uploadFile2_3 != null || this.uploadFile3_1 != null || this.uploadFile3_2 != null || this.uploadFile3_3 != null){
                    if(this.uploadFile1_1){
                      this.ele_slips_1 = true;
                    }else if(this.uploadFile1_2){
                      this.ele_slips_2 = true;
                    }else if(this.uploadFile1_3){
                      this.ele_slips_3 = true;
                    }else if(this.uploadFile2_1){
                      this.gas_slips_1 = true;
                    }else if(this.uploadFile2_2){
                      this.gas_slips_2 = true;
                    }else if(this.uploadFile2_3){
                      this.gas_slips_3 = true;
                    }else if(this.uploadFile3_1){
                      this.water_slips_1 = true;
                    }else if(this.uploadFile3_2){
                      this.water_slips_2 = true;
                    }else if(this.uploadFile3_3){
                      this.water_slips_3 = true;
                    }
                    this.toastMessage = '申請を受け付けました。'
                    this.toastMessage2 = '入力内容と検針票を中央区環境土木部環境課ゼロカーボン推進係で確認したあと、最長5日程度（土日祝日を除く）で承認されます（入力に間違いがあった場合は、通知でお知らせします）。また、電気とガスの両方の入力内容が承認された時点でエネルギー消費量の削減率に応じたポイントが加算されます。'
                    if(pict_num==1||pict_num==2){
                        this.toastMessage3= '2枚目、3枚目をアップロードする場合は追加で登録をお願いします。'
                    }else{
                        this.toastMessage3= ''
                    }
                    if(id==3){
                        this.dispFlagCleaWater = true;
                    }
                }else{
                    this.toastMessage = '登録が完了しました。'
                    this.toastMessage2 = this.conf_mes + 'の使用量のデータの登録が完了しました。'
                    this.toastMessage3 = ''
                    if(id==3){
                        this.dispFlagCleaWater = true;
                    }

                }
                this.toastVisible = true
                this.result_mes = '登録完了'
                setTimeout(this.closeToast,10000);
              }else{
                this.spinner1=false
                this.spinner2=false
                this.spinner3=false
                this.toastMessage = '送信エラー'
                this.toastMessage2 = ''
                this.toastMessage3 = ''
                this.toastVisible = true
                //this.result_mes = '送信エラー'
                setTimeout(this.closeToast,2000);
              }

              //vueにバインドされている値を書き換えると表示に反映される
              if(id == 1){
                if(pict_num==1){
                    this.ele_file1_1 = '';
                    this.fake_text_box1_1 = '';
                    this.isDisplay1_1 = false;
                    this.uploadFile1_1 = null;
                }else if(pict_num==2){
                    this.ele_file1_2 = '';
                    this.fake_text_box1_2 = '';
                    this.isDisplay1_2 = false;
                    this.uploadFile1_2 = null;
                }else if(pict_num==3){
                    this.ele_file1_3 = '';
                    this.fake_text_box1_3 = '';
                    this.isDisplay1_3 = false;
                    this.uploadFile1_3 = null;
                }

              }else if(id == 2){
                  if(pict_num==1){
                    this.gas_file2_1 = '';
                    this.fake_text_box2_1 = '';
                    this.isDisplay2_1 = false;
                    this.uploadFile2_1 = null;
                  }else if(pict_num==2){
                    this.gas_file2_2 = '';
                    this.fake_text_box2_2 = '';
                    this.isDisplay2_2 = false;
                    this.uploadFile2_2 = null;
                  }else if(pict_num==3){
                    this.gas_file2_3 = '';
                    this.fake_text_box2_3 = '';
                    this.isDisplay2_3 = false;
                    this.uploadFile2_3 = null;
                  }

              }else if(id == 3){
                  if(pict_num==1){
                    this.water_file3_1 = '';
                    this.fake_text_box3_1 = '';
                    this.isDisplay3_1 = false;
                    this.uploadFile3_1 = null;
                  }else if(pict_num==2){
                    this.water_file3_2 = '';
                    this.fake_text_box3_2 = '';
                    this.isDisplay3_2 = false;
                    this.uploadFile3_2 = null;
                  }else if(pict_num==3){
                    this.water_file3_3 = '';
                    this.fake_text_box3_3 = '';
                    this.isDisplay3_3 = false;
                    this.uploadFile3_3 = null;
                  }

              }

            }.bind(this))

    //        .catch(function(res){
    //          vueにバインドされている値を書き換えると表示に反映される
    //          this.result = 'エラー2'
    //          this.result = res.message
    //          console.log(this.result)
    //          console.log('res2:' + res)
    //        })

            .catch(function(error){
              this.spinner1=false
              this.spinner2=false
              this.spinner3=false
              //エラーの場合は、エラー画面へ遷移
              this.toastMessage = '通信エラーが発生しました'
              this.toastMessage2 = ''
              this.toastMessage3 = ''
              alert(error)
              console.log('error2:' + error)
              this.toastVisible = true
              this.result_mes = '通信エラーが発生しました'
              setTimeout(this.closeToast,2000);
              //this.result_mes = error.message
              //console.log(this.result_mes)

            }.bind(this))
          },
          validate_uploads1_1: function (event) {
            let file1_1 = event.target.files[0],
                name = file1_1.name,
                size = file1_1.size,
                type = file1_1.type,
                errors = ''


            //上限サイズ
            if (size > 10*1024*1024) {
                errors += 'ファイルのサイズを10MB以下にしてください\n'
            }

            //拡張子は .mpeg、.mpg、.mp4、.mov、.qt、.avi、.mp3、.m4a、.wav、.weba のみ許可
            if (type != 'image/jpeg' && type != 'image/png' && type != 'application/pdf') {
                errors += '.jpeg、.jpg、.png、.pdfのいずれかのファイルのみ許可されています\n'
            }

            if (errors) {
                //errorsが存在する場合は内容をalert
                alert(errors)
                //valueを空にしてリセットする
                event.currentTarget.value = ''
                this.ele_file_1 = ''
                this.isDisplay1_1 = false
            }else{
                this.isDisplay1_1 = true
                this.fake_text_box1_1 = name
            }


            // 選択された File の情報を保存しておく
            event.preventDefault();
            let files = event.target.files;
            this.uploadFile1_1 = files[0];

        },
        validate_uploads1_2: function (event) {
            let file1_2 = event.target.files[0],
                name = file1_2.name,
                size = file1_2.size,
                type = file1_2.type,
                errors = ''


            //上限サイズ
            if (size > 10*1024*1024) {
                errors += 'ファイルのサイズを10MB以下にしてください\n'
            }

            //拡張子は .mpeg、.mpg、.mp4、.mov、.qt、.avi、.mp3、.m4a、.wav、.weba のみ許可
            if (type != 'image/jpeg' && type != 'image/png' && type != 'application/pdf') {
                errors += '.jpeg、.jpg、.png、.pdfのいずれかのファイルのみ許可されています\n'
            }

            if (errors) {
                //errorsが存在する場合は内容をalert
                alert(errors)
                //valueを空にしてリセットする
                event.currentTarget.value = ''
                this.ele_file_2 = ''
                this.isDisplay1_2 = false
            }else{
                this.isDisplay1_2 = true
                this.fake_text_box1_2 = name
            }


            // 選択された File の情報を保存しておく
            event.preventDefault();
            let files = event.target.files;
            this.uploadFile1_2 = files[0];

        },
        validate_uploads1_3: function (event) {
            let file1_3 = event.target.files[0],
                name = file1_3.name,
                size = file1_3.size,
                type = file1_3.type,
                errors = ''


            //上限サイズ
            if (size > 10*1024*1024) {
                errors += 'ファイルのサイズを10MB以下にしてください\n'
            }

            //拡張子は .mpeg、.mpg、.mp4、.mov、.qt、.avi、.mp3、.m4a、.wav、.weba のみ許可
            if (type != 'image/jpeg' && type != 'image/png' && type != 'application/pdf') {
                errors += '.jpeg、.jpg、.png、.pdfのいずれかのファイルのみ許可されています\n'
            }

            if (errors) {
                //errorsが存在する場合は内容をalert
                alert(errors)
                //valueを空にしてリセットする
                event.currentTarget.value = ''
                this.ele_file_3 = ''
                this.isDisplay1_3 = false
            }else{
                this.isDisplay1_3 = true
                this.fake_text_box1_3 = name
            }


            // 選択された File の情報を保存しておく
            event.preventDefault();
            let files = event.target.files;
            this.uploadFile1_3 = files[0];

        },
        validate_uploads2_1: function (event) {
            let file2_1 = event.target.files[0],
                name = file2_1.name,
                size = file2_1.size,
                type = file2_1.type,
                errors = ''


            //上限サイズ
            if (size > 10485760) {
                errors += 'ファイルのサイズを10MB以下にしてください\n'
            }

            //拡張子は .jpeg、.jpg、.png のみ許可
            if (type != 'image/jpeg' && type != 'image/png' && type != 'application/pdf') {
                errors += '.jpeg、.jpg、.png、.pdfのいずれかのファイルのみ許可されています\n'
            }

            if (errors) {
                //errorsが存在する場合は内容をalert
                alert(errors)
                //valueを空にしてリセットする
                event.currentTarget.value = ''
                this.gas_file_1 = ''
                this.isDisplay2_1 = false
            }else{
                this.isDisplay2_1 = true
                this.fake_text_box2_1 = name
            }

            // 選択された File の情報を保存しておく
            event.preventDefault();
            let files = event.target.files;
            this.uploadFile2_1 = files[0];

        },
        validate_uploads2_2: function (event) {
            let file2_2 = event.target.files[0],
                name = file2_2.name,
                size = file2_2.size,
                type = file2_2.type,
                errors = ''


            //上限サイズ
            if (size > 10485760) {
                errors += 'ファイルのサイズを10MB以下にしてください\n'
            }

            //拡張子は .jpeg、.jpg、.png のみ許可
            if (type != 'image/jpeg' && type != 'image/png' && type != 'application/pdf') {
                errors += '.jpeg、.jpg、.png、.pdfのいずれかのファイルのみ許可されています\n'
            }

            if (errors) {
                //errorsが存在する場合は内容をalert
                alert(errors)
                //valueを空にしてリセットする
                event.currentTarget.value = ''
                this.gas_file_2 = ''
                this.isDisplay2_2 = false
            }else{
                this.isDisplay2_2 = true
                this.fake_text_box2_2 = name
            }

            // 選択された File の情報を保存しておく
            event.preventDefault();
            let files = event.target.files;
            this.uploadFile2_2 = files[0];

        },
        validate_uploads2_3: function (event) {
            let file2_3 = event.target.files[0],
                name = file2_3.name,
                size = file2_3.size,
                type = file2_3.type,
                errors = ''


            //上限サイズ
            if (size > 10485760) {
                errors += 'ファイルのサイズを10MB以下にしてください\n'
            }

            //拡張子は .jpeg、.jpg、.png のみ許可
            if (type != 'image/jpeg' && type != 'image/png' && type != 'application/pdf') {
                errors += '.jpeg、.jpg、.png、.pdfのいずれかのファイルのみ許可されています\n'
            }

            if (errors) {
                //errorsが存在する場合は内容をalert
                alert(errors)
                //valueを空にしてリセットする
                event.currentTarget.value = ''
                this.gas_file_3 = ''
                this.isDisplay2_3 = false
            }else{
                this.isDisplay2_3 = true
                this.fake_text_box2_3 = name
            }

            // 選択された File の情報を保存しておく
            event.preventDefault();
            let files = event.target.files;
            this.uploadFile2_3 = files[0];

        },
        validate_uploads3_1: function (event) {
            let file3_1 = event.target.files[0],
                name = file3_1.name,
                size = file3_1.size,
                type = file3_1.type,
                errors = ''


            //上限サイズ
            if (size > 10485760) {
                errors += 'ファイルのサイズを10MB以下にしてください\n'
            }

            //拡張子は .jpeg、.jpg、.png のみ許可
            if (type != 'image/jpeg' && type != 'image/png' && type != 'application/pdf') {
                errors += '.jpeg、.jpg、.png、.pdfのいずれかのファイルのみ許可されています\n'
            }

            if (errors) {
                //errorsが存在する場合は内容をalert
                alert(errors)
                //valueを空にしてリセットする
                event.currentTarget.value = ''
                this.water_file_1 = ''
                this.isDisplay3_1 = false
            }else{
                this.isDisplay3_1 = true
                this.fake_text_box3_1 = name
            }

            // 選択された File の情報を保存しておく
            event.preventDefault();
            let files = event.target.files;
            this.uploadFile3_1 = files[0];

        },
        validate_uploads3_2: function (event) {
            let file3_2 = event.target.files[0],
                name = file3_2.name,
                size = file3_2.size,
                type = file3_2.type,
                errors = ''


            //上限サイズ
            if (size > 10485760) {
                errors += 'ファイルのサイズを10MB以下にしてください\n'
            }

            //拡張子は .jpeg、.jpg、.png のみ許可
            if (type != 'image/jpeg' && type != 'image/png' && type != 'application/pdf') {
                errors += '.jpeg、.jpg、.png、.pdfのいずれかのファイルのみ許可されています\n'
            }

            if (errors) {
                //errorsが存在する場合は内容をalert
                alert(errors)
                //valueを空にしてリセットする
                event.currentTarget.value = ''
                this.water_file_2 = ''
                this.isDisplay3_2 = false
            }else{
                this.isDisplay3_2 = true
                this.fake_text_box3_2 = name
            }

            // 選択された File の情報を保存しておく
            event.preventDefault();
            let files = event.target.files;
            this.uploadFile3_2 = files[0];

        },
        validate_uploads3_3: function (event) {
            let file3_3 = event.target.files[0],
                name = file3_3.name,
                size = file3_3.size,
                type = file3_3.type,
                errors = ''


            //上限サイズ
            if (size > 10485760) {
                errors += 'ファイルのサイズを10MB以下にしてください\n'
            }

            //拡張子は .jpeg、.jpg、.png のみ許可
            if (type != 'image/jpeg' && type != 'image/png' && type != 'application/pdf') {
                errors += '.jpeg、.jpg、.png、.pdfのいずれかのファイルのみ許可されています\n'
            }

            if (errors) {
                //errorsが存在する場合は内容をalert
                alert(errors)
                //valueを空にしてリセットする
                event.currentTarget.value = ''
                this.water_file_3 = ''
                this.isDisplay3_3 = false
            }else{
                this.isDisplay3_3 = true
                this.fake_text_box3_3 = name
            }

            // 選択された File の情報を保存しておく
            event.preventDefault();
            let files = event.target.files;
            this.uploadFile3_3 = files[0];

        },
        reset_upload: function (q){
            if(q == 'ele_file_1'){
                this.ele_file_1 = '';
                this.fake_text_box1_1 = '';
                this.isDisplay1_1 = false;
            }else if(q == 'ele_file_2'){
                this.ele_file_2 = '';
                this.fake_text_box1_2 = '';
                this.isDisplay1_2 = false;
            }else if(q == 'ele_file_3'){
                this.ele_file_3 = '';
                this.fake_text_box1_3 = '';
                this.isDisplay1_3 = false;
            }else if(q == 'gas_file_1'){
                this.gas_file_1 = '';
                this.fake_text_box2_1 = '';
                this.isDisplay2_1 = false;
            }else if(q == 'gas_file_2'){
                this.gas_file_2 = '';
                this.fake_text_box2_2 = '';
                this.isDisplay2_2 = false;
            }else if(q == 'gas_file_3'){
                this.gas_file_3 = '';
                this.fake_text_box2_3 = '';
                this.isDisplay2_3 = false;
            }else if(q == 'water_file_1'){
                this.water_file_1 = '';
                this.fake_text_box3_1 = '';
                this.isDisplay3_1 = false;
            }else if(q == 'water_file_2'){
                this.water_file_2 = '';
                this.fake_text_box3_2 = '';
                this.isDisplay3_2 = false;
            }else if(q == 'water_file_3'){
                this.water_file_3 = '';
                this.fake_text_box3_3 = '';
                this.isDisplay3_3 = false;
            }

        },

        clearRecord: function(energy_type_id) {// added on 2024-06-12
          let params = new FormData();

          if(typeof(energy_type_id)=='undefined'||!energy_type_id||energy_type_id!=3){
    			   console.log('invalid parameter for clearRecord');// 引数チェックでエラーが出たので戻る
        		return;
        	}


          if(!confirm('水道の入力データをクリアしても良いですか？')){
            return;
          }

            //Axiosを使ったAJAX
            //リクエスト時のオプションの定義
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
                'active_month':this.active_month,
                'active_year':this.active_year,
                'energy_type_id':3
            }


            this.result = '送信中'
            //Ajaxリクエスト
            axios.post(this.$baseUrl + '/api/activities/energyconsumption/clearRecordAPP', this.param,this.config)
            .then(function(res){
              if(res.data.status == true){
                this.toastMessage = 'クリア完了'
                this.toastMessage2 = ''
                this.toastMessage3 = ''
                this.toastVisible = true
                setTimeout(this.closeToast,10000);
                this.dispFlagCleaWater = false;
                this.water_usage = '';

                //this.water_disabled = 1;
                this.water_slips_3=false;

                this.water_slips_1=false;
                this.isDisplay3_1=false;

                this.water_slips_2=false;
                this.isDisplay3_2=false;

                this.water_slips_2=false;
                this.isDisplay3_2=false;

              }else{
                this.toastMessage = '送信エラー'
                this.toastMessage2 = ''
                this.toastMessage3 = ''
                this.toastVisible = true
                setTimeout(this.closeToast,5000);
              }

              //this.result = res.data
              //console.log('res1:' + JSON.stringify(res))
              console.log('res1:' +'%o', res)

            }.bind(this))
            .catch(function(error){
                alert(error);
                this.toastMessage = '送信エラー'
                this.toastVisible = true
                setTimeout(this.closeToast,5000);
            }.bind(this))
          },

            


    	},
          mounted() {
            window.$ = window.jQuery = jQuery;

            extend('required', {
                validate: value => value === '',
                message: '「{_field_}」は必須入力です。'
            });
            extend('required', required);


            extend('min_value', {
                validate:
                    function (value) {
                        return isCheck(value)
                        function isCheck(inputData) {
                            return value <= inputData;
                        }
                    }
                ,
                message: '「{_field_}」は「{_value_}」以上でお願いします。'
            });

            extend('length',length);
            extend('regex',regex);
            //extend('regex_hira',regex);
            extend('regex_mem_num',regex);
            //extend('regex_zip1_num',regex);
            //extend('regex_zip2_num',regex);
            //extend('regex_chuo',regex);
            extend('numeric',numeric);
            extend('max',max);
            extend('min',min);
            extend('max_value',max_value);
            extend('min_value',min_value);
            extend('required_if',required_if);
            extend('required_if_year',required_if);
            extend('required_if_month',required_if);

            this.getInitData();


            //this.std_energy = this.std_energy[0]['energy_consum']
            //this.std_water = this.std_water[0]['water_consum']

        }

    }
</script>

<style scoped>
        table.perform {
            width:100%;
            margin: 10px auto;
            padding: 0 10px;
        }

        .std_box {
            background-color:#ddece5;
            margin:10px auto;
            width:95%;
        }

        table.perform td {
            /* border-bottom:1px solid #0B8886; */
            padding: 10px;
        }
        table.perform th {
            border-bottom:1px solid #0B8886;
            padding: 10px;
        }

        .text-yellow {
            color:#f8f3be;
        }

        td.type_name {
            width:80px;
        }


    /*
    table横スクロール
    -------------------------------------------*/
    .table-scroll{
      overflow: auto; /*スクロールさせる*/
      white-space: nowrap; /*文字の折り返しを禁止*/
    }

    /* 以下、スクロールバーを追加 */
    .table-scroll::-webkit-scrollbar{
     height: 5px;
    }
    .table-scroll::-webkit-scrollbar-track{
     background: #333;
    }
    .table-scroll::-webkit-scrollbar-thumb {
     background: #999;
    }

    /* 以下、tableの指定 */
    .table-scroll table{
      border-collapse:collapse;
      border-spacing:0;

    }
    .table-scroll table th,
    .table-scroll table td{
      padding:10px 15px;

    }
    .table-scroll table th{

    }

    /*
     * ファイルアップロードボタン
     */
    label.upload_btn > input {
        display:none;
    }
    label.upload_btn {
    	display: block;
    	width: 95%;
    	margin: 0 auto 5px;
    	padding: 5px 0px;
    	font-size: 14px;
    	text-align:	center;
    	font-weight: bold;
    	color: #000;
    	background: #DDDDDD;
    	border: 2px solid #66b091;
    	border-radius: 6px;

    	transition-property:	all;
    	transition-duration:	0.2s;
    	transition-timing-function:	ease-in-out;
    }

    label.upload_btn:hover {
    	background:   #eef;
    	text-decoration: none;
    }

    .errmsg {
    	padding : 0px 0px 0px 20px;
    	font-weight: bold;
    	font-size: 12px;
    	line-height: 1.2;
    }

    .clear_link {
        display: inline-block;
        margin: 5px auto;
    	  padding: 5px 5px;
        border: 0.16em solid #3a74ef;
        border-radius: 6px;
        box-sizing: border-box;
        text-decoration: none;
        font-weight: bold;
        color: #3a74ef;
        text-align: center;
        transition: all 0.2s;
        font-size: 14px;
    }
    .clear_link:hover{
        color: black;
        background-color: rgb(255, 255, 255);
    }

    input.file_text {
      font-size: 12px;
      width: 150px;
    }

    .btn_style_local {
        margin: 6px 3px;
        font-size:85%;
        text-align:center;
        background-color:#fff;
        color:#66b091;
        border: solid 5px #66b091;
        font-weight:bold;
    }

    .atten_box{
        padding: 8px 19px;
        margin: 2em 0;
        background: #dbece5;
        border-top: solid 5px #66b091;
        border-bottom: solid 5px #66b091;
    }
    .atten_box_y{
        padding: 8px 19px;
        margin: 2em 0;
        background: #fff3cd;
        border-top: solid 5px #664d03;
        border-bottom: solid 5px #664d03;
    }
    .atten_box p,
    .atten_box_y p {
        margin: 0;
        padding: 0;
    }

    .atten_box ul,
    .atten_box_y ul {
        margin: 0;
        padding: 5px 15px;
    }

    /*
     * spinner
     */
    div.spinner_sending{
      text-align:center;
        margin: 4px auto;
    }
</style>
