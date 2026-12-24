<template>
    <view>
        <i @cancel="close" @confirm="addCategory" cancelClass="u6" cancelText="取消" confirmText="确认" modalOptsClass="ajk" wrapClass="fd8">
            <v class="eet">{{ categoryId ? '修改分类' : '添加新分类' }}</v>
            <v class="fd9">
                <input @input="changeCategory" class="j2" :focus="focus" maxlength="30" placeholder="请输入分类名称" placeholderClass="c" :value="categoryNameClone" />
                <v @tap.native.stop.prevent="handleInputClear" class="bq" v-if="categoryNameClone"></v>
                <v class="dl">
                    {{ categoryName.length }}
                    <text class="gn">/10</text>
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../../e/cl/b';
import a from '../../../e/bv/e';
var e = require('../../$/az');
var t = require('../../../c');
require('../../../n/bh/a');
export default {
    components: {
        i,
        a
    },
    data() {
        return {
            focus: true,
            categoryNameClone: ''
        };
    },
    props: {
        categoryId: {
            type: String,
            default: ''
        },
        categoryName: {
            type: String,
            default: ''
        }
    },
    methods: {
        close() {
            this.$emit('close');
        },
        changeCategory(t) {
            for (var a = t.detail.value || ''; a.length > 10; ) {
                var r = (0, e.g)(a, 10);
                a = (0, e.g)(a, r.length - 1).join('');
            }
            this.setData({
                categoryNameClone: a
            });
        },
        addCategory() {
            var { categoryNameClone: e, categoryId: a } = this;
            if (e) {
                if (e.length > 10) {
                    (0, t.h)({
                        title: '分类名称不能大于10个字',
                        icon: 'none'
                    });
                } else {
                    a
                        ? this.$emit('edit', {
                              detail: {
                                  categoryId: a,
                                  categoryName: e
                              }
                          })
                        : this.$emit('add', {
                              detail: {
                                  value: e
                              }
                          });
                }
            } else {
                (0, t.h)({
                    title: '请填写分类名称',
                    icon: 'none'
                });
            }
        },
        handleInputClear() {
            this.setData({
                categoryNameClone: '',
                focus: false
            });
        }
    },
    created: function () {},
    watch: {
        categoryName: {
            handler: function (newVal, oldVal) {
                this.categoryNameClone = newVal;
            },

            immediate: true
        }
    }
};
</script>
<style>
.fd8 {
    text-align: center;
}
.fd8 .eet {
    color: #151516;
    font-size: 34rpx;
    line-height: 34rpx;
}
.fd9 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    display: flex;
    height: 82rpx;
    justify-content: space-between;
    margin: 36rpx auto 0;
    width: 500rpx;
}
.fd9 .j2 {
    color: #58595b;
    text-align: left;
    width: 410rpx;
}
.fd9 .dl,
.fd9 .j2 {
    font-size: 30rpx;
    font-weight: 400;
    height: 82rpx;
    line-height: 82rpx;
}
.fd9 .dl {
    color: #151516;
}
.fd9 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/efb9.png.slim.png');
    background-position: 0;
    background-repeat: no-repeat;
    background-size: 40rpx 40rpx;
    height: 80rpx;
    width: 56rpx;
}
.fd9 .c,
.fd9 .gn {
    color: #9c9c9c;
}
.u6 {
    border-right-color: #f0f0f0 !important;
    font-weight: 400 !important;
}
.ajk {
    border-color: #f0f0f0 !important;
}
</style>
