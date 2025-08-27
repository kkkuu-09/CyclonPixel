<template>
	<view class="pass-content">
		<u-form :model="uForm" ref="uForm" label-width="200rpx">
			<u-card :border="false" :foot-border-top="false" sub-title="修改" style="margin: auto;margin-top: 50rpx; width: 98%;">
				<view class="" slot="body">
					<u-form-item label="当地货币"  ></u-form-item>
					<u-form-item label="修改当地货币" prop="local" :required="true"><u-input v-model="uForm.local" @click="show=true" :disabled="true" maxlength="20" type="select" /></u-form-item>
				
				</view>
				<view slot="foot">
					<view></view>
					<view><u-button type="primary" @click="submit">添加</u-button></view>
				</view>
			</u-card>
		</u-form>
		<u-select v-model="show" :list="list" @confirm="confirm"></u-select>
	</view>
</template>
<script>

export default {
	data: function() {
		return {
			uForm: {
				local:''
			},
			show:false,
			list:[
				
			],
			
			rules: {
				local: [
					{
						required: true,
						message: '请填写旧密码',
						trigger: ['blur', 'change']
					}
				]
			}
		};
	},
	onReady() {
		this.$refs.uForm.setRules(this.rules);
	},
	methods: {
		confirm(e){
			console.log(e);
		},
		submit() {
			this.$refs.uForm.validate(async valid => {
				if (valid) {
					console.log(123);
				
				}
			});
		}
	}
};
</script>
<style lang="less" scoped>
.pass-content {
	margin: 0 auto;
}
</style>
