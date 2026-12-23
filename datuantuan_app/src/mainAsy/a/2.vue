<template>
    <view>
        <c useDefaultBg @close="handleClose" :showClose="false">
            <v class="a4c">
                <v @tap.native="handleClose" class="g0"></v>
                <block v-if="canShare && userList.length === 1">
                    <v class="a5h">
                        <a :src="userList[0].avatar" vClass="h"></a>
                        {{ userList[0].userName }}看过你的团购
                    </v>
                    <v class="a5i">
                        他在{{ userList[0].timeSpan }}查看
                        <text class="dj">{{ userList[0].visitCnt }}</text>
                        次，快通知他抢购
                    </v>
                </block>
                <block v-else>
                    <v class="t">
                        <text class="dj">{{ visitUserCnt }}</text>
                        个团员看过你的团购
                    </v>
                    <v class="abi">他们很感兴趣，{{ canShare ? '快通知他们抢购吧' : '快去看看吧' }}</v>
                    <v class="a5j">
                        <block v-if="maxScrollCnt">
                            <v class="a5k apx"></v>
                            <v class="a5k s-"></v>
                        </block>
                        <v @transitionend.native="scroll" :class="'a5l ' + (isRepeat && needCicle ? 'a5m' : '')" :style="'transform: translateY(-' + scrollHeight + 'px);'">
                            <v class="a5n"></v>
                            <v class="a5o" v-for="(item, index) in userList" :key="index">
                                <a :src="item.avatar" vClass="h"></a>

                                <v class="amt">
                                    {{ item.visitLog }}
                                    <text class="dj">{{ item.visitCnt }}</text>
                                    次
                                </v>
                            </v>
                        </v>
                    </v>
                </block>
                <button @tap="handleClick" class="btn" :openType="canShare ? 'share' : ''">{{ canShare ? '分享团购' : '立即查看' }}</button>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import __wtu_imp_a from '../../e/bv/e';
var i = require('../../c');
var t = Math.ceil((0, i.I)(70));
(0, i.p)({
    p: {
        pageSn: [
            1,
            0,
            function (i) {
                this.s({
                    canShare: 32988 === i
                });
            }
        ],
        bizToastData: [
            3,
            {},
            function (i) {
                this.tS(i);
            }
        ]
    },
    d: {
        scrollHeight: 0,
        userList: [],
        maxScrollCnt: 0,
        canShare: false,
        visitUserCnt: 0,
        isRepeat: false,
        needCicle: true
    },
    scrollTimes: 0,
    timoutTimer: null,
    m: {
        handleClose() {
            this.t('close');
        },
        tS(t) {
            var { visitUserCnt: s, freshFansVisitVOList: e, visitCnt: l } = t;
            var a = [];
            if ((null == e ? void 0 : e.length) > 5 && this.needCicle) {
                a = e.slice(0, 5);
            }
            var r = e.concat(a).map((t) => {
                var { avatar: s, nickname: e, visitTime: l, visitCnt: a } = t;
                var r = (0, i.ao)(l);
                var o = (0, i.eK)(e, 2);
                return {
                    avatar: s,
                    visitLog: o + '...' + r + '查看了团购',
                    visitCnt: a,
                    userName: o + '...',
                    timeSpan: r
                };
            });
            var o = (null == r ? void 0 : r.length) - 5;
            this.s(
                {
                    visitUserCnt: s || l,
                    userList: r,
                    maxScrollCnt: o
                },
                () => {
                    if (o > 0) {
                        this.scroll();
                    }
                }
            );
        },
        scroll() {
            var { maxScrollCnt: i, needCicle: s } = this;
            if (this.timoutTimer) {
                clearTimeout(this.timoutTimer);
            }
            var e = 0;
            var l = false;
            var a = 0;
            if (this.scrollTimes < i || s) {
                this.scrollTimes < i ? ((this.scrollTimes += 1), (e = this.scrollTimes * t), (a = 1000)) : ((this.scrollTimes = 0), (l = true));
                this.timoutTimer = setTimeout(() => {
                    this.s({
                        scrollHeight: e,
                        isRepeat: l
                    });
                }, a);
            }
        },
        handleClick() {
            var { canShare: t } = this;
            this.handleClose();
            this.$click({
                page_el_sn: 7934382
            });
            t ||
                (0, i.O)({
                    url: i.L.myGroupMember,
                    params: {
                        new_visitor_dialog: 1
                    }
                });
        }
    },
    lifetimes: {
        created() {
            this.scrollTimes = 0;
            this.timoutTimer = null;
        },
        attached() {
            this.$impr({
                page_el_sn: 7934381
            });
            this.t('onConfirmCommonToast');
        },
        detached() {
            if (this.timoutTimer) {
                clearTimeout(this.timoutTimer);
            }
        }
    }
});
</script>
<style>
.a4c {
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cb41.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.t {
    line-height: 46rpx;
    text-align: center;
}
.a5h,
.t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
}
.a5h {
    align-items: center;
    display: flex;
    justify-content: center;
    line-height: 48rpx;
}
.a5h .h {
    border-radius: 4rpx;
    height: 56rpx;
    margin-right: 8rpx;
    width: 56rpx;
}
.a5i {
    margin-top: 16rpx;
}
.a5i,
.abi {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    text-align: center;
}
.abi {
    margin: 16rpx auto 40rpx;
}
.a5j {
    background: #f7f7f7;
    border-radius: 8rpx;
    max-height: 376rpx;
    overflow: hidden;
    position: relative;
}
.a5j .a5k {
    background-image: linear-gradient(0deg, hsla(0, 0%, 97%, 0), #f7f7f7);
    height: 36rpx;
    left: 0rpx;
    position: absolute;
    width: 100%;
    z-index: 3;
}
.a5j .apx {
    top: 0;
}
.a5j .s- {
    background-image: linear-gradient(0deg, #f7f7f7, hsla(0, 0%, 97%, 0));
    bottom: 0;
}
.a5l {
    padding: 0 24rpx;
    transition: all 0.32s ease-in-out;
    will-change: transform;
}
.a5l.a5m {
    transition: all 1ms linear;
}
.a5n {
    height: 24rpx;
}
.a5o {
    align-items: center;
    display: flex;
    font-size: 0;
    margin-bottom: 24rpx;
}
.a5o .h {
    border-radius: 4rpx;
    display: block;
    height: 48rpx;
    width: 48rpx;
}
.a5o .amt {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 12rpx;
}
.dj {
    color: #ff6722;
    font-family: ktt-number;
}
.btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 40rpx;
}
</style>
