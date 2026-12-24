<template>
    <view>
        <r style="display: contents">
            <el usePlace title="详情"></el>
            <block v-if="momentsResourceList">
                <hw @cancel="handleNavToXc" cancelText="前往买买相册小程序编辑" type="cancel" v-if="isSelf">
                    <!-- parse <include src="a.wxml"></include> -->
                    <block>
                        <v class="ef7" slot="main">
                            <j externalClass="ef8" :src="avatar"></j>
                            <v class="ef9">
                                <v class="ef6">
                                    <v class="t">{{ nickName }}</v>
                                    <v class="dh" v-if="minPrice">
                                        <v class="g5">￥{{ priceInYuan }}</v>
                                        <v class="abm" v-if="priceDesc">{{ priceDesc }}</v>
                                    </v>
                                    <v class="dl" v-if="momentsContent">{{ momentsContent }}</v>
                                </v>
                                <e useNew :log="trackingData.imgEle" v-if="momentsImgaes.length">
                                    <v class="e9">
                                        <v @tap.native="handlePreview($event, { index })" class="fj" :data-index="index" v-for="(item, index) in momentsImgaes" :key="index">
                                            <nc externalClass="d8-" :src="item.type === 'video' ? item.poster : item.url" width="188"></nc>

                                            <a src="wx/2845" vClass="ea" v-if="item.type === 'video' && item.poster"></a>
                                        </v>
                                    </v>
                                </e>
                                <v class="d1" v-if="publishTime">{{ publishTime }}</v>
                            </v>
                        </v>
                    </block>
                </hw>
                <hw
                    @cancel="handleCancel"
                    @confirm="handleConfirm"
                    :cancelClass="hasTrans ? 'b' : ''"
                    :cancelText="hasTrans ? '已经转存' : '转存相册'"
                    okText="保存图文"
                    type="cancel-confirm"
                    v-else
                >
                    <!-- parse <include src="a.wxml"></include> -->
                    <block>
                        <v class="ef7" slot="main">
                            <j externalClass="ef8" :src="avatar"></j>
                            <v class="ef9">
                                <v class="ef6">
                                    <v class="t">{{ nickName }}</v>
                                    <v class="dh" v-if="minPrice">
                                        <v class="g5">￥{{ priceInYuan }}</v>
                                        <v class="abm" v-if="priceDesc">{{ priceDesc }}</v>
                                    </v>
                                    <v class="dl" v-if="momentsContent">{{ momentsContent }}</v>
                                </v>
                                <e useNew :log="trackingData.imgEle" v-if="momentsImgaes.length">
                                    <v class="e9">
                                        <v @tap.native="handlePreview($event, { index })" class="fj" :data-index="index" v-for="(item, index) in momentsImgaes" :key="index">
                                            <nc externalClass="d8-" :src="item.type === 'video' ? item.poster : item.url" width="188"></nc>

                                            <a src="wx/2845" vClass="ea" v-if="item.type === 'video' && item.poster"></a>
                                        </v>
                                    </v>
                                </e>
                                <v class="d1" v-if="publishTime">{{ publishTime }}</v>
                            </v>
                        </v>
                    </block>
                </hw>
            </block>
            <m8 enableWXPreview @close="handleClosePreviewer" :current="previewIndex" :sources="momentsImgaes" v-if="showMediaPreviewer"></m8>
            <!-- parse <include src="../../b/a/a.wxml"></include> -->
            <block>
                <c @close="setDataBooleanChange($event, { path: 'showAdminIntroPopup' })" closeType="inner" data-path="showAdminIntroPopup" v-if="showAdminIntroPopup">
                    <v class="ed_">
                        <e useNew log="5597219">
                            <v class="t">管理员不支持去小程序编辑</v>
                            <v class="ed-">
                                <v class="dh3">管理员如何编辑团长相册素材库?</v>
                                <v class="cr-">
                                    <a src="wx/adf0" vClass="hu"></a>
                                    <v>团长在【快团团App】将你设置为子账号</v>
                                </v>
                                <v class="cr-">
                                    <a src="wx/5a4b" vClass="hu"></a>
                                    <v>用你的账号登录【快团团App】并切换为子账号模式</v>
                                </v>
                                <v class="cr-">
                                    <a src="wx/7b5a" vClass="hu"></a>
                                    <v>你就可以使用【快团团App】编辑团长的相册素材了</v>
                                </v>
                            </v>
                            <v
                                @tap.native="setDataBooleanChange($event, { log: '5597219', path: 'showAdminIntroPopup' })"
                                class="a37"
                                data-log="5597219"
                                data-path="showAdminIntroPopup"
                            >
                                知道了
                            </v>
                        </e>
                    </v>
                </c>
            </block>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var s = require('../../$/a5');
