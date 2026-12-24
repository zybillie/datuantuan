<template>
    <view>
        <i highlightBtn showClose wxModal contentClass="apo" id="replyModal" wrapClass="apn">
            <v class="app">回复晒单评价</v>
            <v :class="'apq ' + (awardCouponYuan ? 'apr' : '')">
                <textarea
                    disableDefaultPadding
                    @blur="fj"
                    @input="fj"
                    class="aps"
                    :maxlength="MAX_REPLY_NUM"
                    placeholder="请输入"
                    placeholderClass="apt"
                    placeholderStyle="color: #9c9c9c"
                    :value="replyInputVal"
                ></textarea>
                <v class="apu">{{ replyInputVal.length }}/{{ MAX_REPLY_NUM }}</v>
            </v>
            <v @tap.native="toggleCouponSelect" class="apk" v-if="showAwardSelectorInReplyModal && awardCouponYuan">
                <m :select="couponSelected"></m>
                <v class="apl">
                    同时发放
                    <text class="g5">{{ awardCouponYuan }}元无门槛红包</text>
                    奖励
                </v>
            </v>
        </i>
    </view>
</template>

<style></style>
