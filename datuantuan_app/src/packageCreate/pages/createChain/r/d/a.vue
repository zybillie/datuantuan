<template>
    <view>
        <v class="d24 dy-" v-for="(item, index) in signUpCustomInfoVos" :key="index">
            <v class="d25">
                <label class="d26">
                    <text class="ll">*</text>
                    <text>{{ index + 1 }}.</text>
                    <block v-if="item.type === SIGN_UP_INFO_TYPE.RADIO">(单选)</block>
                    <block v-else-if="item.type === SIGN_UP_INFO_TYPE.MUL_RADIO">(多选)</block>
                    <input
                        @blur="handleStandardBlur"
                        @input="L"
                        class="d27"
                        :data-maxlength="20"
                        :data-path="'signUpCustomInfoVos[' + index + '].name'"
                        placeholder="请填写标题"
                        :value="item.name"
                    />
                    <v class="c5h"></v>
                </label>
                <v :class="'d29 ' + (item.type === SIGN_UP_INFO_TYPE.THUMB || item.type === SIGN_UP_INFO_TYPE.AUDIO ? 'd2_' : '')">
                    <v class="d3c" v-if="item.type === SIGN_UP_INFO_TYPE.TEXT">
                        <l0 class="d27 d28" :disabled="true" placeholder="请输入"></l0>
                    </v>
                    <v class="d3c" v-else-if="item.type === SIGN_UP_INFO_TYPE.DATE">
                        <l0 class="d27 d28" :disabled="true" placeholder="请选择日期"></l0>
                        <v class="d3g"></v>
                    </v>
                    <v class="d3c" v-else-if="item.type === SIGN_UP_INFO_TYPE.POSITION">
                        <l0 class="d27 d28" :disabled="true" placeholder="点击获取定位"></l0>
                        <v class="d3h"></v>
                    </v>
                    <v class="b4w" v-else-if="item.type === SIGN_UP_INFO_TYPE.THUMB">
                        <ee :canEdit="false" :galleryUrl="[]" :hideAddBtn="false" :itemHeight="212" :itemWidth="212"></ee>
                    </v>
                    <v class="d2-" v-else-if="item.type === SIGN_UP_INFO_TYPE.AUDIO">
                        <v class="d3a"></v>
                        <v class="d3b">点击开始录制</v>
                    </v>
                    <block v-else-if="item.type === SIGN_UP_INFO_TYPE.RADIO || item.type === SIGN_UP_INFO_TYPE.MUL_RADIO">
                        <v class="d3c d3e" v-for="(optionItem, optionIndex) in item.optionList" :key="optionIndex">
                            <m disabled :select="false" v-if="item.type === SIGN_UP_INFO_TYPE.RADIO"></m>

                            <v class="d3d" v-else></v>

                            <v class="d3f">
                                <l0
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    class="d27 d28"
                                    :data-path="'signUpCustomInfoVos[' + index + '].optionList[' + optionIndex + ']'"
                                    placeholder="请输入选项内容"
                                    :value="optionItem"
                                ></l0>
                                <v
                                    @tap.native="positionDelete"
                                    class="dyo"
                                    :data-index="optionIndex"
                                    :data-path="'signUpCustomInfoVos[' + index + '].optionList'"
                                    v-if="item.optionList.length > 2"
                                ></v>
                            </v>
                        </v>
                        <v
                            @tap.native="handleAddSignUpOption"
                            class="d3c d3i"
                            :data-index="index"
                            v-if="(item.type === SIGN_UP_INFO_TYPE.RADIO || item.type === SIGN_UP_INFO_TYPE.MUL_RADIO) && item.optionList.length < $gray.signUpOptionLimit"
                        >
                            添加选项
                        </v>
                    </block>
                </v>
            </v>

            <v class="d3j dot">
                <v class="d1l">
                    <v @tap.native="setDataBooleanChange" class="dyu" :data-path="'signUpCustomInfoVos[' + index + '].required'">
                        <m :select="item.required"></m>
                        <text class="dyw">必填</text>
                    </v>
                    <v @tap.native="setDataBooleanChange" class="dyu" :data-path="'signUpCustomInfoVos[' + index + '].hide'" v-if="!isCoronaGroup">
                        <m class="dyv" :select="!item.hide"></m>
                        <text class="dyw">公开</text>
                    </v>
                </v>
                <v class="dym">
                    <v @tap.native="positionMoveUp" :class="'dyq ' + (index === 0 ? 'ab' : '')" :data-index="index" data-path="signUpCustomInfoVos">上移</v>
                    <v @tap.native="positionMoveDown" :class="'dyq ' + (index === signUpCustomInfoVos.length - 1 ? 'ab' : '')" :data-index="index" data-path="signUpCustomInfoVos">
                        下移
                    </v>
                    <v @tap.native="positionSetTop" :class="'dyq ' + (index === 0 ? 'ab' : '')" :data-index="index" data-path="signUpCustomInfoVos">置顶</v>
                    <v @tap.native="handleSignUpItemDelete" class="dyq" :data-index="index" data-path="signUpCustomInfoVos">删除</v>
                </v>
            </v>
        </v>
        <v class="dy-">
            <v class="dze dzg">
                <v class="b8-">请选择以下类型添加题目</v>
            </v>
            <v class="dys">
                <v class="dy7">
                    <v @tap.native="addSignUpType" class="item bvn" :data-type="SIGN_UP_INFO_TYPE.TEXT">
                        <v class="gp"></v>
                        <text class="j2">填写项</text>
                    </v>
                    <v @tap.native="addSignUpType" :class="'item b40 ' + (signUpThumbCount >= 10 ? 'ab' : '')" :data-type="SIGN_UP_INFO_TYPE.THUMB">
                        <v class="gp"></v>
                        <text class="j2">图片</text>
                    </v>
                    <v @tap.native="addSignUpType" :class="'item d3l ' + (hasSignUpPosition ? 'ab' : '')" :data-type="SIGN_UP_INFO_TYPE.POSITION">
                        <v class="gp"></v>
                        <text class="j2">位置</text>
                    </v>
                    <v @tap.native="addSignUpType" class="item d3m" :data-type="SIGN_UP_INFO_TYPE.RADIO">
                        <v class="gp"></v>
                        <text class="j2">单选</text>
                    </v>
                    <v @tap.native="addSignUpType" class="item d3n" :data-type="SIGN_UP_INFO_TYPE.MUL_RADIO">
                        <v class="gp"></v>
                        <text class="j2">多选</text>
                    </v>
                </v>
                <v class="dy7">
                    <v @tap.native="addSignUpType" class="item d3o" :data-type="SIGN_UP_INFO_TYPE.DATE">
                        <v class="gp"></v>
                        <text class="j2">日期</text>
                    </v>
                    <v @tap.native="addSignUpType" :class="'item d3k ' + (hasSignUpAudio ? 'ab' : '')" :data-type="SIGN_UP_INFO_TYPE.AUDIO">
                        <v class="gp"></v>
                        <text class="j2">语音</text>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<style></style>
