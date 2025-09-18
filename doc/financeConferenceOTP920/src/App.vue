<template>
	<div id="app">
		<div class="banner"></div>
		<Head :headSlogan="headSlogan"></Head>
		<div class="otpPart">
			<template v-if="isOtpShow">
				<div class="otp-bg">
					<div class="otp-title"></div>
					<!-- <div class="inputTop"> -->
						<div class="prizeInfo topBg">
							<div class="boxWrap">
								<div class="cash prizeInfoBox">
									<p class="prizeNum">{{otpPrize.prize1Num}}</p>
									<p class="prizeName">{{otpPrize.prize1Name}}</p>
								</div><div class="jx prizeInfoBox">
									<p class="prizeNum">{{otpPrize.prize2Num}}</p>
									<p class="prizeName">{{otpPrize.prize2Name}}</p>
								</div>
							</div>
						</div>
					<!-- </div> -->
					<Input
						v-show="isOtpShow"
						:activityId903="activityId903"
						:activityId914="activityId914"
						:activityId914tab="activityId914tab"
						:channelId="channelId"
						:businessId = "businessId"
						:timeNode = "timeNode"
						:uid="uid"
						:mcId="mcId"
						:otpRegBtnTxt="otpRegBtnTxt"
						:otpPrizeTitle="otpPrizeTitle"
				      	:service="service"
				      	:tools="tools"
				      	@toastMes="toastMes"
				      	@showPop="showPop"
				      	@getPrizeSuc="getPrizeSuc"
				      	:fingerprint="fingerprint"></Input>
				</div>
			</template>
			<template v-else-if="isNewUser">
				<div class="otpSucWrap">
					<div class="get-new-title"></div>
					<div class="otpSuc topBg prizeInfo">
							<div class="boxWrap">
								<div class="cash prizeInfoBox">
									<p class="prizeNum">{{otpPrize.prize1Num}}</p>
									<p class="prizeName">{{otpPrize.prize1Name}}</p>
								</div><div class="jx prizeInfoBox">
									<p class="prizeNum">{{otpPrize.prize2Num}}</p>
									<p class="prizeName">{{otpPrize.prize2Name}}</p>
								</div>
							</div>
					</div>
					<div class="otpSucBtn">
						<div class="sucBtn" @click="evokeAPP('','new')" data-event="去壹钱包">{{otpPrize.sucTip && otpPrize.sucTip.btn}}</div>
					</div>
				</div>
			</template>
			<template v-else>
				<div class="otpSucWrap">
					<div class="get-old2-title"></div>
					<div class="otpSuc top-bg-old2 prizeInfo">
							<div class="boxWrap">
									<p class="prizeNum">{{otpSucPop[userType]&&otpSucPop[userType].contentPrize[prizeNo]}}</p>
									<p class="prizeName">{{otpSucPop[userType]&&otpSucPop[userType].contentPrize['contentPrizeName']}}</p>
								</div>
							</div>
					<div class="otpSucBtn">
						<div class="sucBtn" @click="evokeAPP('','old2')" data-event="去壹钱包">{{otpPrize.sucTip && otpPrize.sucTip.oldbtn}}</div>
					</div>
				</div>
			</template>
		</div>
		<div class="contentWrapper">
			<Tickets v-if="isShowTikets" :bannerContentObj="bannerContentObj"
			         @evokeAPP="evokeAPP"></Tickets>
		</div>
		<Rules :rulesObj="rulesObj"></Rules>
    <Toast v-show="isShowToast"
		       :toastConfig="toast"
					 :isToastShow="isShowToast"
					 @hideToast="hideToast"></Toast>
		<Popup v-show="isPopShow"
		 	   :otpSucPop="otpSucPop"
			   :type="userType"
				 :prizeNo="prizeNo"
			   @evokeAPP="evokeAPP"
			   @stopBodyScroll="stopBodyScroll"
			   @closePop="closePop"></Popup>
		<Shareguide v-show="isShowGuide"
				 :guideTitle="guideTitle"
		     :otpPrize="otpPrize"></Shareguide>
	</div>
</template>

<script>
import Tickets from './components/Tickets.vue'
import Head from './components/Head.vue'
import Popup from './components/Popup.vue'
import Input from './components/Input.vue'
import Rules from './components/Rules.vue'
import Toast from './components/toast.vue'
import Shareguide from './components/Shareguide.vue'
import ShareClass from './lib/share'
let shareInst = new ShareClass();


