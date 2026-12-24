<template>
    <view>
        <r style="display: contents">
            <el usePlace title="投诉与建议"></el>
            <v class="help-seller-batch-apply-report">
                <v class="ciu">
                    <v class="bs7">
                        <v>投诉类型</v>
                        <picker @change="onChangeReportType" :range="REPORT_TYPE" rangeKey="name" :value="selectedReportIndex">
                            <v class="eti">
                                {{ REPORT_TYPE[selectedReportIndex].name }}
                                <v class="d"></v>
                            </v>
                        </picker>
                    </v>
                </v>
                <v class="ciu">
                    <v class="bs7">
                        <v>
                            图片证据
                            <text>请添加你是群主与对方滥发广告的截图证据</text>
                        </v>
                        <v></v>
                    </v>
                    <v class="etj">
                        <ee
                            useDefaultUpload
                            @onGalleryUrlChange="handleGalleryUrlChange"
                            :galleryUrl="imageUrls"
                            :grap="24"
                            imgClass="doe"
                            itemClass="img-item-class"
                            :itemBorderRadius="8"
                            :itemHeight="212"
                            :itemWidth="212"
                        ></ee>
                    </v>
                </v>
                <v class="ciu">
                    <v class="bs7">
                        <v>投诉内容</v>
                        <v></v>
                    </v>
                    <v class="etk">
                        <textarea
                            autoHeight
                            disableDefaultPadding
                            @input="handleTextareaInput"
                            :maxlength="maxDescribeCount"
                            placeholder="请输入投诉内容描述"
                            :value="describe"
                        ></textarea>
                        <text class="etl">{{ describe.length }}/{{ maxDescribeCount }}</text>
                    </v>
                </v>
            </v>
            <t :deltaHeight="138"></t>
            <v class="s-">
                <v @tap.native="submit" class="awb">提交</v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var s = require('../../$/a5');
var i = require('../../c');
var r = [
    {
        name: '在我的团长群滥发广告',
        value: 6
    },
    {
        name: '在我的顾客群滥发广告',
        value: 7
    }
];
var a = {
    6040001: '投诉次数超出限制',
    5000001: '无法找到对应的团',
    40003: '错误的请求参数'
};
(0, s.p)({
    pageProperties: i.ay,
    data: {
        REPORT_TYPE: r,
        selectedReportIndex: 0,
        imageUrls: [],
        describe: '',
        maxDescribeCount: 300
    },
    onChangeReportType(e) {
        var { value: s } = (0, t.g)(e);
        this.setData({
            selectedReportIndex: s
        });
    },
    handleGalleryUrlChange(e) {
        var { galleryUrl: s } = (0, t.g)(e);
        this.setData({
            imageUrls: s
        });
    },
    handleTextareaInput(e) {
        var s = (0, t.g)(e, 'value') || '';
        this.setData({
            describe: s
        });
    },
    submit: (0, t.bX)(
        (0, t._)(function () {
            var that = this;
            if (!that.isSubmitSuccessed) {
                var { describe: i, selectedReportIndex: u, imageUrls: l } = that;
                if (l.length <= 0)
                    that.$showToast({
                        title: '未添加图片证据，请完善后重新提交'
                    });
                else if (i) {
                    if (i.length < 15) {
                        that.$showToast({
                            title: '您的投诉内容描述不足15字，请完善后重新提交'
                        });
                    } else {
                        if (!(i.length > 300)) {
                            return (0, t.G)(
                                (0, t.o)(
                                    function () {
                                        return (0, t.f)(
                                            (function (s) {
                                                if (void 0 === s) {
                                                    s = {};
                                                }
                                                return (0, t.b)(
                                                    e(
                                                        e(
                                                            {
                                                                url: '/api/ktt/safe/complaint/create'
                                                            },
                                                            s
                                                        ),
                                                        {},
                                                        {
                                                            $e: true,
                                                            $c: true
                                                        }
                                                    )
                                                );
                                            })({
                                                data: {
                                                    user_no: that.$query.user_no,
                                                    type: r[u].value,
                                                    content: i,
                                                    img_urls: l.map((e) => e.url)
                                                }
                                            }),
                                            function (e) {
                                                if (e && 0 === e.status) {
                                                    that.submitSuccess();
                                                }
                                            }
                                        );
                                    },
                                    function (e) {
                                        var { errorMsg: t, errorCode: i } = e;
                                        if (6040001 === i) {
                                            that.submitSuccess();
                                        } else {
                                            that.$showToast({
                                                title: t || a[i] || '系统错误'
                                            });
                                        }
                                    }
                                )
                            );
                        }
                        that.$showToast({
                            title: '您的投诉内容描述超过300字，请修改后重新提交'
                        });
                    }
                } else {
                    that.$showToast({
                        title: '请输入投诉内容描述'
                    });
                }
            }
        }),
        300
    ),
    submitSuccess() {
        this.isSubmitSuccessed ||
            ((this.isSubmitSuccessed = true),
            this.$showToast({
                title: '提交成功，正在返回...'
            }),
            (this.timer = setTimeout(() => {
                (0, t.dy)();
            }, 2000)));
    },
    onUnload() {
        if (this.timer) {
            clearTimeout(this.timer);
        }
    }
});
</script>
<style>
.ciu {
    background-color: #fff;
    margin-bottom: 24rpx;
    padding: 34rpx 32rpx;
    width: 100%;
}
.bs7 {
    align-items: flex-start;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
}
.bs7 text {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-left: 8rpx;
}
.eti {
    color: #58595b;
    font-size: 30rpx;
}
.etj,
.etk {
    margin-top: 24rpx;
}
.etk {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 12rpx;
    min-height: 204rpx;
    padding: 24rpx;
    position: relative;
}
.etk > textarea {
    font-size: 28rpx;
    line-height: 40rpx;
    margin-bottom: 40rpx;
    min-height: 120rpx;
    width: 100%;
}
.etk .etl {
    bottom: 16rpx;
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 34rpx;
    position: absolute;
    right: 24rpx;
}
.s- {
    background-color: #fff;
    bottom: 0;
    position: fixed;
    width: 100%;
}
.s- .awb {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: 24rpx;
    text-align: center;
    width: 702rpx;
}
</style>
