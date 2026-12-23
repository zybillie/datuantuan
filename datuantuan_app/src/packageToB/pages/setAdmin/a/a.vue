<template>
    <view>
        <v class="bsh" :data-item="item">
            <v class="es">
                <g :src="item.avatar"></g>
                <v class="geh d7o" v-if="item.userNo === curUserNo">团长</v>
                <v class="geh d7p" v-else-if="item.isAdmin && isSetAdmin">管理员</v>
                <v class="geh d7p" v-else-if="item.isHelpSell && !isSetAdmin">帮卖团长</v>
                <v class="geh cuh" v-else-if="item.isBlacklist">
                    <v class="gei"></v>
                </v>
            </v>
            <v class="n8">
                <v class="gek">
                    <v class="gel">
                        <v class="gem">
                            <v class="et">
                                <text>{{ ownSellRecord.nickname }}</text>
                            </v>
                        </v>
                    </v>
                    <v class="gep" v-if="item.recentVisitStr">
                        <v class="geq" v-if="item.recentVisitStr">{{ item.recentVisitStr }}前查看</v>
                        <v class="ger">{{ item.recentVisitActivityName || '' }}</v>
                    </v>
                </v>
                <v
                    @tap.native="handleItemClick($event, { item })"
                    :class="(isSetAdmin && item.isAdmin) || (!isSetAdmin && item.isHelpSell) ? 'h78' : 'fn'"
                    :data-item="item"
                    v-if="item.userNo !== curUserNo && !item.isBlacklist"
                >
                    {{ isSetAdmin ? (item.isAdmin ? '取消管理员' : '设置管理员') : item.isHelpSell ? '取消帮卖团长' : '设置帮卖团长' }}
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
        isSetAdmin: {
            type: Boolean,
            default: true
        },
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
        }
    },
    created: function () {}
};
</script>
<style>
.bsh {
    background: #fff;
    box-sizing: border-box;
    display: flex;
    height: 158rpx;
    justify-content: space-between;
    padding: 30rpx 24rpx 32rpx;
    position: relative;
    width: 100%;
}
.bsh:last-child:after {
    content: none;
}
.bsh:after {
    background-color: #f4f4f4;
    bottom: 0;
    content: '';
    height: 1px;
    left: 50%;
    position: absolute;
    transform: translateX(-50%) scaleY(0.5);
    width: 670rpx;
}
.bsh .es {
    border-radius: 8rpx;
    height: 96rpx;
    margin-right: 16rpx;
    overflow: hidden;
    position: relative;
    width: 96rpx;
}
.bsh .es .geh {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5);
    bottom: 0;
    color: #fff;
    display: flex;
    font-size: 20rpx;
    height: 28rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    width: 100%;
}
.bsh .es .geh.d7o,
.bsh .es .geh.d7p {
    background-color: #ff6722;
}
.bsh .es .geh.cuh .gei {
    border: 2rpx solid #fff;
    border-radius: 50%;
    height: 20rpx;
    overflow: hidden;
    position: relative;
    transform: rotateZ(45deg);
    width: 20rpx;
}
.bsh .es .geh.cuh .gei::after {
    background-color: #fff;
    content: '';
    height: 2rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.bsh .es > image {
    display: block;
    height: 100%;
    width: 100%;
}
.bsh .n8 {
    align-items: center;
    display: flex;
    flex: 1;
    flex-direction: row;
    justify-content: space-between;
}
.bsh .n8 .fn {
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
}
.bsh .n8 .fn,
.bsh .n8 .h78 {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    padding: 16rpx 12rpx;
}
.bsh .n8 .h78 {
    border: 1px solid #9c9c9c;
    border-radius: 8rpx;
    color: #9c9c9c;
}
.bsh .n8 .gek {
    width: 380rpx;
}
.bsh .n8 .gek .gel {
    justify-content: space-between;
    margin-bottom: 4rpx;
    width: 100%;
}
.bsh .n8 .gek .gel,
.bsh .n8 .gek .gel .gem {
    align-items: center;
    display: flex;
}
.bsh .n8 .gek .gel .et {
    color: #151516;
    font-size: 28rpx;
    line-height: 48rpx;
    max-width: 178rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bsh .n8 .gek .gep {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    height: 44rpx;
    line-height: 44rpx;
    width: 100%;
}
.bsh .n8 .gek .gep .geq {
    flex-shrink: 0;
    margin-right: 24rpx;
}
.bsh .n8 .gek .gep .ger {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
