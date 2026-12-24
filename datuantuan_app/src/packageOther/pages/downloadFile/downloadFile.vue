<template>
    <view>
        <r style="display: contents">
            <el usePlace title=""></el>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
require('../../../n/bh/a');
(0, e.f_)({
    pageProperties: {
        page_sn: 0,
        page_name: ''
    },
    initProperties: {
        fileUrl: '',
        fileName: ''
    },
    methods: {
        onLoad: (0, e._)(function () {
            var that = this;
            var { file_url: a, file_name: n } = that.$query;
            if (a) {
                that.fileUrl = a;
                that.fileName = n;
                var l = {
                    url: a
                };
                if (n) {
                    l.filePath = uni.env.USER_DATA_PATH + '/' + n;
                }
                return (0, e.f)(
                    (0, e.eF)(l).catch(() => {
                        that.$showToast({
                            title: '下载文件失败',
                            icon: 'none'
                        });
                    }),
                    function (a) {
                        var l = n ? (null == a ? void 0 : a.filePath) : null == a ? void 0 : a.tempFilePath;
                        l
                            ? e.w.openDocument({
                                  filePath: l,
                                  showMenu: true,
                                  success: () => {
                                      that.$addNextShowCallback(() => (0, e.dy)());
                                  }
                              })
                            : (0, e.an)();
                    }
                );
            }
            (0, e.an)();
        })
    }
});
</script>
<style></style>
