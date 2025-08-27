<template>
  <!-- 增加加载状态提示 -->
  <view v-if="isLoading" class="loading">Loading...</view>
  <!-- 增加无数据提示 -->
  <view v-else-if="data.length === 0" class="no-data"
    >There is no game list data available for the time being</view
  >
  <view class="listmask" v-else>
    <view class="tasktitle"> {{labeltext}} </view>
    <uni-list :border="false">
      <!-- to 属性携带参数跳转详情页面，当前只为参考 -->
      <uni-list-item
        class="litem"
        direction="column"
        v-for="item in data"
        :key="item.id"
        :clickable="true"
        :border="false"
      >
        <!-- 通过header插槽定义列表的标题 -->
        <template v-slot:header>
          <view class="taskname" @click="showDetail(item.id)">{{
            item.name
          }}</view>
        </template>
        <!-- 通过body插槽定义列表内容显示 -->
        <template v-slot:body>
          <view class="uni-list-box ll">
            <view class="uni-thumb limage" @click="showDetail(item.id)">
              <!-- 增加图片加载失败处理 -->
              <image
                :src="item.icon"
                mode="aspectFill"
                @error="handleImageError(item)"
              ></image>
            </view>
            <view class="dcontent">
              <view class="info-title">
                <view class="ltitle">
                  {{ item.gameName }}
                </view>
              </view>
              <!-- 同步footer插槽定义列表底部的显示效果 -->
              <view class="taskfooter">
                <view class="info-text">
                  {{ item.description }}
                </view>
                <view class="btn">
                  <view class="start-icon" @click="jumpToLink(item.link)">
                    <image
                      mode="widthFix"
                      src="@/static/icon/gamestart.png"
                    ></image>
                  </view>
                </view>
              </view>
              <view class="btns">
                <!-- 根据 item.type 显示不同文本和样式的按钮 -->
                <!-- 循环渲染 Airdrop, Earn, Casual 三个按钮 -->
                <view
                  v-for="type in [0, 1, 2]"
                  :key="type"
                  class="task-type-btn"
                  :class="{
                    'blue-btn': item.type !== type,
                    'gray-btn': item.type === type,
                  }"
                  @click="handleTaskTypeClick({ ...item, type })"
                >
                  {{ getTaskTypeText(type) }}
                </view>
              </view>
            </view>
          </view>
        </template>
      </uni-list-item>
    </uni-list>
    <!-- 通过 loadMore 组件实现上拉加载效果，如需自定义显示内容，可参考：https://ext.dcloud.net.cn/plugin?id=29 -->
    <uni-load-more
      v-if="loading || options.status === 'noMore'"
      :status="options.status"
    />
  </view>
</template>

