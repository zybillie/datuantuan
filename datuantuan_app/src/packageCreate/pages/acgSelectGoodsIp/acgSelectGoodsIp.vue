<template>
    <view>
        <r style="display: contents">
            <el usePlace title="常用角色添加"></el>
            <v class="b69">
                <v class="byr" :style="'top: ' + (kttHeader.navBarHeight - 1) + 'px'">
                    <eg
                        @onSearch="handleSearch"
                        exClsSearchClass="ar4"
                        :placeholder="tabType === TAB_TYPE.ip ? '搜索关键词' : '搜索角色组名称'"
                        placeholderStyle="color: #9C9C9C"
                        :searchValue="searchValue"
                    ></eg>
                </v>
                <s @loadMore="loadListData" :hasMore="hasMore" :loading="isLoading" noMoreText="" v-if="listData.length || hasMore">
                    <v class="dua">
                        <v class="dp0" v-for="(item, index) in listData" :key="index">
                            <v @tap.native="FQ($event, { index })" class="dp1" :data-index="index">
                                <v class="role-left">
                                    <v class="dp2">{{ item.roleGroupName }}</v>
                                    <v class="dp3">{{ item.roleNameStr }}</v>
                                </v>
                                <v class="ahu">使用</v>
                            </v>

                            <v class="cxm">
                                <v @tap.native="FR($event, { index })" class="by1" :data-index="index">修改</v>
                                <v @tap.native="FS($event, { index })" class="by1" :data-index="index">删除</v>
                            </v>
                        </v>
                    </v>
                </s>
                <v class="jr" v-if="tabType === TAB_TYPE.role">
                    <v @tap.native="FP" class="a1a">
                        <v class="ax3"></v>
                        添加常用角色组
                    </v>
                    <t></t>
                </v>
            </v>
            <v class="tt" v-if="!listData.length && !isLoading && !hasMore">
                <bw :hintText="searchValue ? '暂无搜索结果' : '暂无常用角色'" :type="searchValue ? 'search' : 'default'"></bw>
            </v>
            <t :deltaHeight="tabType === TAB_TYPE.role ? 138 : 0"></t>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var a = require('../../../@babel/runtime/w');
