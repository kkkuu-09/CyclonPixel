<template>
  <view class="pass-content">
    <u-form :model="uForm" ref="uForm" label-width="200rpx">
      <u-card
        :border="false"
        :foot-border-top="false"
        :sub-title="nowUser.hasPaymentPwd ? '修改' : '设置'"
        style="margin: auto; margin-top: 50rpx; width: 98%"
      >
        <view class="" slot="body">
          <u-form-item
            v-if="nowUser.hasPaymentPwd"
            label="旧密码"
            prop="oldPassword"
            ><u-input
              v-model="uForm.oldPassword"
              maxlength="20"
              placeholder="如未设置请忽略"
          /></u-form-item>
          <u-form-item label="新密码" prop="newpassword" :required="true"
            ><u-input
              v-model="uForm.newpassword"
              placeholder="请输入6位数字支付密码"
              maxlength="20"
          /></u-form-item>
          <u-form-item label="确认新密码" prop="repassword" :required="true"
            ><u-input
              v-model="uForm.repassword"
              placeholder="请输入6位数字支付密码"
              maxlength="20"
          /></u-form-item>
        </view>
        <view slot="foot">
          <view></view>
          <view><u-button type="primary" @click="submit">确认</u-button></view>
        </view>
      </u-card>
    </u-form>
  </view>
</template>
<script>
import { getEncrypt } from "../../utils/sign.js";
import { setPayPwd,login } from "../../api/user";
import { retrieveLaunchParams } from "@telegram-apps/sdk";
export default {
  onLoad() {
    // WebApp.showAlert('Hey there!');

    this.getUserInfo();
  },
  data: function () {
    return {
      nowUser: {},
      uForm: {
        oldPassword: "",
        newpassword: "",
        repassword: "",
      },
      rules: {
        oldPassword: [
          {
            required: true,
            message: "请填写旧密码",
            trigger: ["blur", "change"],
          },
        ],
        newpassword: [
          {
            required: true,
            message: "请填写新密码",
            trigger: ["blur", "change"],
          },
        ],
        repassword: [
          {
            required: true,
            message: "请填写旧密码",
            trigger: ["blur", "change"],
          },
          {
            // 自定义验证函数，见上说明
            validator: (rule, value, callback) => {
              if (value !== this.uForm.newpassword) {
                return false;
              } else {
                return true;
              }
            },
            message: "两次密码输入不一致",
            // 触发器可以同时用blur和change
            trigger: ["change", "blur"],
          },
        ],
      },
    };
  },
  onReady() {
    this.$refs.uForm.setRules(this.rules);
  },
  methods: {
    async getUserInfo() {
      this.nowUser = uni.getStorageSync("user");
    },
    async submit() {
      let data = {
        password: getEncrypt(this.uForm.newpassword),
      };
      if (this.nowUser.hasPaymentPwd) {
        data.oldPassword = getEncrypt(this.uForm.oldPassword);
      }
      const res = await setPayPwd(data);
     
      //设置成功后弹出提示
      uni.showToast({
        title: "设置密码成功",
        icon: "success",
      });

      //更新store中的user信息
      const { initDataRaw, initData } = retrieveLaunchParams();
      console.log(initDataRaw);
      console.log(initData);
      //调用注册接口注册然后调用登陆接口返回最新用户信息
      const userres = await login({
        openid: initData.user.id.toString(),
        //如果有有username则使用username没有则使用fistname+lastname
        username: initData.user.username
          ? initData.user.username
          : initData.user.firstName + initData.user.lastName,
        nickname: initData.user.firstName + initData.user.lastName,
      });

      uni.setStorageSync("user", userres.result.user);
      //返回首页
      uni.switchTab({
        url: "/pages/index/index",
      });
    },
  },
};
</script>
<style lang="less" scoped>
.pass-content {
  margin: 0 auto;
}
</style>