<template>
    <view>
        <v @tap.native="handleItemClick($event, { item })" class="bsh" :data-item="item">
            <v class="es">
                <a :src="item.avatar" vClass="gej"></a>
                <v class="geh b34" v-if="item.isDeleted">已退社群</v>
                <v class="geh d7o" v-else-if="item.userNo === curUserNo">团长</v>
                <v class="geh d7p" v-else-if="item.isAdmin">管理员</v>
                <v class="geh cuh" v-else-if="item.isBlacklist">已屏蔽</v>
            </v>
            <v class="gek">
                <v class="gel">
                    <v class="gem">
                        <v class="et">
                            <text class="j2">{{ ownSellRecord.nickname }}</text>
                            <v class="am0" v-if="!!item.remark">
                                <text class="r0">(</text>
                                <text class="am1">{{ item.remark }}</text>
                                <text class="r0">)</text>
                            </v>
                        </v>
                        <v class="abm ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.vipTagImg) + ');'" v-if="item.vipTagImg"></v>
                        <text class="abm bb5" v-if="item.isSubscribe">订</text>
                        <text class="abm bb7" v-if="item.isDedicated">专属</text>
                        <text class="abm bb6" v-else-if="item.isHelpSell">帮</text>
                    </v>
                    <v @tap.native.stop.prevent="gotoChat($event, { item })" class="adp" :data-item="item"></v>
                </v>
                <v class="gep">
                    <v class="geq" v-if="item.recentVisitStr">{{ item.recentVisitStr }}前{{ item.activeText || '查看' }}</v>
                    <v class="ger">{{ item.recentVisitActivityName || '' }}</v>
                </v>
                <v class="gen">
                    <v :class="'geo ' + (showOrderAmt ? 'gfj' : '')">
                        消费
                        <text>{{ item.orderAmtStr }}</text>
                    </v>
                    <v :class="'geo ' + (showOrderCnt ? 'gfj' : '')">
                        跟团
                        <text>{{ item.orderCnt }}</text>
                    </v>
                    <v :class="'geo ' + (showVisitCnt ? 'gfj' : '')">
                        查看
                        <text>{{ item.visitCnt }}</text>
                    </v>
                    <v :class="'geo ' + (showBringCnt ? 'gfj' : '')">
                        邀新
                        <text>{{ item.bringUserCnt }}</text>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var e = require('../../../c');
var t = require('../../c');
export default {
    components: {
        a
    },
    data() {
        return {
            showOrderAmt: false,
            showOrderCnt: false,
            showVisitCnt: false,
            showBringCnt: false,

            ownSellRecord: {
                nickname: ''
            }
        };
    },
    props: {
        item: {
            type: Object,
            default: () => ({})
        },
        curUserNo: {
            type: String,
            default: ''
        },
        index: {
            type: Number,
            default: 0
        },
        sortType: {
            type: Number
        }
    },
    methods: {
        handleItemClick(e, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(e, _dataset);
            /* ---处理dataset end--- */
            var t = e.currentTarget.dataset.item || {};
            this.$emit('handleItemClick', {
                detail: {
                    item: t,
                    index: this.index
                }
            });
        },
        gotoChat(t, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(t, _dataset);
            /* ---处理dataset end--- */
            var r = t.currentTarget.dataset.item || {};
            (0, e.Y)({
                toUserNo: r.userNo
            });
        }
    },
    created: function () {},
    watch: {
        sortType: {
            handler: function (e) {
                if (e) {
                    this.setData({
                        showOrderAmt: e === t.S.TOTAL_SPENDING.key,
                        showOrderCnt: e === t.S.FOLLOW_UP.key,
                        showVisitCnt: e === t.S.VIEWS.key,
                        showBringCnt: e === t.S.BRING_PEOPLE.key
                    });
                }
            },

            immediate: true
        }
    }
};
</script>
<style>
.abm {
    border-radius: 4rpx;
    font-size: 22rpx;
    height: 30rpx;
    line-height: 30rpx;
    margin-left: 4px;
    min-width: 30rpx;
    overflow: hidden;
    text-align: center;
}
.ado {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    width: 52rpx;
}
.bb5 {
    background-color: rgba(7, 193, 96, 0.16);
    color: var(--theme-color-green, #07c160);
}
.bb6 {
    background-color: rgba(255, 103, 34, 0.16);
}
.bb6,
.bb7 {
    color: #ff6722;
}
.bb7 {
    background: rgba(255, 103, 34, 0.16);
    flex-shrink: 0;
    padding: 0 4rpx;
}
.bsh {
    align-items: center;
    background: #fff;
    border-radius: 8rpx;
    box-sizing: border-box;
    display: flex;
    padding: 18rpx 24rpx;
    position: relative;
    width: 100%;
}
.bsh .adp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e44e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 40rpx;
    position: absolute;
    right: 24rpx;
    top: 20rpx;
    width: 40rpx;
}
.bsh .es::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.bsh .es {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 100rpx;
    margin-right: 20rpx;
    overflow: hidden;
    position: relative;
    width: 100rpx;
}
.bsh .es .geh {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.4);
    bottom: 0;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    justify-content: center;
    left: 0;
    line-height: 32rpx;
    position: absolute;
    width: 100%;
}
.bsh .es .geh.d7o,
.bsh .es .geh.d7p {
    background-color: #ff6722;
}
.bsh .es .geh.b34 {
    background-color: #000;
    opacity: 0.5;
}
.bsh .es .geh.cuh {
    background-color: rgba(0, 0, 0, 0.4);
}
.bsh .es > .gej {
    display: block;
    height: 100%;
    width: 100%;
}
.bsh .gek {
    flex-grow: 1;
}
.bsh .gek .gel {
    align-items: center;
    display: flex;
    height: 42rpx;
    justify-content: space-between;
    line-height: 42rpx;
    width: 100%;
}
.bsh .gek .gel .gem {
    margin-right: 36rpx;
    max-width: 476rpx;
}
.bsh .gek .gel .et,
.bsh .gek .gel .gem {
    align-items: center;
    display: flex;
    overflow: hidden;
}
.bsh .gek .gel .et {
    color: #151516;
    flex-shrink: 1;
    font-size: 30rpx;
}
.bsh .gek .gel .et .j2 {
    flex-shrink: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bsh .gek .gel .et .am0 {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    max-width: 238rpx;
    overflow: hidden;
}
.bsh .gek .gel .et .am0 .am1 {
    flex-shrink: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bsh .gek .gel .et .am0 .r0 {
    flex-shrink: 0;
}
.bsh .gek .gen {
    align-items: center;
    display: flex;
    height: 28rpx;
    line-height: 28rpx;
    margin-top: 4rpx;
}
.bsh .gek .gen .geo {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    margin-right: 16rpx;
}
.bsh .gek .gen .geo text {
    margin-left: 4rpx;
}
.bsh .gek .gen .geo.gfj {
    color: var(--theme-color-green, #07c160);
}
.bsh .gek .gen .geo:last-of-type {
    margin-right: 0;
}
.bsh .gek .gep {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    height: 36rpx;
    line-height: 36rpx;
    margin-top: 2rpx;
    width: 100%;
}
.bsh .gek .gep .geq {
    flex-shrink: 0;
    margin-right: 8rpx;
}
.bsh .gek .gep .ger {
    flex-grow: 1;
    max-width: 375rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
