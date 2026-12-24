<template>
    <view>
        <r style="display: contents">
            <el usePlace title="拼团功能介绍"></el>
            <block v-if="!onlyC">
                <v class="tab-container" :style="'top: ' + $appData.headerInfo.navBarHeight + 'px'">
                    <v @tap.native="onTabTap($event, { tab: 'b' })" :class="'a1f ' + (tab === 'b' ? 'lz' : '')" data-tab="b">团长如何设置</v>
                    <v @tap.native="onTabTap($event, { tab: 'c' })" :class="'a1f ' + (tab === 'c' ? 'lz' : '')" data-tab="c">团员如何拼团</v>
                </v>
                <v class="d74"></v>
            </block>
            <v class="d8j" v-if="tab === 'b'">
                <v class="d8k">
                    <e @onImpr="handleRuleBtnImpr">
                        <v @tap.native="handleShowRule" class="b7f">规则</v>
                    </e>
                </v>
                <v class="dd">
                    <v class="t">拼团商品对团长有什么用？</v>
                    <v class="azl">1 增加商品销量</v>
                    <v class="azn">团长可以利用低价商品激发用户转发，拉人购买,增加拼团商品销量。</v>
                    <v class="azl">2 沉淀新用户</v>
                    <v class="azn">结合新人首单优惠券、满减等方式，将拉来的新用户转化为忠实用户。</v>
                    <v class="d8m">
                        <v class="d8n">举个例子</v>
                        <v class="d8o">
                            小明看到原价为
                            <text class="a4t">13元</text>
                            的苹果，如果拉来
                            <text class="a4t">2个人</text>
                            和他一起拼团购买，大家都只需付
                            <text class="a4t">8元</text>
                            。
                        </v>
                        <v class="d8o">他转发链接让小伙伴一起下单，其他人购买拼团商品后，顺便买了一些桃子、梨子等。</v>
                        <v class="d8o">结果团长开始卖1件的商品，后来卖了3件，并且通过拼团，带动了其他商品的销量。</v>
                    </v>
                    <v class="lq">
                        <text class="a4t">*</text>
                        数据表明，使用拼团功能的团长，销量
                        <text class="a4t">提升46%</text>
                        ，拉新效率
                        <text class="a4t">提升32%</text>
                    </v>
                </v>
                <v class="dd">
                    <v class="t">如何使用拼团</v>
                    <v class="d79"></v>
                    <v class="ht">在开团编辑器中，点击【设置拼团商品】，选择商品后设置拼团人数，拼团价格即可</v>
                    <v class="d8i"></v>
                    <v class="d78"></v>
                    <v class="ht">
                        你可以选择是否开启100%免拼功能： 若开启，所有团员购买后默认拼团成功，即使团员未拉够人拼团，系统不会自动退款；
                        若关闭，如果团员24小时内未拉够人拼团，则拼团失败，系统将自动退款
                    </v>
                    <v class="d8h"></v>
                    <v class="d77"></v>
                    <v class="ht">设置完成后，团员付款购买，并邀请好友一起拼团</v>
                    <v class="d8g"></v>
                </v>
                <t></t>
                <block v-if="!onlyC">
                    <v class="a4-"></v>
                    <v class="s-">
                        <v @tap.native="handleGotoSetting($event, { type: 'btn' })" class="awb lm" data-type="btn">立即免费设置</v>
                        <t></t>
                    </v>
                </block>
            </v>
            <v class="d8j" v-else>
                <v class="d8l"></v>
                <v class="dd">
                    <v class="t">怎么参与拼团？</v>
                    <v class="d79"></v>
                    <v class="ht">点击立即拼团，发起拼单，正常支付</v>
                    <v class="d8f"></v>
                    <v class="d78"></v>
                    <v class="ht">
                        邀请好友拼团。您
                        <text class="a4t">需主动分享商品，邀请好友拼团</text>
                        若不主动分享，其他用户无法查看您的拼团信息。
                    </v>
                    <v class="d8e"></v>
                    <v class="d77"></v>
                    <v class="ht">
                        若您发起的拼团在24小时之内达到拼团人数，则
                        <text class="a4t">拼团成功，立即发货</text>
                        。若未达到拼团人数，则拼团失败，自动退款
                    </v>
                    <v class="d8d"></v>
                </v>
                <v class="dd">
                    <v class="t">如何查看拼团状态？</v>
                    <v class="d76"></v>
                    <v class="ht">1.找到对应团购，点击【订单】</v>
                    <v class="d8c"></v>
                    <v class="ht">2.查看拼团状态</v>
                    <v class="d8b"></v>
                    <v class="d75"></v>
                    <v class="ht">1.进入快团团小程序首页-点击【我的订单】</v>
                    <v class="d8a"></v>
                    <v class="ht">2.找到相关的订单，查看拼团状态</v>
                    <v class="d7-"></v>
                </v>
                <t></t>
                <block v-if="!onlyC">
                    <v class="a4-"></v>
                    <v class="bjx"></v>
                    <v class="s-">
                        <v class="d5t">
                            <v class="b2s">该页面用于向团员介绍拼团，设置拼团后可分享给团员</v>
                            <v class="dzm"></v>
                            <v @tap.native="handleGotoSetting($event, { type: 'text' })" class="d73" data-type="text">设置拼团</v>
                        </v>
                        <v class="d8p">
                            <v @tap.native="handleSavePic" class="awb u6 d8q">保存为图片</v>
                            <button class="awb lm d8q" openType="share">分享给团员</button>
                        </v>
                        <t></t>
                    </v>
                </block>
            </v>
            <c @close="closeRuleDialog" closeType="inner" :disableScroll="false" styles="border-radius: 16rpx;overflow: hidden;" v-if="showRule">
                <v class="d8r">
                    <v class="blx">规则说明</v>
                    <v class="b54">
                        1、拼团功能主要目的是为您拉新引流，因此需要发起用户主动邀请用户下单，组成X人团，才算拼团成功。
                        例如3人团，是指某一用户下单后，需分享链接至其他2位好友，邀请他们下单，组成三人团，才算拼团成功，并非3个用户在您的团购链接中分别下单。
                        2、开启拼团后，您需保证账户余额充足，以便退款成功。若您的账户余额不足，则会退款失败，且之后不会自动退款。 3、免拼逻辑： ①
                        若您开启了100%免拼开关，拼团订单会自定被认定为免拼订单，系统不会自动退款 ② 若您关闭了免拼开关。团长对拼团中的订单 进行核销/部分核销/上传快递单号
                        操作，则该笔订单默认为是需要进行履约的订单，不会进行自动退款。且该小团内的其他订单均被认为拼团成功订单 ③
                        若您关闭了免拼开关。若用户在拼团过程中申请退款，您可正常进行退款处理。您操作退款后，快团团将不会自动退款。
                        4、用户可多次参与拼团。即用户可在购买该拼团商品后，再次发起拼团或参与其他人的拼团。
                    </v>
                    <v @tap.native="closeRuleDialog" class="b_r">知道了</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var a = require('../../c');
