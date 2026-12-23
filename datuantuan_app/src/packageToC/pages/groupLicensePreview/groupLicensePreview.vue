<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="isPersonal ? '个人店铺声明' : '资质证件'"></el>
            <v class="dov">
                <block v-if="certifiedType">
                    <block v-if="isPersonal">
                        <v class="b9t">
                            <e useNew log="10343932">
                                根据《电子商务法》规定，个人销售自产农副产品、家庭手工业产品，个人利用自已的技能从事依法无须取得许可的便民劳务活动和零星小额交易活动，依法不需要办理市场主体登记。
                            </e>
                        </v>
                        <v class="g1x">
                            <v class="g1y">团长姓名</v>
                            <v class="g1z">{{ captainName }}</v>
                        </v>
                        <v class="g1x">
                            <v class="g1y">联系方式</v>
                            <v class="g1z">{{ captainPhone }}</v>
                        </v>
                        <v class="g1x">
                            <v class="g1y">经营地址</v>
                            <v class="g1z">{{ businessAddress }}</v>
                        </v>
                        <v class="g1x" v-if="exemptDescList.length">
                            <v class="g1y">个人声明</v>
                            <v class="g1z">
                                <v v-for="(item, index) in exemptDescList" :key="index">{{ item }}</v>
                            </v>
                        </v>
                        <g externalClass="g1w" mode="widthFix" src="https://promotion.pddpic.com/promo/ktt/wx/1f4906.png.slim.png"></g>
                        <v class="g1v">注：以上资质信息由团长自行发布公示，团长承诺信息真实有效。如需进一步核实，请联系团长客服；如发现信息与实际不符，也可向快团团客服反馈</v>
                    </block>
                    <block v-else>
                        <v class="ait">{{ nickName }}</v>
                        <v class="a3w">团长证照信息</v>
                        <e useNew log="10332748" observerClass="ffc">根据相关法律法规要求对团长营业执照信息公示如下：</e>
                        <g noProcessUrl @tap.native="Zd" externalClass="g1w" mode="widthFix" :src="businessLicenceImgUrl"></g>
                        <v class="g1v">
                            注：以上营业执照信息来源于卖家自行申报及工商系统数据，具体以市场监管部门登记为准。经营者需确保信息真实有效，快团团也将定期核查。如与实际不符，为避免违规请联系当地市场监管部门或快团团客服更新。
                        </v>
                    </block>
                </block>
                <block v-else>
                    <block v-for="(item, index) in qualificationList" :key="index">
                        <v class="b9t" v-if="index === 0">根据国家法律规定，供货团长自主上传并公示{{ item.qualificationName }}信息如下：</v>

                        <v class="cxf" v-else>{{ item.qualificationName }}</v>

                        <g
                            noProcessUrl
                            @tap.native="handlePreviewImage($event, { index })"
                            :data-index="index"
                            externalClass="g1w"
                            mode="widthFix"
                            :src="item.privateQualificationImgUrl"
                        ></g>
                    </block>
                    <block v-if="businessLicenceImgUrl">
                        <v class="cxf">{{ businessName }}</v>
                        <g noProcessUrl @tap.native="Zd" externalClass="g1w" mode="widthFix" :src="businessLicenceImgUrl"></g>
                    </block>
                </block>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var i = require('../../$/a0');
