<template>
    <view>
        <v @tap.native="handleItemClick" class="bsh">
            <v class="es">
                <g :src="item.avatar"></g>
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
                        <text class="abm bb5" v-if="item.isSubscribed">订</text>
                        <text class="abm bb7" v-if="item.isDedicated">专属</text>
                        <text class="abm bb6" v-else-if="item.isHelpSell">帮</text>
                    </v>
                    <v @tap.native.stop.prevent="gotoChat" class="adp"></v>
                </v>
                <v class="gep">
                    <v class="geq" v-if="item.recentBehavior">{{ item.recentBehavior }}查看</v>
                    <v class="geq" v-if="item.recentBuyTime">{{ item.recentBuyTime }}跟团</v>
                </v>
                <v class="gen">
                    <v class="geo">
                        消费¥
                        <text>{{ item.totalPayCountYuan || 0 }}</text>
                    </v>
                    <v class="geo">
                        查看
                        <text>{{ item.visitCount || 0 }}</text>
                    </v>
                    <v class="geo">
                        跟团
                        <text>{{ item.boughtCount || 0 }}</text>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
export default {
    components: {
        g,
        a
    },
    data() {
        return {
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
        }
    },
    methods: {
        gotoChat() {
            this.$emit('gotoChat');
        },
        handleItemClick() {
            this.$emit('itemClick');
        }
    },
    created: function () {}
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
.bsh .es > image {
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
</style>
