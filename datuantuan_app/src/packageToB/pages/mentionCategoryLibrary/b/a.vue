<template>
    <view>
        <i @cancel="close" @confirm="deleteCategory" cancelClass="u6" cancelText="取消" confirmText="确定" modalOptsClass="ajk" wrapClass="h3f">
            <v class="t">{{ '个人主页' }}</v>
            <v class="dl">{{ desc }}</v>
        </i>
    </view>
</template>

<script>
import i from '../../../../e/cl/b';
import a from '../../../../e/bv/e';
export default {
    components: {
        i,
        a
    },
    data() {
        return {};
    },
    props: {
        categoryId: {
            type: String,
            default: ''
        },
        categoryName: {
            type: String,
            default: ''
        },
        title: {
            type: String,
            default: ''
        },
        desc: {
            type: String,
            default: ''
        }
    },
    methods: {
        close() {
            this.$emit('close');
        },
        deleteCategory() {
            var { categoryId: e } = this;
            this.$emit('onDelete', {
                detail: {
                    value: e
                }
            });
        }
    },
    created: function () {}
};
</script>
<style>
.h3f {
    text-align: center;
}
.h3f .t {
    color: #151516;
    font-size: 34rpx;
}
.h3f .dl {
    color: #9c9c9c;
    font-size: 30rpx;
    margin-top: 20rpx;
}
.u6 {
    border-right-color: #f0f0f0 !important;
    font-weight: 400 !important;
}
.ajk {
    border-color: #f0f0f0 !important;
}
</style>
