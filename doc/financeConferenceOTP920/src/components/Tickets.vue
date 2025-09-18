<template>
	<div class="ticketPart">
		<img class="bannerTitle" src="../assets/i/920more.png" alt="">
		<div class="ticket-banner" v-for="item in bannerContentObj.bannerNum">
			<img :src="bannerContentObj['bannerImg'+item]" @click="linkTo(bannerContentObj['bannerLink'+item])" alt="" :data-event="'banner'+item">
		</div>
	</div>
</template>

<script type="text/javascript">
	export default {
		data() {
			return {
			}
		},
		props: ["bannerContentObj"],
		methods: {
			linkTo(url){
				this.$emit('evokeAPP',url,'banner');
			}
		}
	}
</script>