var t = require('../../c');
(0, e.f_)({
    pageProperties: t.G,
    behaviors: [],
    initProperties: {},
    data: {
        qualificationList: [],
        nickName: '',
        businessLicenceImgUrl: '',
        businessName: '',
        isPersonal: false,
        exemptDescList: []
    },
    methods: {
        onSign() {
            var { certified_type: e } = this.$query;
            var i = parseFloat(e);
            var t = 2 === i;
            this.s({
                certifiedType: i,
                isPersonal: t
            });
            if (i) {
                if (t) {
                    this.Za();
                } else {
                    this.Zb();
                }
            } else {
                this.Zc();
            }
        },
        Za: (0, e._)(function () {
            var that = this;
            var { user_no: t } = that.$query;
            if (t) {
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/user/certification/query_individual',
                            $c: true,
                            data: {
                                owner_user_no: t
                            }
                        })
                        .catch(e.e),
                    function (e) {
                        if (null == e ? void 0 : e.result) {
                            var { certification: t } = e.result;
                            var { captainName: s, captainPhone: r, businessAddress: a, exemptDescList: n } = t || {};
                            that.s({
                                captainName: s,
                                captainPhone: r,
                                businessAddress: a,
                                exemptDescList: n
                            });
                        }
                    }
                );
            }
        }),
        Zb: (0, e._)(function () {
            var that = this;
            var { user_no: t } = that.$query;
            if (t) {
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/user/certification/query',
                            $c: true,
                            data: {
                                owner_user_no: t
                            }
                        })
                        .catch(e.e),
                    function (t) {
                        if (null == t ? void 0 : t.result) {
                            var { certification: s } = t.result;
                            var { nickName: r, businessLicenceImgUrl: a } = s || {};
                            that.s({
                                nickName: r
                            });
                            (0, e.eF)(a).then((e) => {
                                that.s({
                                    businessLicenceImgUrl: e.tempFilePath
                                });
                            });
                        }
                    }
                );
            }
        }),
        Zc: (0, e._)(function () {
            var that = this;
            var { collection_activity_no: t } = that.$query;
            if (t) {
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_group/group_query/query_owner_qualification',
                            $c: true,
                            data: {
                                activity_no: t
                            }
                        })
                        .catch(e.e),
                    function (t) {
                        if (null == t ? void 0 : t.result) {
                            var { certificationInfo: s, qualificationList: r } = t.result;
                            var { businessLicenceImgUrl: a, businessName: n } = s || {};
                            that.s({
                                businessName: n,
                                qualificationList: r
                            });
                            (0, e.eF)(a).then((e) => {
                                that.s({
                                    businessLicenceImgUrl: e.tempFilePath
                                });
                            });
                        }
                    }
                );
            }
        }),
        handlePreviewImage(t) {
            var { qualificationList: s, businessLicenceImgUrl: r } = this;
            var { index: a } = (0, e.g)(t);
            var n = s.map((e) => e.privateQualificationImgUrl);
            var { currentUrl: c, urlList: u } = (0, i.g)({
                current: n[a],
                urls: n
            });
            var o = r ? u.concat(r) : u;
            e.w.previewImage({
                current: c,
                urls: o
            });
        },
        Zd() {
            var { businessLicenceImgUrl: i } = this;
            e.w.previewImage({
                current: i,
                urls: [i]
            });
        }
    }
});
</script>
<style>
.dov {
    background: #fff;
    min-height: 100vh;
    padding: 24rpx 32rpx;
}
.dov .ait {
    font-size: 32rpx;
}
.dov .a3w,
.dov .ait {
    color: #151516;
    line-height: 1;
}
.dov .a3w {
    font-size: 28rpx;
    font-weight: 700;
    margin-top: 24rpx;
}
.dov .ffc {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    line-height: 1;
    margin-top: 24rpx;
    padding-top: 24rpx;
}
.dov .ffc,
.dov .g1v {
    color: #9c9c9c;
    font-size: 26rpx;
}
.dov .g1v {
    line-height: 38rpx;
    margin-top: 30rpx;
}
.dov .b9t {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
}
.dov .cxf {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 40rpx;
}
.dov .g1w {
    display: block;
    height: auto;
    margin-top: 24rpx;
    width: 688rpx;
}
.dov .g1x {
    align-items: flex-start;
    display: flex;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 32rpx;
}
.dov .g1x .g1y {
    color: #151516;
    flex-shrink: 0;
    font-weight: 700;
}
.dov .g1x .g1z {
    color: #58595b;
    margin-left: 32rpx;
    word-break: break-all;
}
</style>
