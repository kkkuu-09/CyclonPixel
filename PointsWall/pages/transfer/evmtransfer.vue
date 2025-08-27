<template>
	<view class="main">
		<view class="title">发送到</view>
		<view class="address-input">
			<u-input type="textarea" :border="true" v-model="valueaddress" placeholder="请输入receive地址"></u-input>
		</view>
		<view class="fright">
			<view class="fbtns">
				<view class="btn">
					<u-button shape="circle">清除</u-button>
				</view>
				<view class="btn">
					<u-button shape="circle">
						<u-icon name="scan"></u-icon>
					</u-button>
				</view>
			</view>
		</view>
		<view class="footer">
			<u-button type="primary" icon="map" text="图标按钮">下一步</u-button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				valueaddress: "",
			};
		},
	};
</script>

<style lang="scss">
	.main {
		padding: 20rpx 40rpx;
		// min-height: 100vh; /* 设置最小高度为视口高度 */
		position: relative; /* 使 footer 相对于 main 定位 */
	}

	.title {
		color: gray;
		font-size: 16px;
		font-weight: 800;
	}

	.address-input {
		padding: 30rpx 20rpx;
	}

	.fright {
		width: 100%;
		display: flex; /* 使用 flex 布局 */
		justify-content: flex-end; /* 水平右对齐 */
	}

	.fbtns {
		display: flex;
		width: 40%;
		justify-content: space-evenly;
	}

	.btn {
		width: 60px;
	}

	.footer {
		position: fixed; /* 固定定位 */
		bottom: 0; /* 底部对齐 */
		left: 0; /* 左边对齐 */
		width: 100%; /* 宽度为 100% */
		padding: 20rpx 40rpx; /* 添加内边距 */
		background-color: #fff; /* 背景颜色 */
		box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1); /* 阴影效果 */
		z-index: 1; /* 提升层级 */
	}
</style>