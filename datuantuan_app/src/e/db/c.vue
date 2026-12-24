<template>
    <view>
        <c useDefaultBg @close="closeDialog" closeType="inner" exClsCloseIconStyle="g0" :showClose="!isModal">
            <a mode="aspectFill" src="wx/beea" vClass="apx"></a>
            <v :class="'t ' + ($appData.isAndroid ? 'apy' : '')">{{ isSync ? '' : text || '登录后可体验更多功能' }}</v>
            <v class="apw">
                <button @chooseavatar="rv" @tap="rw" class="apz" openType="chooseAvatar">
                    <a mode="aspectFill" :src="avatarUrl || 'https://promotion.pddpic.com/promo/ktt/wx/f538.png.slim.png'" vClass="h"></a>
                    <a src="wx/5bc9" vClass="u3"></a>
                </button>
                <v class="ap0">
                    <v class="lj">昵称</v>
                    <input @focus="rx" @input="ry" class="y4" cursorSpacing="160" placeholder="请输入昵称" placeholderClass="ap1" type="nickname" :value="nickName" />
                    <a mode="aspectFill" src="wx/1244" vClass="ap2" v-if="!isEdit && nickName"></a>
                </v>
                <v class="ap3">
                    <v class="d4">建议使用微信头像和昵称，便于订单发货和售后沟通</v>
                </v>
                <b9 @tap.native="confirm" exClsButtonClass="btn" :text="isSync ? '确定使用' : '立即登录'"></b9>
            </v>
        </c>
        <i
            overDialog
            wxModal
            @cancel="rz"
            @confirm="submit"
            cancelText="去修改"
            :confirmText="isSync ? '确认使用' : '确认登录'"
            content="确认使用微信头像和昵称哦，避免影响发货和售后沟通～"
            :show="showConfirm"
        >
            <v class="ap4">
                <a :src="avatarUrl" vClass="h"></a>
                <v class="d4">{{ nickName }}</v>
            </v>
        </i>
    </view>
</template>

