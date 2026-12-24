<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="hee">
                <v class="cj">输入商品识别码</v>
                <v class="eml">基于商品真实数量上传对应的正确SN码，一物一码，发货商品需对应</v>
                <scroll-view scrollY class="hef">
                    <block v-for="(item, index) in subSnList" :key="index">
                        <v class="bvw" v-for="(snItem, idx) in item.snList" :key="idx">
                            <v class="a9s">
                                <v class="heg">商品{{ item.count + idx + 1 }}</v>
                                <v class="boe">{{ item.goodsName }}</v>
                            </v>

                            <input
                                @blur="handleStandardBlur"
                                @input="L"
                                class="heh"
                                :data-path="'subSnList[' + index + '].snList[' + idx + ']'"
                                placeholder="请输入SN码"
                                placeholderClass="aam"
                                type="text"
                                :value="snItem"
                            />
                        </v>
                    </block>
                </scroll-view>
                <v @tap.native="handleSubmit" class="lf">提交</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../b4/e/a';
import a from '../../../bv/e';
var r = require('../../../../@babel/runtime/w');
var s = require('../../../../c');
(0, s.p)({
    b: [s.s],
    p: {
        parentOrderSn: [0, ''],
        subDroneOrderList: [
            4,
            [],
            function (s) {
                if (null == s ? void 0 : s.length) {
                    var e = 0;
                    this.s({
                        subSnList: s.map((s) => {
                            var { validGoodsNumber: t = 0 } = s;
                            var n = r(
                                r({}, s),
                                {},
                                {
                                    snList: new Array(t).fill(''),
                                    count: e
                                }
                            );
                            e += t;
                            return n;
                        })
                    });
                }
            }
        ]
    },
    d: {
        subSnList: []
    },
    m: {
        close() {
            this.t('close');
        },
        handleSubmit: (0, s.bM)(
            (0, s._)(function () {
                var that = this;
                var { subSnList: e, parentOrderSn: t } = that;
                var n = new s.bN();
                (e || []).forEach((r) => {
                    var { snList: s, count: e } = r;
                    (s || []).forEach((r, s) => {
                        n.add('required', r, '请输入商品' + (e + s + 1) + 'SN码');
                    });
                });
                var i = n.validate();
                if (!i) {
                    return (0, s.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_order/business/modify/upload_drone_order_sn',
                                $c: true,
                                data: {
                                    parent_order_sn: t,
                                    order_list: (e || []).map((r) => ({
                                        order_sn: r.subOrderSn,
                                        sn_list: r.snList
                                    }))
                                }
                            })
                            .catch(s.e),
                        function (s) {
                            if (null == s ? void 0 : s.success) {
                                that.$showToast({
                                    title: '提交成功'
                                });
                                that.t('success');
                                that.close();
                            }
                        }
                    );
                }
                that.$showToast({
                    title: i
                });
            })
        )
    }
});
</script>
<style></style>
