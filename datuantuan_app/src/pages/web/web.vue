<template>
    <view>
        <r style="display: contents">
            <web-view @error="handleWebViewError" @message="handleMessage" :src="src" v-if="src"></web-view>
        </r>
    </view>
</template>

<script>
var e = require('../../@babel/runtime/w');
var t = require('../../@babel/runtime/y');
var r = require('../../c');
require('../../n/bh/a');
var s = require('../$/a5');
var a = ['src'];
var i = ['ktt_supply_chain_recommend', 'ktt_point_manage'];
(0, s.p)({
    pageProperties: {
        page_sn: '',
        page_name: ''
    },
    mixins: [r.hf],
    withTicket: true,
    data: {
        src: ''
    },
    shareUrl: '',
    onLoad(s) {
        (0, r.g2)();
        this.query = s;
        var i;
        var { src: h } = s;
        var _ = t(s, a);
        this.query.xcx_version = r.aI.version;
        if (/^https?:\/\/mp\.weixin\.qq\.com/.test(h)) {
            i = h;
            this.setData({
                src: i
            });
        } else {
            var { refer_page_sn: n = '', refer_page_name: l = '', refer_page_id: g = '' } = _;
            this.$nextPageRefer = {
                refer_page_sn: n,
                refer_page_name: l,
                refer_page_id: g
            };
            i = (0, r.kh)({
                url: h,
                params: e(
                    e({}, _),
                    {},
                    {
                        xcx_version: r.aI.version
                    }
                )
            });
        }
        if (this.query.set_share) {
            this.setShare(i);
        } else {
            this.checkShare(i);
        }
        var o = /^https?:\/\//.test(i);
        this.setData({
            src: (0, r.g_)(o ? i : (0, r.c6)() + '/' + i)
        });
    },
    handleWebViewError(e) {
        this.$error({
            e: e,
            msg: 'web-view load error'
        });
    },
    setShare(t) {
        (0, r.g4)();
        var { share_title: s, share_img: a, share_src: i } = this.query;
        this.shareinfo = {
            title: s || '',
            imageUrl: a || '',
            path: r.L.web,
            params: e(
                e(e({}, this.k()), this.query),
                {},
                {
                    src: i || t,
                    scene_user_no: ''
                }
            )
        };
        this.hasSetShare = true;
    },
    checkShare(e) {
        var t = (0, r.bB)(e);
        'ktt_learning_center' === t.ktt_alias
            ? ((0, r.g4)(), (this.shareTitle = '团团课堂精选教学，当团长更省心'), (this.shareImg = (0, r.u)('wx/bfaa')))
            : 'ktt_chain_create_guide' === t.ktt_alias
            ? ((0, r.g4)(), (this.shareTitle = '一看就懂的开团攻略，点击领取👇🏻👇🏻👇🏻'), (this.shareImg = (0, r.u)('wx/0df9')))
            : 'ktt_help_sell' === t.ktt_alias
            ? ((0, r.g4)(), (this.shareTitle = '一看就懂的帮卖攻略，点击领取👇🏻👇🏻👇🏻'), (this.shareImg = (0, r.u)('wx/060b')))
            : 'ktt_express_teach' === t.ktt_alias
            ? ((0, r.g4)(), (this.shareTitle = '一看就懂的物流方式讲解，点击领取👇🏻👇🏻👇🏻'), (this.shareImg = (0, r.u)('wx/7bd9')))
            : 'ktt_sign_activity_guide' === t.ktt_alias
            ? ((0, r.g4)(), (this.shareTitle = '快速统计，高效收单。一看即懂的报名团购讲解~'), (this.shareImg = (0, r.u)('wx/e84c')))
            : 'ktt_red_packet_promote' === t.ktt_alias
            ? ((0, r.g4)(), (this.shareTitle = '超好用的红包功能，快速吸粉、订单翻倍！'), (this.shareImg = (0, r.u)('wx/8a4f')))
            : 'ktt_input_coupon_guide' === t.ktt_alias
            ? ((0, r.g4)(), (this.shareTitle = '微信聊天中一键发团、发券，快团团输入法重磅来袭！'), (this.shareImg = (0, r.u)('wx/63c8')))
            : 'ktt_congress_captain_course_detail' === t.ktt_alias && 1 == +t.type
            ? ((0, r.g4)(), (this.shareTitle = '新手团长必修课程，从入门到进阶，玩转快团团赚取海量佣金'), (this.shareImg = (0, r.u)('wx/49e2')))
            : i.indexOf(t.ktt_alias) > -1 && (0, r.g4)();
    },
    onShareAppMessage(t) {
        var { webViewUrl: s } = t;
        var a =
            this.hasSetShare && this.shareinfo
                ? this.shareinfo
                : {
                      title: this.shareTitle,
                      imageUrl: this.shareImg,
                      path: r.L.web,
                      params: e(
                          e({}, this.k()),
                          {},
                          {
                              src: this.shareUrl || s
                          }
                      )
                  };
        return r.gk.call(
            this,
            {},
            {
                shareinfo: a
            }
        );
    },
    handleMessage(t) {
        var s = (0, r.k)(t, 'detail.data') || [];
        var a = s.find((e) => 'share' === e.message_type);
        try {
            var i = s
                .filter(function (e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    return 'latest' === e.message_order;
                })
                .reverse()
                .find((e) => 'share' === e.message_type);
            if (i) {
                a = i;
            }
        } catch (t) {
            console.log('CatchClause', t);
            console.log('CatchClause', t);
            this.$error({
                msg: 'message_order error',
                e: t
            });
        }
        if (a && a.share_info) {
            var { title: h, thumbnail: _, scene: n, url: l } = a.share_info;
            this.shareTitle = h;
            this.shareImg = _;
            this.shareUrl = l;
            if (n && 85 === n) {
                var { isOn: g } = a.share_info;
                g
                    ? ((this.hasSetShare = true),
                      (this.shareinfo = {
                          title: h || '团长喊你兑换超值奖品，积分兑好物好券享不停',
                          imageUrl: _ || (0, r.u)('wx/815d'),
                          path: r.L.web,
                          params: e(
                              e(e({}, this.k()), this.query),
                              {},
                              {
                                  src: 'wdrpplbr.html',
                                  ktt_alias: 'ktt_point_mall',
                                  owner_user_no: this.$getCurrentProxyUserNo() || (0, r.ae)(),
                                  scene_user_no: ''
                              }
                          )
                      }))
                    : (0, r.g2)();
            }
        }
    }
});
</script>
<style></style>