<script>
import c from '../b4/e/a';
import b9 from '../b4/b/a';
import __wtu_imp_i from '../cl/b';
import __wtu_imp_a from '../bv/e';
var a = require('../../@babel/runtime/w');
var t = require('../../c');
var i = {
    url: '/api/apollo/weapp/update/profile',
    $e: true
};
var e = {
    url: '/api/ktt_gateway/user/sync_profile',
    $e: true,
    $s: true
};
var s = (0, t._)(function (s) {
    if (void 0 === s) {
        s = {};
    }
    s.avatar = s.avatarUrl;
    s.nickname = s.nickName;
    if (s.avatarUrl || s.nickName) {
        return (0, t.f)(
            (0, t.b)(
                a(
                    a({}, i),
                    {},
                    {
                        data: a({}, s)
                    }
                )
            ).catch((a) => {
                throw a;
            }),
            function () {
                return (0, t.f)(
                    (0, t.b)(
                        a(
                            a({}, e),
                            {},
                            {
                                data: {
                                    wxInfo: a({}, s)
                                }
                            }
                        )
                    ).catch((a) => {
                        throw a;
                    }),
                    function () {
                        (0, t.eB)().catch(t.e);
                    }
                );
            }
        );
    }
    (0, t.aJ)({
        name: 'updateUserData',
        msg: 'updateUserData info',
        data: a({}, s)
    });
});
var r = {
    isModal: {
        type: Boolean,
        value: false
    },
    text: {
        type: String,
        value: ''
    },
    scene: {
        type: String,
        value: 'unknow'
    },
    title: {
        type: String,
        value: '登录后可体验更多功能'
    }
};
var n = {
    attached() {
        this.$impr({
            page_el_sn: 2834173
        });
        this.$info({
            msg: 'profileDialog show',
            data: this._fk()
        });
    }
};
var o = {
    closeDialog() {
        this.isModal ||
            (this.$emit('close'),
            this.$info({
                msg: 'profileDialog close',
                data: this._fk()
            }));
    },
    handleSuccess(a) {
        this.$info({
            msg: 'profileDialog handleSuccess',
            data: this._fk(a)
        });
        this.$click({
            page_el_sn: 2834174
        });
        this.$emit('success');
    },
    handleFail(a) {
        this.$error({
            msg: 'profileDialog handleFail',
            data: this._fk(a)
        });
        this.$click({
            page_el_sn: 2834175
        });
        this.$emit('fail', {
            detail: {
                isModal: this.isModal
            }
        });
    },
    submit() {
        this.lockFunc || ((this._submit = this._submit.bind(this)), (this.lockFunc = (0, t.bM)(this._submit)));
        this.lockFunc();
    },
    _fk(a) {
        return {
            scene: this.scene,
            type: this.type,
            data: a || {}
        };
    }
};
(0, t.p)({
    b: [
        (0, t.b$)({
            p: r,
            lifetimes: n,
            d: {
                lockFunc: void 0
            },
            m: o
        })
    ],
    d: {
        type: 'pick',
        avatarUrl: '',
        nickName: '',
        isEdit: false,
        isSync: true,
        showConfirm: false
    },
    avatarChanged: false,
    lifetimes: {
        attached() {
            if (['personCenterSync', 'orderDetailSync'].indexOf(this.scene) > -1) {
                var { avatar: a, nickName: i } = (0, t.c7)();
                this.s({
                    avatarUrl: a,
                    nickName: i
                });
            }
        }
    },
    m: {
        rv(a) {
            var { avatarUrl: i } = (0, t.g)(a);
            this.s({
                avatarUrl: i
            });
            this.avatarChanged = true;
        },
        rw() {
            this.$showToast({
                title: '请选择"用微信头像"',
                duration: 2000
            });
        },
        rx() {
            this.s({
                isEdit: true
            });
            this.$showToast({
                title: '请选择键盘上方的"用微信昵称"',
                duration: 2000
            });
        },
        ry(a) {
            var { value: i } = (0, t.g)(a);
            this.s({
                nickName: i
            });
        },
        confirm() {
            var { nickName: a, avatarUrl: t } = this;
            if (t) {
                if (null == a ? void 0 : a.trim()) {
                    this.s({
                        showConfirm: true
                    });
                } else {
                    this.$showToast({
                        title: '请填写昵称'
                    });
                }
            } else {
                this.$showToast({
                    title: '请选择头像上传'
                });
            }
        },
        rz() {
            this.s({
                showConfirm: false
            });
        },
        _submit: (0, t._)(function () {
            var a = false;
            var that = this;
            var { nickName: e, avatarUrl: r, isSync: n } = that;
            var o = r;
            return (0, t.d)(
                function () {
                    if (that.avatarChanged) {
                        return (0, t.f)(
                            (0, t.at)({
                                filePath: r
                            }).catch(t.e),
                            function (t) {
                                var { url: e } = t || {};
                                if (!e) {
                                    that.$showToast({
                                        title: '头像上传失败，请重试'
                                    });
                                    that.handleFail({
                                        e: 'upload pick avatar error'
                                    });
                                    return void (a = true);
                                }
                                o = e;
                            }
                        );
                    }
                },
                function (t) {
                    if (a) {
                        return t;
                    }
                    var r = {
                        nickName: e,
                        avatarUrl: o
                    };
                    s(r)
                        .then(() => {
                            that.$showToast({
                                title: (n ? '更新' : '登录') + '成功'
                            });
                            that.handleSuccess(r);
                        })
                        .catch((a) => {
                            if (a.errorMsg) {
                                that.$showToast({
                                    title: a.errorMsg
                                });
                            }
                            that.handleFail({
                                e: a
                            });
                        });
                }
            );
        })
    }
});
</script>
<style></style>