export default {
	name: 'app',
	data() {
		return {
			isPopShow:false,
			isShowGuide:false,
			isShowTikets:false,
			isOtpShow:true,
			isNewUser:true,
			otpPrizeTitle:null,
			bannerContentObj:{},
			rulesObj: {},
			otpSucPop: {},
			userType: 'new',
			headSlogan:{},
			otpPrize:{},
			guideTitle:'',
			prizeNo:'',
			toast: '',
			isShowToast:false,
			pathToImages: require.context('./assets/i', true),
			activityId903: 'JFCJ-201701',
			activityId914: 'ZDID-3855',
			activityId914tab: 'TYJ-520',
			channelId: 'H-100092',
			businessId:'H5JFLMLKQ',
			timeNode:'',
			mcId: this.tools.single().getUrlParam('mcId') || '',
			uid:null,
			otpRegBtnTxt:''
		}
	},
	components:{
		Head,
		Tickets,
		Popup,
		Toast,
		Input,
		Rules,
		Shareguide
	},
	props:['service', 'tools', 'fingerprint'],
	created() {
		// this.showPop('new');
		this.getCommonData();
		let oldUid = this.tools.single().getUrlParam('yqb_disambiguity_uid');
		let newUid = this.tools.single().getUrlParam('yqb_disambiquity_uid');
		this.uid = oldUid || newUid || '';
		if (this.uid == null || this.uid == '') {
			this.toastMes('分享人信息异常，请重新分享～');
		}
		this.setShareContent();
	},
	watch: {
	},
	methods: {
		getPrizeSuc (type) {
			this.isOtpShow = false;
			if (type=='new') {
				this.isNewUser=true;
			}else if(type=='old2') {
				this.isNewUser=false;
			}//当为其他type时不会触发，因此不需再判断
		},
		stopBodyScroll(isFixed) {
          	if(isFixed) {
	            $('body').addClass('disableScroll');
          	} else {
	            $('body').removeClass('disableScroll');
          	}
        },
		showPop (type,prizeNo,otpUid,otpSerialNo,clientId,deviceInfo) {
			this.stopBodyScroll(true);
			this.userType = type;
			this.prizeNo=prizeNo;
			this.isPopShow = true;
			this.uid = otpUid;
			// console.log('this.uid= '+this.uid);
			this.setShareContent();
			// let reqData = {
			// 	serialNo: otpSerialNo,
      // 	activityId: this.activityId914,
      //   clientId: clientId,
      //   appId: this.tools.single().riskClient()
    	// };
      // this.service.single().getRemoteData('/mtp-web/activity/reward/get@m', JSON.stringify(reqData), JSON.stringify(deviceInfo));
		},
		closePop (type) {
			this.stopBodyScroll(false);
			this.isPopShow = false;
		},
		showGuide(){
			this.isShowGuide = true;
		},
		toastMes(mes) {
	      this.toast = mes;
				this.isShowToast = true;
	    },
			hideToast(){
				this.isShowToast = false;
			},
	    evokeAPP (url,type) {
	    	// let url = window.location.origin + '/activity/h5/financeConference920/index.html';
	    	// window.location.href = 'https://d.1qianbao.com/activity/h5/evokeapp/index.html?callType=h5&tokenType=1&isNativeNav=true&url=' + encodeURIComponent(url);
				if (type == 'new' || type == 'old2' || type == 'getMore' || type == 'banner') {
					if (!url) {
						url = window.location.origin + '/activity/h5/financeConference920/index.html';
					}
					let evokeUrl = '';
	        if (url.indexOf('yqbnative') != -1) {  //native
	            let module = url.split('/')[3],
	                action = url.split('/')[4].split('?')[0],
	                tpl = url.split('=')[1];
	            evokeUrl = 'https://d.1qianbao.com/activity/h5/evokeapp/index.html?callType=native&module='+module+'&action='+action+'&_tpl='+tpl;

	        } else {
	            evokeUrl = 'https://d.1qianbao.com/activity/h5/evokeapp/index.html?callType=h5&tokenType=1&isNativeNav=true&url=' + encodeURIComponent(url)
	        }
					window.location.href = evokeUrl;
				}else {
					this.isPopShow = false;
					this.isShowGuide = true;
				}
			},
		getCommonData() {
			this.service.single().getLocalData('common.json')
			.then(res => {
				// this.fetchTicketsObj = res.fetchTickets;
				// this.financeTicketsObj = res.financeTickets;
				// this.pushTicketsObj = res.pushTickets;
				this.timeNode = new Date(res.timeNode).getTime();
				this.activityId903 = res.activityId903;
				this.activityId914 = res.activityId914;
				this.activityId914tab = res.activityId914tab;
				this.channelId = res.channelId;
				this.businessId = res.businessId;
				this.bannerContentObj = res.bannerContentObj;
				this.isShowTikets = res.bannerContentObj.isShowTikets;
				this.otpSucPop = res.otpSucPop;
				this.otpRegBtnTxt = res.otpRegBtnTxt;
				this.otpPrize = res.otpPrize;
				this.guideTitle = res.guideTitle;
				this.rulesObj = res.rules;
			},err => {
				console.log(err);
			});
		},
		setShareContent() {
			let url = window.location.origin
					+ '/activity/h5/financeConferenceOTP920/index.html?activityId=' + this.activityId903
					+ '&channelId=' + this.channelId
					+ '&yqb_disambiguity_uid=' + this.uid
					+ '&mcId=' + this.mcId;
			let shareContent = {
					url: url,
					desc: '平安壹钱包天天有加薪，活期加息9.2%，爆款理财等你来',
					title: '壹钱包等你来领钱',
					// image: window.location.href.replace(/\/\w+\.html/gi, this.pathToImages('./share.png')).replace('./', '/').split('?')[0]
					image: 'https://d.1qianbao.com/activity/h5/financeConferenceOTP920/static/bannerImgs/share.png'
			}
			shareInst.single().init(shareContent);
		}
	}
}
</script>