var a = require('../../c');
var i = require('../../$/ld');
var n = {
    0: '销售价',
    1: '拿货价',
    2: '批发价',
    3: '打包价',
    4: '代发价'
};
var r = {
    0: 'image',
    1: 'video'
};
var o = {
    imgEle: '5539902',
    btnEle: '5539905'
};
(0, s.p)({
    mixins: [t.gl, a.e, a.h],
    pageProperties: a.i,
    data: {
        nickName: '',
        avatar: '',
        publishTime: '',
        momentsImgaes: [],
        momentsResourceList: [],
        momentsContent: '',
        priceInYuan: '',
        priceDesc: '',
        previewIndex: 0,
        showMediaPreviewer: false,
        trackingData: o,
        isSelf: false,
        hasTrans: false
    },
    onLoad() {
        var { moments_id: e } = this.$query;
        this.momentsId = e;
        this.queryMomentsDetail();
    },
    queryMomentsDetail: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that
                .$baseRequest(
                    e(
                        e({}, a.q),
                        {},
                        {
                            data: {
                                moments_id: that.momentsId
                            }
                        }
                    )
                )
                .catch(t.e),
            function (e) {
                var { result: a = {} } = e || {};
                if (a && a.momentsInfoVo) {
                    var { momentsInfoVo: i = {}, userInfoVo: o = {} } = a;
                    var { publishAt: m, isOwner: c, hasTrans: h, momentsDesc: l = {}, momentsResourceList: d = [], momentsGoodsInfo: u = {} } = i;
                    var { nickName: p, avatar: v } = o;
                    var g = d.map((e) => {
                        var { url: t, type: s, coverUrl: a } = e;
                        return {
                            url: t,
                            type: r[s],
                            poster: a || ''
                        };
                    });
                    var { maxPrice: w, minPrice: f, priceType: I } = u;
                    var _ = t.N.price(f, 100);
                    var D = t.N.price(w, 100);
                    that.setData({
                        nickName: p,
                        avatar: v,
                        isSelf: c,
                        publishTime: t.N.time(m / 1000, 'YYYY.MM.dd'),
                        momentsImgaes: g,
                        momentsResourceList: d,
                        momentsContent: l.content || '',
                        minPrice: f,
                        hasTrans: h,
                        priceInYuan: f === w ? _ : _ + '-' + D,
                        priceDesc: n[I] || ''
                    });
                }
            }
        );
    }),
    handlePreview(e) {
        this.$click({
            page_el_sn: o.imgEle
        });
        var { index: s } = (0, t.g)(e);
        this.setData({
            previewIndex: s,
            showMediaPreviewer: true
        });
    },
    handleClosePreviewer() {
        this.setData({
            showMediaPreviewer: false
        });
    },
    handleNavToXc() {
        var e = this.$getCurrentProxyUserNo();
        this.$click({
            page_el_sn: o.btnEle
        });
        e
            ? this.setData({
                  showAdminIntroPopup: true
              })
            : (this.$addNextShowCallback(() => {
                  this.queryMomentsDetail();
              }),
              (0, i.b)({
                  url: 'packageCreate/pages/goodsEdit/goodsEdit',
                  params: {
                      moments_id: this.momentsId,
                      is_from_ktt: 1
                  }
              }));
    },
    handleConfirm: (0, t._)(function () {
        var that = this;
        that.$click({
            page_el_sn: '5605580'
        });
        (0, t.P)({
            data: that.momentsContent
        });
        return (0, t.f)(that.handleMomentDownload(that.momentsResourceList).catch(t.e), function (t) {
            if (t) {
                that.$showToast({
                    title: '文案已复制，图片已保存'
                });
            }
        });
    }),
    handleCancel() {
        this.hasTrans ||
            (this.$click({
                page_el_sn: '5605579'
            }),
            this.handleMomentTrans(this.momentsId).then((e) => {
                if (e) {
                    t.J.triggerOnce(37);
                    this.setData({
                        hasTrans: true
                    });
                }
            }));
    }
});
</script>
<style>
.ed_ {
    background-color: #fff;
    border-radius: 16rpx;
    color: #151516;
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.ed_ .t {
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-bottom: 49rpx;
    text-align: center;
}
.ed_ .ed- {
    background-color: rgba(21, 21, 22, 0.03);
    border-radius: 16rpx;
    font-size: 30rpx;
    padding: 40rpx 32rpx;
}
.ed_ .ed- .dh3 {
    line-height: 42rpx;
    margin-bottom: 40rpx;
    text-align: center;
}
.ed_ .ed- .cr- {
    align-items: flex-start;
    color: #58595b;
    display: flex;
    line-height: 46rpx;
    margin-top: 24rpx;
}
.ed_ .ed- .hu {
    flex-shrink: 0;
    height: 40rpx;
    margin-right: 22rpx;
    margin-top: 2rpx;
    width: 40rpx;
}
.ed_ .a37 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 49rpx;
    text-align: center;
}
page {
    background: #fff;
}
.b {
    opacity: 0.5;
}
.ef6 {
    padding-right: 32rpx;
}
.ef7 {
    align-items: flex-start;
    display: flex;
    justify-content: space-between;
    padding: 32rpx 0 170rpx 32rpx;
}
.ef7 .ef8 {
    border-radius: 8rpx;
    height: 84rpx;
    width: 84rpx;
}
.ef7 .ef9 {
    margin-left: 16rpx;
}
.ef7 .ef9 .t {
    color: #576b95;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 44rpx;
    width: 586rpx;
}
.ef7 .ef9 .dh {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
}
.ef7 .ef9 .dh .g5 {
    color: #ff6722;
    font-size: 32rpx;
    line-height: 1;
}
.ef7 .ef9 .dh .abm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eb47.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    color: #ff6722;
    font-size: 22rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-left: 4rpx;
    padding-left: 12rpx;
    width: 86rpx;
}
.ef7 .ef9 .dl {
    color: #151516;
    font-size: 32rpx;
    line-height: 44rpx;
    margin-top: 18rpx;
    width: 586rpx;
    word-break: break-all;
}
.ef7 .ef9 .e9 {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    margin-top: 20rpx;
}
.ef7 .ef9 .e9 .fj {
    margin-left: 12rpx;
    position: relative;
}
.ef7 .ef9 .e9 .fj,
.ef7 .ef9 .e9 .fj .d8- {
    height: 188rpx;
    width: 188rpx;
}
.ef7 .ef9 .e9 .fj:nth-child(3n + 1) {
    margin-left: 0;
}
.ef7 .ef9 .e9 .fj:nth-child(n + 4) {
    margin-top: 12rpx;
}
.ef7 .ef9 .e9 .fj .ea {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
.ef7 .ef9 .d1 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 32rpx;
}
</style>
