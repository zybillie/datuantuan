<template>
    <view>
        <v @tap.native="closeNotice" :class="'k3 ' + (chooseNoticeVisible ? 'h4' : 't6')"></v>
        <v :class="'b1t ' + (chooseNoticeVisible ? 'h4' : 't6')">
            <v class="iaq">
                选择公告贴片
                <g @tap.native="closeNotice" externalClass="bq" :src="imgUtil.getCDNImgURL('wx/7418')"></g>
            </v>
            <v class="iar">
                <hc @tap.native="editNoticeContext($event, { item })" :data-item="item" :item="item" v-for="(item, index) in billboardVolist" :key="index"></hc>
            </v>
        </v>
    </view>
</template>

<script>
import hc from '../../../../$/dr';
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var t = require('../../../../../c');
var e = require('../../../../c');
(0, t.p)({
    p: {
        chooseNoticeVisible: [2, false]
    },
    d: {
        billboardVolist: []
    },
    attached() {
        this.reqTextList();
    },
    m: {
        editNoticeContext(e) {
            var { item: i } = (0, t.g)(e);
            this.t('editNoticeContext', {
                currentEditeNotice: i
            });
            this.$click({
                page_el_sn: 6424571
            });
            this.$click({
                page_el_sn: 6424571,
                extParams: {
                    billboard_id: i.billboardId
                }
            });
        },
        reqTextList() {
            (0, t.b)({
                url: '/api/ktt_group/live_show/query_user_billboard_list',
                $c: true,
                $s: true,
                data: {}
            })
                .then((i) => {
                    var o = (0, t.k)(i, 'result.billboardVolist');
                    if (o) {
                        o.forEach((i, o) => {
                            var l = (0, t.k)(e.r, '' + o);
                            Object.assign(i, i.billboardInfoVo, l);
                            delete i.billboardInfoVo;
                        });
                        this.s({
                            billboardVolist: o
                        });
                    }
                })
                .catch(t.e);
        },
        closeNotice() {
            this.t('closeNotice');
        },
        showNotice() {
            this.t('showNotice');
        }
    }
});
</script>
<style>
.k3 {
    background-color: hsla(0, 0%, 69%, 0);
    bottom: 0;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
    transition: opacity 0.3s;
    z-index: 10000;
}
.k3.h4 {
    opacity: 1;
}
.k3.t6 {
    opacity: 0;
    pointer-events: none;
}
.b1t {
    background: #222;
    border-radius: 20rpx 20rpx 0 0;
    bottom: 0;
    flex: 1;
    position: absolute;
    transform: translateY(656rpx);
    transform: translateY(calc(656rpx + constant(safe-area-inset-bottom)));
    transform: translateY(calc(656rpx + env(safe-area-inset-bottom)));
    transition: opacity 0.3s, transform 0.3s;
    width: 100%;
    z-index: 10001;
}
.b1t .iaq {
    border-bottom: 1rpx solid hsla(0, 0%, 100%, 0.06);
    color: #fff;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 78rpx;
    text-align: center;
}
.b1t .iaq .bq {
    float: right;
    height: 40rpx;
    position: absolute;
    right: 32rpx;
    top: 20rpx;
    width: 40rpx;
}
.b1t .iar {
    color: #fff;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    font-size: 18rpx;
    height: 600rpx;
    justify-content: space-between;
    padding: 30rpx 48rpx calc(34rpx + env(safe-area-inset-bottom));
    width: 750rpx;
}
.b1t.t6 {
    opacity: 0;
    transform: translateY(780rpx);
    transform: translateY(calc(780rpx + constant(safe-area-inset-bottom)));
    transform: translateY(calc(780rpx + env(safe-area-inset-bottom)));
}
.b1t.h4 {
    transform: translateY(0);
}
</style>