var t = require('../../../c');
(0, e.p)({
    pageProperties: a.cQ,
    data: {
        tab: 'b',
        onlyC: false,
        showRule: false
    },
    onLoad() {
        if (this.$query.group_buy_guide_c) {
            this.setData({
                onlyC: true,
                tab: 'c'
            });
        }
        this._tabImpr(true);
    },
    onTabTap(e) {
        var { tab: a } = (0, t.g)(e);
        this.setData(
            {
                tab: a
            },
            () => {
                t.w.pageScrollTo({
                    scrollTop: 0,
                    duration: 0
                });
            }
        );
        this._tabImpr();
    },
    handleRuleBtnImpr() {
        this.$impr({
            page_el_sn: a.a_.groupBuyGuideRule
        });
    },
    handleShowRule() {
        this.setData({
            showRule: true
        });
        this.$click({
            page_el_sn: a.a_.groupBuyGuideRule
        });
    },
    closeRuleDialog() {
        this.setData({
            showRule: false
        });
    },
    handleGotoSetting(e) {
        var { type: i } = (0, t.g)(e);
        if (this.$query.from_group_buy_setting) {
            (0, t.dy)();
        } else {
            (0, t.dz)({
                url: t.L.goodsPicker,
                params: {
                    goods_pick_type: a.b2.GROUP_BUY_GOODS_SETTING
                }
            });
        }
        this.$click({
            page_el_sn: 'btn' === i ? a.a_.groupBuyGuideSettingBtn : a.a_.groupBuyGuideSettingText
        });
    },
    handleSavePic() {
        (0, t.Q)('https://promotion.pddpic.com/promo/ktt/wx/9b2b.png.slim.png').catch(t.e);
        this.$click({
            page_el_sn: a.a_.groupBuyGuideSavePic
        });
    },
    handleShare() {
        this.$click({
            page_el_sn: a.a_.groupBuyGuideShare
        });
    },
    onShareAppMessage(e) {
        var a = {
            title: '拼团怎么用，点这里快速了解',
            imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/8e99.png.slim.png',
            path: t.L.groupBuyGuide,
            params: {
                group_buy_guide_c: 1
            }
        };
        return t.gk.call(
            this,
            {},
            {
                shareinfo: a
            }
        );
    },
    _tabImpr(e) {
        if (void 0 === e) {
            e = false;
        }
        var t = e
            ? {
                  group_buy_guide_c: !!this.$query.group_buy_guide_c
              }
            : {};
        var i = 'b' === this.tab;
        this.$impr({
            page_el_sn: i ? a.a_.groupBuyGuideBTab : a.a_.groupBuyGuideCTab,
            extParams: t
        });
        i
            ? this.$impr({
                  page_el_sn: a.a_.groupBuyGuideSettingBtn
              })
            : (this.$impr({
                  page_el_sn: a.a_.groupBuyGuideSettingText
              }),
              this.$impr({
                  page_el_sn: a.a_.groupBuyGuideSavePic
              }),
              this.$impr({
                  page_el_sn: a.a_.groupBuyGuideShare
              }));
    }
});
</script>
<style>
.tab-container {
    background-color: #fff;
    display: flex;
    position: fixed;
    top: 0;
    width: 100%;
    z-index: 99;
}
.tab-container .a1f {
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 96rpx;
    margin: 0 88rpx;
    text-align: center;
    width: 50%;
}
.tab-container .a1f.lz {
    border-bottom: 4rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.d74 {
    height: 96rpx;
}
.dd {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 0 32rpx 32rpx;
    padding-bottom: 24rpx;
}
.t {
    background: rgba(7, 193, 96, 0.12);
    color: #03a953;
    font-size: 36rpx;
    font-weight: 600;
    height: 112rpx;
    line-height: 112rpx;
    text-align: center;
}
.t::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5e3c.png.slim.png');
    margin-right: 18rpx;
}
.t::after,
.t::before {
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: inline-block;
    height: 26rpx;
    width: 44rpx;
}
.t::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a76a.png.slim.png');
    margin-left: 18rpx;
}
.d75,
.d76,
.d77,
.d78,
.d79 {
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 34rpx;
    margin: 32rpx 32rpx 0;
    width: 90rpx;
}
.d79 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fc91.png.slim.png');
}
.d78 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d99b.png.slim.png');
}
.d77 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/19a0.png.slim.png');
}
.d76 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9e31.png.slim.png');
}
.d75 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4f08.png.slim.png');
}
.ht {
    color: #58595b;
    font-size: 28rpx;
    line-height: 44rpx;
    margin: 24rpx 32rpx;
    white-space: pre-line;
}
.d7-,
.d8a,
.d8b,
.d8c,
.d8d,
.d8e,
.d8f,
.d8g,
.d8h,
.d8i {
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 346rpx;
    width: 100%;
}
.d8i {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8a7b.png.slim.png');
    height: 338rpx;
}
.d8h {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8ad8.png.slim.png');
    height: 346rpx;
}
.d8g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/902b.png.slim.png');
}
.d8f,
.d8g {
    height: 258rpx;
}
.d8f {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b7fb.png.slim.png');
}
.d8e {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ff85.png.slim.png');
    height: 450rpx;
}
.d8d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/13ee.png.slim.png');
    height: 312rpx;
}
.d8c {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/614a.png.slim.png');
    height: 484rpx;
}
.d8b {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fc5b.png.slim.png');
    height: 334rpx;
}
.d8a {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c652.png.slim.png');
    height: 216rpx;
}
.d7- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ab91.png.slim.png');
    height: 334rpx;
}
.a4t {
    color: #ff6722;
}
.d8j {
    background-color: var(--theme-color-green, #07c160);
    padding-bottom: 1rpx;
}
.d8j .d8k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e6c0.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 854rpx;
    position: relative;
    width: 100%;
}
.d8j .d8k .b7f {
    background-color: #002311;
    border-bottom-left-radius: 22rpx;
    border-top-left-radius: 22rpx;
    color: #fff;
    font-size: 26rpx;
    height: 44rpx;
    line-height: 44rpx;
    position: absolute;
    right: 0;
    text-align: center;
    top: 24rpx;
    width: 88rpx;
}
.d8j .d8l {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1243.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 854rpx;
    width: 100%;
}
.d8j .azl {
    color: #03a953;
    font-size: 32rpx;
    font-weight: 600;
    margin: 40rpx 0 20rpx 32rpx;
}
.d8j .azn {
    color: #58595b;
    font-size: 28rpx;
    line-height: 44rpx;
    margin: 0 30rpx 0 56rpx;
}
.d8j .d8m {
    background: rgba(7, 193, 96, 0.05);
    border-radius: 16rpx;
    margin: 24rpx 32rpx;
    padding: 24rpx;
}
.d8j .d8m .d8n {
    color: #03a953;
    font-size: 28rpx;
    font-weight: 500;
}
.d8j .d8m .d8o {
    color: #58595b;
    font-size: 28rpx;
    line-height: 44rpx;
    margin-top: 20rpx;
}
.d8j .lq {
    color: #9c9c9c;
    font-size: 24rpx;
    padding: 0 56rpx;
}
.d5t {
    background-color: #fff9e4;
    display: flex;
    padding: 0 24rpx;
}
.d5t .b2s {
    color: #ff6722;
    font-size: 24rpx;
    line-height: 58rpx;
}
.d5t .dzm {
    flex-grow: 1;
}
.d5t .d73 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 58rpx;
    text-decoration: underline;
}
.bjx {
    height: 58rpx;
}
.s- {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    position: fixed;
    width: 100%;
    z-index: 99;
}
.awb {
    border-radius: 8rpx;
    font-size: 34rpx;
    line-height: 90rpx;
    margin: 24rpx;
    text-align: center;
}
.lm {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.u6 {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.d8p,
.u6 {
    background-color: #fff;
}
.d8p {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.d8q {
    width: 340rpx;
}
.a4- {
    height: 138rpx;
}
.d8r {
    background-color: #fff;
    max-height: 794rpx;
    padding: 0 32rpx 40rpx;
    width: 580rpx;
}
.d8r .blx {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 126rpx;
    text-align: center;
}
.d8r .b54 {
    color: #58595b;
    font-size: 28rpx;
    height: 500rpx;
    line-height: 40rpx;
    overflow: scroll;
    white-space: pre-line;
}
.d8r .b_r {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    line-height: 90rpx;
    margin-top: 40rpx;
    text-align: center;
}
</style>