<script>
import { getGameList } from "../../api/game";
import { postEvent, hapticFeedback } from "@telegram-apps/sdk";
export default {
  data() {
    return {
      labelId: 0,
	  labeltext:"",
      data: [], // 修正数据绑定名称
      isLoading: true, // 增加加载状态
      options: {
        status: "loadMore",
      },
      loading: false,
    };
  },
  onLoad(options) {
	debugger
    this.labelId = options.labelid;
	this.labeltext = options.labeltext;
  },
  mounted() {
    this.fetchGameList(); // 组件挂载时获取数据
  },
  methods: {
    // 根据 item.type 获取对应的文本
    getTaskTypeText(type) {
      switch (type) {
        case 0:
          return "Airdrop";
        case 1:
          return "Earn";
        case 2:
          return "Casual";
        default:
          return "";
      }
    },
    // 判断 item.type 是否符合 0, 1, 2 的条件
    isMatchType(type) {
      return [0, 1, 2].includes(type);
    },
    // 处理按钮点击事件，可根据实际情况实现
    handleTaskTypeClick(item) {
      console.log("点击了任务类型按钮:", item);
    },
    async jumpToLink(link) {
      postEvent("web_app_open_tg_link", {
        path_full: link,
      });
    },
    // 获取游戏列表数据
    async fetchGameList() {
      try {
        const response = await getGameList({
          pageNum: 1,
          pageSize: 10,
          labelId: this.labelId,
        });
        this.data = response.result; // 假设返回数据结构中有 data 属性
      } catch (error) {
        console.error("获取游戏列表失败:", error);
      } finally {
        this.isLoading = false;
      }
    },
    // 图片加载失败处理
    handleImageError(item) {
      item.logo = "../../static/default-image.png"; // 替换为默认图片路径
    },
    // 显示详情，需根据实际情况实现
    showDetail(id) {
      console.log("显示详情，id:", id);
    },
    // 接受任务，需根据实际情况实现
    acceptTask(item) {
      console.log("接受任务:", item);
    },
    // 处理链接，需根据实际情况实现
    handleLink(item) {
      console.log("处理链接:", item);
    },
    // 判断按钮是否禁用，需根据实际情况实现
    shouldDisableButton(item) {
      return false;
    },
    // 获取按钮文本，需根据实际情况实现
    getButtonTextForTask(item) {
      return "Receive";
    },
    // 获取按钮类名，需根据实际情况实现
    getButtonClass(item) {
      return "";
    },
    // 检查领取条件，需根据实际情况实现
    checkTakeConditions(item) {
      return true;
    },
  },
};
</script>

<style scoped lang="scss">
@import "@/common/uni-ui.scss";
.task-type-btn {
  border-radius: 20px;
  font-size: 10px;
  font-weight: 800;
  text-align: center;
  display: inline-block;
  width: 56px;
  height: 20px;
  line-height: 20px;
}

.blue-btn {
  background-color: rgb(197, 187, 203);
  color: #30429f;
}

.gray-btn {
  background-color: #378fff;
  color: white;
}

.listmask {
  padding: 30rpx;

  .tasktitle {
    font-size: 36rpx;
    font-weight: 900;
    font-family: monospace;
    margin-bottom: 30rpx;
	text-align: center;
  }
}

.ll {
  justify-content: space-between;

  .dcontent {
    width: 70%;
    padding-left: 10rpx;
    box-sizing: border-box; // 新增，确保padding包含在宽度内

    .info-title {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10rpx;
    }

    .taskfooter {
      display: flex;
      justify-content: space-between;
      align-items: flex-start; // 修改为flex-start
      width: 100%; // 新增
      overflow: hidden; // 新增

      .info-text {
        width: 70%;
        margin-bottom: 0;
        font-weight: 400;
        font-size: 20rpx;
        font-family: monospace;
        color: #666;
        line-height: 1.5;
        word-wrap: break-word;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 3;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .btn {
        width: 30%; // 新增
        text-align: right; // 新增
        .start-icon {
          image {
            width: 40px;
            height: 40px;
          }
        }
      }
    }

    .btns {
      margin-top: 10rpx;
      gap: 15rpx;
      justify-content: space-between;
      width: 100%;
      display: flex;
    }
  }

  .ltitle {
    width: 90%;
    // margin-bottom: 6px;
    color: #333;
    font-weight: 500;
    font-size: 28rpx;
    font-family: monospace;
    word-wrap: break-word;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .limage {
    width: 25vw;
    height: 25vw;
    margin-right: 5px;
  }
}

.start-icon {
  image {
    width: 40px;
    height: 40px;
  }

  margin-right: 5px;
}

.litem {
  border-radius: 30rpx;
  margin: 10rpx 0;
  // margin-bottom:10px;
  // margin-top: 10px;
}

.list-picture {
  width: 100%;
  height: 145px;
}

.loading {
  text-align: center;
  padding: 20px;
  font-size: 16px;
  color: #666;
}

.no-data {
  text-align: center;
  padding: 20px;
  font-size: 16px;
  color: #999;
}
</style>