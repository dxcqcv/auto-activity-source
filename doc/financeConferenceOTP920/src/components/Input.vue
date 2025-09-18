<template>
	<div :class="{'bgPlus':captchaShow,'inputCom':!captchaShow}">
		<div class="inputWrap">
			<div class="telWrap">
	      		<input class="telNum borderClear"
	      			type="tel"
	      			placeholder="请输入手机号码"
	      			maxlength="11"
	      			v-model="phoneNum">
	      	</div>
	      <div class="subWrap imgCheck clearFloat" v-show="captchaShow">
	      	<div class="captchaWrap clearFloat">
	        	<input class="leftEl inputImgInfo floatLeft borderClear"
	        		type="text"
	        		name=""
	        		maxlength="4"
	        		placeholder="请输入验证码"
	        		@input="verifyImgCode"
	        		v-model="captchaInput">
	      	</div>
	        <img :src="captchaUrl" class="rightEl imgInfo floatRight" @click="reFreshImgCode">
	      </div>
	      <div class="subWrap check clearFloat">
	      	<div class="captchaWrap clearFloat">
	        	<input class="leftEl checkNum borderClear floatLeft"
	        		type="tel"
	        		v-model="smsCode"
	        		maxlength="6"
	        		placeholder="请输入验证码">
	      	</div>
					<div v-show="!showTickerSeconds" class="rightElMask1">
						<p class="rightEl getTelNum borderClear floatRight" @click="getCheckNum" data-event="获取验证码">获取验证码</p>
					</div>
					<div v-show="showTickerSeconds" class="rightElMask2">
					  <p class="rightEl getTelNum borderClear floatRight">{{tickerSeconds}}s</p>
					</div>
	      </div>
				<div class="otpBtnMask">
					<div class="otpBtn" @click="fetchBag" data-event="助力">{{otpRegBtnTxt}}</div>
				</div>
	      <div class="agreePto">同意 <a href="https://d.1qianbao.com/youqian/youqian1qianbaouseragreement.html">《壹钱包用户服务协议》</a></div>
	    </div>
	</div>
</template>