var t = require('../../../c');
var r = require('../../c');
class i extends t.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: a(
                {
                    url: '/api/ktt_gateway/acg/group/role_group/query_list',
                    $c: true
                },
                e
            ),
            pageNumberKey: 'page_no',
            pageSizeKey: 'page_size',
            pageSize: 20,
            key: 'roleGroupSn',
            name: 'RoleGroupModel'
        });
    }
    formatList(e) {
        var { list: t } = e || {};
        return (t || []).map((e) =>
            a(
                a({}, e),
                {},
                {
                    roleNameStr: (e.roleNameList || []).join('、')
                }
            )
        );
    }
}
var o = {
    ip: 'ip',
    role: 'role'
};
(0, t.f_)({
    pageProperties: r.k,
    behaviors: [t.Z],
    initProperties: {
        roleModel: null
    },
    data: {
        searchValue: '',
        listData: [],
        hasMore: false,
        isLoading: true,
        TAB_LIST: [
            {
                name: 'IP系列库',
                type: o.ip
            },
            {
                name: '常用角色',
                type: o.role
            }
        ],
        TAB_TYPE: o,
        tabType: o.role
    },
    methods: {
        onSign() {
            this.loadListData();
        },
        getRoleModel() {
            this.roleModel || (this.roleModel = new i());
            return this.roleModel;
        },
        getModel() {
            return this.getRoleModel();
        },
        loadListData() {
            var e = this.getModel();
            this.s({
                isLoading: true
            });
            return e
                .getNextPage()
                .then((e) => {
                    var { list: a = [], pageNumber: t, abort: r, hasMore: i } = e;
                    if (!r) {
                        var { listData: o } = this;
                        var s = 1 === t ? a : o.concat(a);
                        this.s({
                            isLoading: false,
                            listData: s,
                            hasMore: i
                        });
                    }
                })
                .catch(() => {
                    this.s({
                        isLoading: false,
                        hasMore: false
                    });
                });
        },
        handleSearch(e) {
            var { value: a } = (0, t.g)(e);
            this.getModel().reset();
            this.getModel().updateRequestParams({
                data: {
                    keyword: a
                }
            });
            this.s({
                searchValue: a
            });
            this.loadListData();
        },
        FP() {
            this.$addNextShowCallback(() => {
                this.getModel().reset();
                this.loadListData();
            });
            (0, t.O)({
                url: t.L.addSpecTemplete,
                params: {
                    is_from_acg: 1
                }
            });
        },
        FQ(e) {
            var { index: a } = (0, t.g)(e);
            var { listData: r } = this;
            var { roleNameList: i } = r[a] || {};
            this.$eventChannel.emitPromise(366, {
                roleNameList: i,
                isRole: true
            });
            (0, t.dy)();
        },
        FR(r) {
            var { index: i } = (0, t.g)(r);
            var { listData: o } = this;
            var { roleNameList: s, roleGroupSn: l, roleGroupName: n } = o[i] || {};
            this.$eventChannel.cancel(67);
            this.$eventChannel.emitPromise(67, {
                customizeSpecId: l,
                specName: n,
                specAttrs: s
            });
            this.$eventChannel.cancel(68);
            this.$eventChannel.on(68, (t) => {
                var { roleGroupName: r, roleNameList: s } = t;
                this.s(
                    e(
                        {},
                        'listData[' + i + ']',
                        a(
                            a({}, o[i]),
                            {},
                            {
                                roleGroupName: r,
                                roleNameList: s,
                                roleNameStr: (s || []).join('、')
                            }
                        )
                    )
                );
            });
            (0, t.O)({
                url: t.L.addSpecTemplete,
                params: {
                    is_from_acg: 1
                }
            });
        },
        FS: (0, t._)(function (e) {
            var that = this;
            var { index: r } = (0, t.g)(e);
            var { listData: i } = that;
            var { roleGroupSn: o, roleGroupName: s } = i[r] || {};
            return (0, t.f)(
                that.$showModal({
                    content: '确定删除「' + s + '」吗?',
                    cancelText: '取消',
                    confirmText: '确定'
                }),
                function (e) {
                    if (null == e ? void 0 : e.confirm) {
                        that.$baseRequest({
                            url: '/api/ktt_gateway/acg/group/role_group/delete',
                            $c: true,
                            data: {
                                role_group_sn: o
                            }
                        })
                            .then(() => {
                                i.splice(r, 1);
                                that.s({
                                    listData: i
                                });
                            })
                            .catch(t.e);
                    }
                }
            );
        })
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.b69 .byr {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 99;
}
.b69 .byr .tab-wrap {
    align-items: center;
    display: flex;
    width: 100%;
}
.b69 .byr .tab-wrap .tab-item {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    line-height: 1;
    width: 50%;
}
.b69 .byr .ar4 {
    padding: 16rpx 32rpx;
}
.dp0 {
    background: #fff;
    margin-bottom: 16rpx;
    padding-left: 32rpx;
    width: 100%;
}
.dp0 .dp1 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 32rpx 32rpx 32rpx 0;
}
.dp0 .dp1 .dp2 {
    color: #151517;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    white-space: nowrap;
}
.dp0 .dp1 .dp2,
.dp0 .dp1 .dp3 {
    overflow: hidden;
    text-overflow: ellipsis;
    width: 552rpx;
}
.dp0 .dp1 .dp3 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #58595b;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
    white-space: normal;
    word-break: break-all;
}
.dp0 .dp1 .ahu {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    width: 104rpx;
}
.dp0 .cxm,
.dp0 .dp1 .ahu {
    align-items: center;
    display: flex;
}
.dp0 .cxm {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx 0;
}
.dp0 .cxm .by1 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    margin-right: 16rpx;
    width: 84rpx;
}
.jr {
    background: #fff;
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 99;
}
.a1a {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 702rpx;
}
.a1a .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/92ba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    margin-right: 8rpx;
    width: 34rpx;
}
</style>
