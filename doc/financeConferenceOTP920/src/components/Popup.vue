<template>
	<div id="popup">
		<div class="popMask">
			<div class="popWrap">
				<div class="close" @click="closePop"><img src="../assets/i/close.png"></div>
				<!-- <div :class="'face '+type"></div> -->
				<div class="title" :class="' '+type" v-if="type=='new'||type=='old2'">{{title}}</div>
				<div class="content" :class="' '+type" v-html="content"></div>
				<div class="contentprize" :class="' prize'+type" v-if="type=='new'||type=='old2'||type=='old1'">
					<div class="old1" v-if="type=='old1'">
					</div>
					<div class="old2" v-if="type=='old2'">
						<p class="contentprize-num">{{contentPrize[prizeNo]}}</p>
						<p class="contentprize-name">{{contentPrize.contentPrizeName}}</p>
					</div>
					<div class="new" v-if="type=='new'">
						<div class="cash prize-infobox">
							<p class="contentprize-num">{{contentPrize.contentPrizeNum1}}</p>
							<p class="contentprize-name">{{contentPrize.contentPrizeName1}}</p>
						</div>
						<div class="jiaxi prize-infobox">
							<p class="contentprize-num">{{contentPrize.contentPrizeNum2}}</p>
							<p class="contentprize-name">{{contentPrize.contentPrizeName2}}</p>
						</div>
					</div>
				</div>
				<div class="btn-mask">
				  <div class="btn" @click="evokeAPP(type)" data-event="弹窗-去壹钱包">{{btnTxt}}</div>
				</div>
			</div>

		</div>
	</div>
</template>

<script type="text/javascript">
	export default {
		data() {
			return {
				title:'',
				content:'',
				btnTxt:'',
				contentPrize:{}
			}
		},
		props: ['otpSucPop','type','prizeNo'],
		watch: {
			otpSucPop (val) {
				this.title = val[this.type].title;
				this.content = val[this.type].content;
				this.btnTxt = val[this.type].btnTxt;
				this.contentPrize=val[this.type] && val[this.type].contentPrize;
			},
			type (val) {
				this.title = this.otpSucPop[val].title;
				this.content = this.otpSucPop[val].content;
				this.btnTxt = this.otpSucPop[val].btnTxt;
				this.contentPrize = this.otpSucPop[val] && this.otpSucPop[val].contentPrize;
			}
		},
		methods:{
			closePop() {
				this.$emit('closePop');
			},
			evokeAPP (type) {
				this.$emit('evokeAPP','',type);
			}
		}
	}
</script>