<script type="text/javascript">
	export default {
		data() {
			return {
				isClickCheckBtn: false,
				isClick: false,
				appEvn:'appOut',
				appId: '',
				captchaInput: '',
				phoneNum: '',
				smsCode: '',
				captchaId: '',
				captchaUrl: '',
				captchaShow: false,
				captchaToken: '',
				tickerSeconds: 60,
				showTickerSeconds: false,
				verifyNo: '',
				verifyResult: '',
				clientId:'',
				allnum:{"key": "tme_id","value":''},
				device: {},
				timer:null,
				now: new Date().getTime(),
				otpUid:''
			}
		},
  		props: ['service', 'tools', 'fingerprint', 'otpPrizeTitle', 'activityId903','activityId914','activityId914tab', 'channelId', 'uid','mcId','businessId','timeNode','otpRegBtnTxt'],
		created() {
			this.appId = this.tools.single().riskClient();
		  this.getTime();
			setTimeout(() => {
				 this.getFPInfo();
			},3000);
		},
		methods: {
		    showToast(mes) {
		    	this.$emit("toastMes",mes);
		    },
		    getCheckNum() {
		    	if(this.isClickCheckBtn) {return;}
		    	this.smsCode = '';
		    	let phoneReg = /^1[3-9][0-9]\d{8}$/;
		    	let telNum = this.phoneNum;
		    	if(telNum == '' || telNum == undefined){
		    		this.showToast('请输入手机号');
		    	}else if(!phoneReg.test(telNum)) {
		    		this.showToast('手机号码格式错误，再试一次');
		    	}else if(this.captchaShow && !this.captchaToken) {
		    		this.showToast('需先通过图片验证码验证');
		    	}else if(!this.showTickerSeconds) {
		    		let reqData = {
			    		mp: telNum,
			    		clientId: this.clientId,
			    		appId: this.appId,
			    		businessId: this.businessId,
			    		channelId: this.channelId,
			    		captchaToken: this.captchaToken
			    	}
			    	//在调用接口前，禁止再次点击调用，直到此次接口完成
			    	this.isClickCheckBtn = true;

			    	this.service.single().getRemoteData('/mtp-web/h5/op_base_send_sms.json', JSON.stringify(reqData)).then(res =>{
			    	 	if(res.resultCode == '1000') {
			    	 		this.showTickerSeconds = true;
		    				this.startTicker();
			    	 	}else if(res.resultCode == '1184') {
			    	 		this.captchaShow = true;
			    	 		this.captchaId = res.captchaId;
			    	 		this.captchaUrl = res.captchaUrl;
			    	 	}else if(res.resultCode == '1185') {
			    	 		this.showToast('图片验证结果已失效，请点击刷新');
			    	 	}else{
			    	 		this.showToast(res.resultMsg);
			    	 	}
			    	 	this.isClickCheckBtn = false;// 点击可获取验证码
					},err => {
						console.log(err)
						this.showToast('网络异常，请稍后再试');
						this.isClickCheckBtn = false;// 点击可获取验证码
					});
		    	}
		    },
		    startTicker() {
		    	clearInterval(this.timer);
		    	this.timer = setInterval(() => {
		    		if(this.tickerSeconds){
			    		this.tickerSeconds --;
			    	}else{
			    		clearInterval(this.timer);
			    		this.showTickerSeconds = false;
			    		this.tickerSeconds = 60;
			    	}
		    	},1000);
		    },
		    verifyImgCode() {
		    	let reqData = {
		    		captchaInput: this.captchaInput,
		    		captchaId: this.captchaId
		    	}
		    	if(this.captchaInput.split('').length>=4) {
		    		this.service.single().getRemoteData('/mtp-web/h5/cma_verify_img_code.json', JSON.stringify(reqData)).then(res =>{
		    			if(res.resultCode == '1000') {
		    				this.captchaToken = res.captchaToken;
		    			}else{
		    				this.showToast(res.resultMsg);
		    			}
		    		},err => {
		    			console.log(err);
		    			this.showToast('网络异常，请稍后再试');
		    		})
		    	}
		    },
		    reFreshImgCode() {
		    	this.captchaToken='';
		    	let reqData = {
		    		clientId: this.clientId,
		    		appId: this.appId
		    	}

		    	this.service.single().getRemoteData('/mtp-web/h5/refresh_img_code.json', JSON.stringify(reqData)).then(res =>{
		    			if(res.resultCode == '1000') {
		    				this.captchaId = res.captchaId;
                        	this.captchaUrl = res.captchaUrl;
		    			}else{
		    				this.showToast(res.resultMsg);
		    			}
		    		},err => {
		    			this.showToast('网络异常，请稍后再试');
		    	})
		    },
		    getDraw() {
		    	if(this.isClick) {return;}
		    	this.isClick = true;
		    	let reqData = {
		    		activityId: this.activityId903,
		    		channelId: this.channelId,
		    		businessId: this.businessId,
		    		mp: this.phoneNum,
		    		smsCode: this.smsCode,
		    		jsResult: this.verifyResult,
		    		jsToken: this.verifyNo,
		    		clientId: this.clientId,
		    		appId: this.appId,
		    		referee: this.uid
		    	}
		    	this.service.single().getRemoteData('/mtp-web/h5/op_omp_mgm_draw.json', JSON.stringify(reqData), JSON.stringify(this.device)).then(res =>{
		    			this.captchaToken = '';
    					clearInterval(this.timer);
						this.showTickerSeconds = false;
	    				this.tickerSeconds = 60;
		    			switch(res.resultCode) {
		    				case '1000':
		    					//清除数据
		    					this.phoneNum = '';
		    					this.smsCode = '';
		    					this.captchaInput = '';
									this.otpUid = res.uId;
									if(res.oldUser && !res.silentUser) {
										this.$emit('showPop','old1','',this.otpUid);
									}else{
										this.$emit('showPop','new','',this.otpUid);
										this.$emit('getPrizeSuc','new');
									}
		    					break;
		    				case '1001':
								  this.showToast('稍等等，活动正在准备中！');
								  break;
		    				case '1505':
								  this.showToast('稍等等，活动正在准备中！');
								  break;
		    				case '1233':
		    				case '1521':
		    					this.showToast('稍等等，活动正在准备中！');
		    					break;
		    				case '1504':
									//清除数据
									this.phoneNum = '';
									this.smsCode = '';
									this.captchaInput = '';
								  this.otpUid = res.uId;
		    					this.$emit('showPop','old1','',this.otpUid);
		    					break;
		    				case '1506':
								  this.showToast('亲，您来晚了，活动已结束！');
								  break;
		    				case '1520':
		    					this.showToast('亲，您来晚了，活动已结束！');
		    					break;
		    				case '1509':
		    				 	this.showToast('活动太火爆了，请稍后再试！');
		    				 break;
		    				case '1510':
		    					this.showToast('您已经是壹钱包的老朋友了哦~');
		    					break;
		    				case '1522':
		    					this.showToast('暂无法领取该奖品！');
		    					break;
		    				case '1305':
		    				case '1027':
		    				case '1080':
		    				 	this.showToast(res.resultMsg);
		    				 	break;
		    				 default:
		    				 	this.showToast('稍等等，活动正在准备中！');
		    					break;
		    			}
		    			this.isClick = false;
		    			// console.log(res);
		    		},err => {
		    			console.log(err);
		    			this.showToast('网络异常，请稍后再试');
		    			this.isClick = false;
		    	})
		    },
				getTime(){
					let reqData = {
				    "keyList": ["sysdate"],
				    operationType: "get_sys_parameter.json",
				    clientId: "qqqq",
    				appId: this.appId
		    	}
		    	this.service.single().getRemoteData('/mtp-web/h5/get_sys_parameter.json', JSON.stringify(reqData)).then(res =>{
						this.now=res.valueList[0];
					},err => {
						this.showToast('网络异常，请稍后再试');
					})
				},
				getDrawEnvelope(){
		    	if(this.isClick) {return;}
		    	this.isClick = true;
					let reqData = {
		    		activityId: this.activityId914,
		    		registerChannel: this.channelId,
		    		businessId: this.businessId,
		    		mp: this.phoneNum,
		    		smsCode: this.smsCode,
		    		jsResult: this.verifyResult,
		    		jsToken: this.verifyNo,
		    		clientId: this.clientId,
		    		appId: this.appId,
						riskChannel: this.appId,
		    		referId:this.uid
		    	}
		    	this.service.single().getRemoteData('/mtp-web/activity/sms/validate@m', JSON.stringify(reqData), JSON.stringify(this.device)).then(resData =>{
		    			this.captchaToken = '';
    					clearInterval(this.timer);
						this.showTickerSeconds = false;
	    				this.tickerSeconds = 60;
		    			switch(resData.resultCode) {
		    				case '1000':
		    					//清除数据
		    					this.phoneNum = '';
		    					this.smsCode = '';
		    					this.captchaInput = '';
									this.otpUid = resData.uid;
									this.otpSerialNo = resData.serialNo;
									let data={
										activityId: this.activityId914,
										uid:this.uid,
										serialNo:this.otpSerialNo,
										clientId:this.clientId,
										appId:this.appId,
						    		jsResult: this.verifyResult,
						    		jsToken: this.verifyNo
									}
									this.service.single().getRemoteData('/mtp-web/activity/reward/join@m', JSON.stringify(data), JSON.stringify(this.device)).then(res =>{
										switch (res.resultCode) {
											case '1000':
											if(res.userType == '1') {
												this.$emit('showPop','old2',res.position,this.otpUid,this.otpSerialNo,this.clientId,this.device);
												this.$emit('getPrizeSuc','old2');
											}else if (res.userType == '0') {
												this.$emit('showPop','new','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
												this.$emit('getPrizeSuc','new');
												let dataTab={
													activityId: this.activityId914tab,
													uid:this.uid,
													serialNo:this.otpSerialNo,
													clientId:this.clientId,
													appId:this.appId
												}
												this.service.single().getRemoteData('/mtp-web/activity/draw@m', JSON.stringify(dataTab), JSON.stringify(this.device));
											} else {
												this.$emit('showPop','old2','riskuser',this.otpUid,this.otpSerialNo,this.clientId,this.device);
											}
												break;
											case '84101':
											  this.showToast('稍等等，活动正在准备中！');
												break;
											case '84102':
											  this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
												break;
											case '84103':
											  this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
												break;
											case '84104':
											  this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
												break;
											case '84105':
											  this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
												break;
											case '84106':
											  this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
												break;
											case '84107':
											  this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
												break;
											case '84005':
												this.showToast('亲～不能自拆红包喔～');
												break;
											case '1027':
											case '1044':
											case '1079':
											case '1080':
												this.showToast(res.resultMsg);
												break;
											default:
											  this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
												break;
										}
									},err => {
					    			console.log(err);
					    			this.showToast('网络异常，请稍后再试');
					    			this.isClick = false;
					    	})
		    					break;
									case '84101':
										this.showToast('稍等等，活动正在准备中！');
										break;
									case '84102':
										this.otpUid = resData.uid;
									  this.otpSerialNo = resData.serialNo;
										this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
										break;
									case '84103':
										this.otpUid = resData.uid;
									  this.otpSerialNo = resData.serialNo;
										this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
										break;
									case '84104':
										this.otpUid = resData.uid;
									  this.otpSerialNo = resData.serialNo;
										this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
										break;
									case '84105':
										this.otpUid = resData.uid;
										this.otpSerialNo = resData.serialNo;
										this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
										break;
									case '84106':
										this.otpUid = resData.uid;
										this.otpSerialNo = resData.serialNo;
										this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
										break;
									case '84107':
										this.otpUid = resData.uid;
										this.otpSerialNo = resData.serialNo;
										this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
										break;
									case '1027':
									case '1044':
									case '1079':
									case '1080':
										this.showToast(resData.resultMsg);
										break;
									default:
										this.otpUid = resData.uid;
										this.otpSerialNo = resData.serialNo;
										this.$emit('showPop','old1','',this.otpUid,this.otpSerialNo,this.clientId,this.device);
										break;
		    			}
		    			this.isClick = false;
		    			// console.log(resData);
		    		},err => {
		    			console.log(err);
		    			this.showToast('网络异常，请稍后再试');
		    			this.isClick = false;
		    	})


				},
		    loadScript(url,callback) {
				let script = document.createElement("script");
			    script.type = "text/javascript";
			    if (typeof(callback) != "undefined") {
			        if (script.readyState) {
			            script.onreadystatechange = function () {
			                if (script.readyState == "loaded" || script.readyState == "complete") {
			                    script.onreadystatechange = null;
			                    callback();
			                }
			            };
			        } else {
			            script.onload = function () {
			                callback();
			            };
			        }
			    }
			    script.src = url;
			    document.body.appendChild(script);
		    },
		    cheatPolicy() {
		    	let reqData = {
		    		operationType: "op_query_anti_cheat_policy",
    				appId: this.appId
		    	}
		    	this.service.single().getRemoteData('/mtp-web/h5/op_query_anti_cheat_policy.json', JSON.stringify(reqData)).then(res =>{
		    			this.verifyNo = res.verifyNo;
		    			let origin = window.location.host == 'localhost:8088' ? 'https://test2-d2.stg.1qianbao.com' : window.location.origin
        				let fileUrl = origin + res.fileName;
        				this.loadScript(fileUrl,() => {
        					this.verifyResult = antiCheat();
									if (this.now < this.timeNode) {
										this.getDraw();
									}else {
										this.getDrawEnvelope();
									}
        				})
		    		},err => {
		    			this.showToast('网络异常，请稍后再试');
		    	})
		    },
		    fetchBag() {
		    	let phoneReg = /^1[3-9][0-9]\d{8}$/;
		    	let telNum = this.phoneNum;
		    	if(telNum == '' || telNum == undefined){
		    		this.showToast('请输入手机号');
		    	}else if(!phoneReg.test(telNum)) {
		    		this.showToast('手机号码格式错误，再试一次');
		    	}else if(this.smsCode == '' || this.smsCode == undefined) {
		    		this.showToast('请输入验证码');
		    	}else{
		    		this.cheatPolicy();
		    		this.setDataEvent('7c2d0b61',this.mcId);
		    	}
		    },
		    setDataEvent(customizeEvent,mcId) {
		    	var params = new HashMap();
			    params.put("mcId", mcId);
			    // Agent.setEncryptStr(userTracker);
			    Agent.customizeEvent(customizeEvent, params, "");
		    },
		    randomString(t) {
		        t = t || 32;
		        var s = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678",
		            o = s.length,
		            a = "";
		        for (var i = 0; t > i; i++)
		            a += s.charAt(Math.floor(Math.random() * o));
		        return a
		    },
		    isTme_id(){
	            var local = window.localStorage,
	                        randomStr,
	                        ua = navigator.userAgent.toLowerCase(),
	                        randomStr = this.randomString();
	            if(/1qianbao/i.test(ua)){
	                if(local.getItem('bd_device_id') == undefined){
	                    var deviceInfo = window.YiQianBao.UniversalJSFunction('getDeviceInfo');
	                    var dInfoObject = JSON.parse(deviceInfo);
	                    local.setItem('bd_device_id',dInfoObject.token_no);
	                }
	                if(local.getItem('db_uid') == undefined){
	                    var encryptString = window.YiQianBao.UniversalJSFunction('getUserTracker');
	                    local.setItem('bd_uid',encryptString);
	                }

	            }else{
	                if(local.getItem('bd_device_id') == undefined){
	                    local.setItem('bd_device_id',randomStr);
	                }
	                if(local.getItem('tme_id') == undefined){
	                    this.allnum.value = randomStr;
	                    local.setItem('tme_id',randomStr);
	                }else{
	                    this.allnum.value = local.getItem('tme_id');
	                }
	            }
	        },
			getFPInfo() {
				this.isTme_id();
				if(this.appEvn == 'appOut') {
					if(!window.localStorage['tme_id']) window.localStorage['tme_id'] = this.fingerprint.single().randomString();
					let component;
					this.fingerprint.single().get((result, components) => {
						this.clientId = result;
		        component = components;
						component.splice(15, 2);
						component.splice(13, 7);
						component.splice(14, 1);
						component.splice(1, 1);
						component.splice(5, 1);
						component.splice(9, 1);
						component[component.length] = this.allnum;
						for (let i = 0; i < component.length; i++) {
							this.device[component[i].key] = component[i].value;
						}
					});
				}
			}
		}
	}
</script>
