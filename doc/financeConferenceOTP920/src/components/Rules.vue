<template>
	<div id="rule">
		<div class="rulesTitle">
			<p>{{rulesObj.title}}</p><img  class="ruleBtn"
				  src="../assets/i/ruleBtn.png"
				  :class="{rotateIcon:!showRule}"
				  @click="toggleRule" data-event="活动规则">
		</div>
		<div class="ruleContentWrap" v-show="showRule">
			<p class="ruleItems" v-if="rulesObj.rulesItems" v-for="item in rulesObj.rulesItems">{{item}}</p>
		</div>
	</div>
</template>

<script type="text/javascript">
	export default {
		data() {
			return {
				showRule: true
			}
		},
		props: ['rulesObj'],
		methods: {
			toggleRule() {
				this.showRule = !this.showRule;
			}
		}
	}
</script>
