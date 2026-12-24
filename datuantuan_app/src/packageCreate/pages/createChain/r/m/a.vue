<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="service-promise" v-if="false">
            <v class="content-list-item">
                <v class="promise-card">
                    <v class="dxu">
                        <v
                            class="dxy dx1"
                            v-if="
                                promiseTemplate.deliveryAddress.provinceName ||
                                promiseTemplate.deliveryExpress ||
                                (promiseTemplate.deliveryTimeType && promiseTemplate.deliveryTimeType !== ExpressTypeEnum.None)
                            "
                        >
                            <v class="dx0">物流配送</v>
                            <v>
                                <text class="sy dtw" v-if="promiseTemplate.deliveryTimeType && promiseTemplate.deliveryTimeType !== ExpressTypeEnum.None">
                                    下单后{{ ExpressTypeMap[promiseTemplate.deliveryTimeType] }}内发货
                                </text>
                                <text class="dtw" v-if="promiseTemplate.deliveryAddress && promiseTemplate.deliveryAddress.provinceName">
                                    {{ promiseTemplate.deliveryAddress.provinceName + promiseTemplate.deliveryAddress.cityName + promiseTemplate.deliveryAddress.districtName }}发出
                                </text>
                            </v>
                            <v v-if="promiseTemplate.deliveryExpress">发货快递: {{ promiseTemplate.deliveryExpress }}</v>
                        </v>
                        <v class="dxy dx1" v-if="promiseTemplate.afterSaleService">
                            <v class="dx0">售后标准</v>
                            <text>{{ promiseTemplate.afterSaleService }}</text>
                        </v>
                        <v class="dxy dx1" v-if="promiseTemplate.otherInfo">
                            <v class="dx0">服务详情</v>
                            <rich-text class="dx4" :nodes="tools.getPromiseRichText(promiseTemplate.otherInfo)"></rich-text>
                        </v>
                    </v>
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="image-content" v-if="false">
            <v
                :class="
                    'ao5 content-image-item ' +
                    (visibleImageContentMap[item.data].type === MediaType.DESCRIBE || visibleImageContentMap[item.data].type === MediaType.PROMISE_CARD ? 'dx3' : '') +
                    ' ' +
                    (visibleImageContentListSize.length - 1 === item.index && !(promiseTemplate.showLocationType === ShopLocationTypeEnum.Bottom) ? 'dx2' : '')
                "
            >
                <v :class="'b4t ' + (item.index === 0 && !(promiseTemplate.showLocationType === ShopLocationTypeEnum.Top) ? 'a6a' : '')" v-if="!isCoronaGroup">
                    <v class="dzo">{{ MediaTypeName[visibleImageContentMap[item.data].type] }}</v>
                    <v class="das"></v>
                    <text @tap="handleItemContentPositionChange" :class="item.index === 0 ? 'ab' : ''" :data-index="item.index" data-type="up">上移</text>
                    <text
                        @tap="handleItemContentPositionChange"
                        :class="item.index === visibleImageContentListSize.length - 1 ? 'ab' : ''"
                        :data-index="item.index"
                        data-type="down"
                    >
                        下移
                    </text>
                    <text @tap="handleItemContentPositionChange" :class="item.index === 0 ? 'ab' : ''" :data-index="item.index" data-type="top">置顶</text>
                    <text @tap="handleAddItemContent" class="a1a" :data-index="item.index">
                        {{ visibleImageContentMap[item.data].type === MediaType.PROMISE_CARD ? '修改' : '添加' }}
                    </text>
                    <text @tap="handleItemContentPositionChange" data-type="delete" :data-unique="visibleImageContentMap[item.data].unique">删除</text>
                </v>
                <v class="content-list-item">
                    <v class="dxt" v-if="visibleImageContentMap[item.data].type === MediaType.FANS_CARD">
                        <g externalClass="bal" mode="aspectFill" resizeWidth="120" :src="visibleImageContentMap[item.data].fansCard.cardUrl"></g>
                        <v class="bkj">
                            <v class="bkl">{{ visibleImageContentMap[item.data].fansCard.cardName }}</v>
                            <v class="bkm">{{ visibleImageContentMap[item.data].fansCard.cardDesc }}</v>
                        </v>
                    </v>
                    <lt
                        @changeMediaInfo="changeMediaInfo"
                        :data-in-view-index="item.index"
                        :itemContent="visibleImageContentMap[item.data]"
                        v-else-if="visibleImageContentMap[item.data].type === MediaType.POSTER"
                    ></lt>
                    <ly
                        @add="appendThumbByUnique"
                        @changeMediaInfo="changeMediaInfo"
                        @onContentChange="handleItemContentChange"
                        :data-in-view-index="item.index"
                        :itemContent="visibleImageContentMap[item.data]"
                        v-else-if="visibleImageContentMap[item.data].type === MediaType.THUMBNAIL"
                    ></ly>
                    <v v-else-if="visibleImageContentMap[item.data].type === MediaType.DESCRIBE">
                        <textarea
                            autoHeight
                            @blur="onDescribeBlur"
                            @input="handleDescribeInput"
                            class="dxl"
                            cursorSpacing="40"
                            :data-unique="visibleImageContentMap[item.data].unique"
                            :disabled="showHelpImageContent && activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                            maxlength="5000"
                            :placeholder="'请输入' + chainName + '活动内容'"
                            placeholderStyle="color: #9C9C9C"
                            :value="visibleImageContentMap[item.data].content"
                        ></textarea>
                        <v class="dxn" v-if="visibleImageContentMap[item.data].isGenFromAI && visibleImageContentMap[item.data].content">
                            <v class="dxo"></v>
                            AI生成内容仅供参考，建议检查并调整后使用
                        </v>
                    </v>
                    <hv
                        customAdd
                        customDelete
                        customPlay
                        @add="appendVideoByUnique"
                        @changeMediaInfo="changeMediaInfo"
                        @ended="endedVideoByUnique"
                        :content="visibleImageContentMap[item.data].content"
                        :cover="visibleImageContentMap[item.data].cover"
                        :data-in-view-index="item.index"
                        :data-unique="visibleImageContentMap[item.data].unique"
                        :isPlaying="visibleImageContentMap[item.data].unique === currentPlayingUnique"
                        :itemContent="visibleImageContentMap[item.data]"
                        :needUploadingCover="false"
                        :tmpFilePath="visibleImageContentMap[item.data].tmpFilePath"
                        :type="MediaType.VIDEO"
                        v-else-if="visibleImageContentMap[item.data].type === MediaType.VIDEO"
                    ></hv>
                    <h7
                        @manageLabel="manageLabel"
                        @removeLabel="removeLabel"
                        :contentList="visibleImageContentMap[item.data].contentList"
                        :itemContent="visibleImageContentMap[item.data]"
                        :type="MediaType.LABEL"
                        v-else-if="visibleImageContentMap[item.data].type === MediaType.LABEL"
                    ></h7>
                </v>
            </v>
        </block>
        <v
            data-value
            @tap.native.capture="parseEventDynamicCode($event, activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER ? 'toggleImageContentExpend' : '')"
            :class="'activity-container ' + (showImageContentExpend && !imageContentExpend ? 'dxr' : '')"
        >
            <v @tap.native.stop.prevent="disableEditImageContent" class="dxs" v-if="showHelpImageContent && activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"></v>
            <v class="dxj">
                <textarea
                    autoHeight
                    disableDefaultPadding
                    :adjustPosition="false"
                    @blur="handleEditTitleBlur"
                    @input="L"
                    class="dxm"
                    cursorSpacing="40"
                    data-maxlength="210"
                    data-path="title"
                    :disabled="showHelpImageContent && activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                    maxlength="-1"
                    :placeholder="'请输入' + chainName + '活动标题'"
                    placeholderStyle="color: #9C9C9C"
                    :value="'个人主页'"
                ></textarea>
            </v>
            <block v-if="!showImageContentExpend || imageContentExpend">
                <lu
                    @onGalleryUrlChange="handleFansCardListChange"
                    id="fans-qr-code"
                    :isFansCardListInValid="isFansCardListInValid"
                    :itemContent="frontFansCardList"
                    :msg="fansCardListInValidMsg"
                    v-if="isNearbyGroup"
                ></lu>
                <v class="dxq" v-if="!(useRecycleImageContent ? visibleImageContentList.length : imageContentList.length)">
                    <textarea
                        autoHeight
                        disableDefaultPadding
                        @blur="onFirstDescribeBlur"
                        class="dxl"
                        cursorSpacing="40"
                        :disabled="showHelpImageContent && activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                        maxlength="5000"
                        :placeholder="'请输入' + chainName + '活动内容'"
                        placeholderStyle="color: #9C9C9C"
                    ></textarea>
                </v>
                <v class="ao5 dxh" v-if="promiseTemplate.showLocationType === ShopLocationTypeEnum.Top">
                    <v class="b4t a6a">
                        <v class="dzo">服务承诺</v>
                        <v class="das"></v>
                        <text @tap="handleBottomServicePromise" data-type="top" v-if="useRecycleImageContent ? visibleImageContentList.length : imageContentList.length">置底</text>
                        <text @tap="handleEditServicePromise" class="a1a" :data-id="promiseTemplate.promiseTemplateId">修改</text>
                        <text
                            @tap="handleDeleteServicePromise"
                            :data-id="promiseTemplate.promiseTemplateId"
                            data-type="delete"
                            v-if="
                                editControl[EDIT_CONFIG.showDeleteServicePromise] ||
                                (!promiseTemplate.deliveryAddress && !promiseTemplate.deliveryExpress && !promiseTemplate.deliveryTimeType)
                            "
                        >
                            删除
                        </text>
                    </v>
                    <!-- parse <template is="service-promise" :data="promiseTemplate:promiseTemplate,ExpressTypeEnum:ExpressTypeEnum,ExpressTypeMap:ExpressTypeMap,nodes:tools.getPromiseRichText(promiseTemplate.otherInfo)"></template> -->
                    <block name="service-promise">
                        <v class="content-list-item">
                            <v class="promise-card">
                                <v class="dxu">
                                    <v
                                        class="dxy dx1"
                                        v-if="
                                            promiseTemplate.deliveryAddress.provinceName ||
                                            promiseTemplate.deliveryExpress ||
                                            (promiseTemplate.deliveryTimeType && promiseTemplate.deliveryTimeType !== ExpressTypeEnum.None)
                                        "
                                    >
                                        <v class="dx0">物流配送</v>
                                        <v>
                                            <text class="sy dtw" v-if="promiseTemplate.deliveryTimeType && promiseTemplate.deliveryTimeType !== ExpressTypeEnum.None">
                                                下单后{{ ExpressTypeMap[promiseTemplate.deliveryTimeType] }}内发货
                                            </text>
                                            <text class="dtw" v-if="promiseTemplate.deliveryAddress && promiseTemplate.deliveryAddress.provinceName">
                                                {{
                                                    promiseTemplate.deliveryAddress.provinceName +
                                                    promiseTemplate.deliveryAddress.cityName +
                                                    promiseTemplate.deliveryAddress.districtName
                                                }}发出
                                            </text>
                                        </v>
                                        <v v-if="promiseTemplate.deliveryExpress">发货快递: {{ promiseTemplate.deliveryExpress }}</v>
                                    </v>
                                    <v class="dxy dx1" v-if="promiseTemplate.afterSaleService">
                                        <v class="dx0">售后标准</v>
                                        <text>{{ promiseTemplate.afterSaleService }}</text>
                                    </v>
                                    <v class="dxy dx1" v-if="promiseTemplate.otherInfo">
                                        <v class="dx0">服务详情</v>
                                        <rich-text class="dx4" :nodes="tools.getPromiseRichText(promiseTemplate.otherInfo)"></rich-text>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </block>
                </v>
                <lw :batch="batch" id="recycleId" v-if="useRecycleImageContent">
                    <v slot="itemSize">
                        <lx itemSize :index="item.index" v-for="(item, index) in visibleImageContentListSize" :key="index">
                            <!-- parse <template is="image-content" :data="data:visibleImageContentMap[item.data],list:visibleImageContentListSize,index:item.index,isCoronaGroup:isCoronaGroup,MediaType:MediaType,promiseTemplate:promiseTemplate,ShopLocationTypeEnum:ShopLocationTypeEnum,MediaTypeName:MediaTypeName,chainName:chainName,showHelpImageContent:showHelpImageContent,activityType:activityType,ACTIVITY_TYPE:ACTIVITY_TYPE,currentPlayingUnique:currentPlayingUnique"></template> -->
                            <block name="image-content">
                                <v
                                    :class="
                                        'ao5 content-image-item ' +
                                        (visibleImageContentMap[item.data].type === MediaType.DESCRIBE || visibleImageContentMap[item.data].type === MediaType.PROMISE_CARD
                                            ? 'dx3'
                                            : '') +
                                        ' ' +
                                        (visibleImageContentListSize.length - 1 === item.index && !(promiseTemplate.showLocationType === ShopLocationTypeEnum.Bottom) ? 'dx2' : '')
                                    "
                                >
                                    <v :class="'b4t ' + (item.index === 0 && !(promiseTemplate.showLocationType === ShopLocationTypeEnum.Top) ? 'a6a' : '')" v-if="!isCoronaGroup">
                                        <v class="dzo">{{ MediaTypeName[visibleImageContentMap[item.data].type] }}</v>
                                        <v class="das"></v>
                                        <text @tap="handleItemContentPositionChange" :class="item.index === 0 ? 'ab' : ''" :data-index="item.index" data-type="up">上移</text>
                                        <text
                                            @tap="handleItemContentPositionChange"
                                            :class="item.index === visibleImageContentListSize.length - 1 ? 'ab' : ''"
                                            :data-index="item.index"
                                            data-type="down"
                                        >
                                            下移
                                        </text>
                                        <text @tap="handleItemContentPositionChange" :class="item.index === 0 ? 'ab' : ''" :data-index="item.index" data-type="top">置顶</text>
                                        <text @tap="handleAddItemContent" class="a1a" :data-index="item.index">
                                            {{ visibleImageContentMap[item.data].type === MediaType.PROMISE_CARD ? '修改' : '添加' }}
                                        </text>
                                        <text @tap="handleItemContentPositionChange" data-type="delete" :data-unique="visibleImageContentMap[item.data].unique">删除</text>
                                    </v>
                                    <v class="content-list-item">
                                        <v class="dxt" v-if="visibleImageContentMap[item.data].type === MediaType.FANS_CARD">
                                            <g externalClass="bal" mode="aspectFill" resizeWidth="120" :src="visibleImageContentMap[item.data].fansCard.cardUrl"></g>
                                            <v class="bkj">
                                                <v class="bkl">{{ visibleImageContentMap[item.data].fansCard.cardName }}</v>
                                                <v class="bkm">{{ visibleImageContentMap[item.data].fansCard.cardDesc }}</v>
                                            </v>
                                        </v>
                                        <lt
                                            @changeMediaInfo="changeMediaInfo"
                                            :data-in-view-index="item.index"
                                            :itemContent="visibleImageContentMap[item.data]"
                                            v-else-if="visibleImageContentMap[item.data].type === MediaType.POSTER"
                                        ></lt>
                                        <ly
                                            @add="appendThumbByUnique"
                                            @changeMediaInfo="changeMediaInfo"
                                            @onContentChange="handleItemContentChange"
                                            :data-in-view-index="item.index"
                                            :itemContent="visibleImageContentMap[item.data]"
                                            v-else-if="visibleImageContentMap[item.data].type === MediaType.THUMBNAIL"
                                        ></ly>
                                        <v v-else-if="visibleImageContentMap[item.data].type === MediaType.DESCRIBE">
                                            <textarea
                                                autoHeight
                                                @blur="onDescribeBlur"
                                                @input="handleDescribeInput"
                                                class="dxl"
                                                cursorSpacing="40"
                                                :data-unique="visibleImageContentMap[item.data].unique"
                                                :disabled="showHelpImageContent && activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                                maxlength="5000"
                                                :placeholder="'请输入' + chainName + '活动内容'"
                                                placeholderStyle="color: #9C9C9C"
                                                :value="visibleImageContentMap[item.data].content"
                                            ></textarea>
                                            <v class="dxn" v-if="visibleImageContentMap[item.data].isGenFromAI && visibleImageContentMap[item.data].content">
                                                <v class="dxo"></v>
                                                AI生成内容仅供参考，建议检查并调整后使用
                                            </v>
                                        </v>
                                        <hv
                                            customAdd
                                            customDelete
                                            customPlay
                                            @add="appendVideoByUnique"
                                            @changeMediaInfo="changeMediaInfo"
                                            @ended="endedVideoByUnique"
                                            :content="visibleImageContentMap[item.data].content"
                                            :cover="visibleImageContentMap[item.data].cover"
                                            :data-in-view-index="item.index"
                                            :data-unique="visibleImageContentMap[item.data].unique"
                                            :isPlaying="visibleImageContentMap[item.data].unique === currentPlayingUnique"
                                            :itemContent="visibleImageContentMap[item.data]"
                                            :needUploadingCover="false"
                                            :tmpFilePath="visibleImageContentMap[item.data].tmpFilePath"
                                            :type="MediaType.VIDEO"
                                            v-else-if="visibleImageContentMap[item.data].type === MediaType.VIDEO"
                                        ></hv>
                                        <h7
                                            @manageLabel="manageLabel"
                                            @removeLabel="removeLabel"
                                            :contentList="visibleImageContentMap[item.data].contentList"
                                            :itemContent="visibleImageContentMap[item.data]"
                                            :type="MediaType.LABEL"
                                            v-else-if="visibleImageContentMap[item.data].type === MediaType.LABEL"
                                        ></h7>
                                    </v>
                                </v>
                            </block>
                        </lx>
                    </v>
                    <lx :index="item.index" v-for="(item, index) in visibleImageContentList" :key="index">
                        <!-- parse <template is="image-content" :data="data:visibleImageContentMap[item.data],list:visibleImageContentList,index:item.index,isCoronaGroup:isCoronaGroup,MediaType:MediaType,promiseTemplate:promiseTemplate,ShopLocationTypeEnum:ShopLocationTypeEnum,MediaTypeName:MediaTypeName,chainName:chainName,showHelpImageContent:showHelpImageContent,activityType:activityType,ACTIVITY_TYPE:ACTIVITY_TYPE,currentPlayingUnique:currentPlayingUnique"></template> -->
                        <block name="image-content" v-if="false">
                            <v
                                :class="
                                    'ao5 content-image-item ' +
                                    (visibleImageContentMap[item.data].type === MediaType.DESCRIBE || visibleImageContentMap[item.data].type === MediaType.PROMISE_CARD
                                        ? 'dx3'
                                        : '') +
                                    ' ' +
                                    (visibleImageContentListSize.length - 1 === item.index && !(promiseTemplate.showLocationType === ShopLocationTypeEnum.Bottom) ? 'dx2' : '')
                                "
                            >
                                <v :class="'b4t ' + (item.index === 0 && !(promiseTemplate.showLocationType === ShopLocationTypeEnum.Top) ? 'a6a' : '')" v-if="!isCoronaGroup">
                                    <v class="dzo">{{ MediaTypeName[visibleImageContentMap[item.data].type] }}</v>
                                    <v class="das"></v>
                                    <text @tap="handleItemContentPositionChange" :class="item.index === 0 ? 'ab' : ''" :data-index="item.index" data-type="up">上移</text>
                                    <text
                                        @tap="handleItemContentPositionChange"
                                        :class="item.index === visibleImageContentListSize.length - 1 ? 'ab' : ''"
                                        :data-index="item.index"
                                        data-type="down"
                                    >
                                        下移
                                    </text>
                                    <text @tap="handleItemContentPositionChange" :class="item.index === 0 ? 'ab' : ''" :data-index="item.index" data-type="top">置顶</text>
                                    <text @tap="handleAddItemContent" class="a1a" :data-index="item.index">
                                        {{ visibleImageContentMap[item.data].type === MediaType.PROMISE_CARD ? '修改' : '添加' }}
                                    </text>
                                    <text @tap="handleItemContentPositionChange" data-type="delete" :data-unique="visibleImageContentMap[item.data].unique">删除</text>
                                </v>
                                <v class="content-list-item">
                                    <v class="dxt" v-if="visibleImageContentMap[item.data].type === MediaType.FANS_CARD">
                                        <g externalClass="bal" mode="aspectFill" resizeWidth="120" :src="visibleImageContentMap[item.data].fansCard.cardUrl"></g>
                                        <v class="bkj">
                                            <v class="bkl">{{ visibleImageContentMap[item.data].fansCard.cardName }}</v>
                                            <v class="bkm">{{ visibleImageContentMap[item.data].fansCard.cardDesc }}</v>
                                        </v>
                                    </v>
                                    <lt
                                        @changeMediaInfo="changeMediaInfo"
                                        :data-in-view-index="item.index"
                                        :itemContent="visibleImageContentMap[item.data]"
                                        v-else-if="visibleImageContentMap[item.data].type === MediaType.POSTER"
                                    ></lt>
                                    <ly
                                        @add="appendThumbByUnique"
                                        @changeMediaInfo="changeMediaInfo"
                                        @onContentChange="handleItemContentChange"
                                        :data-in-view-index="item.index"
                                        :itemContent="visibleImageContentMap[item.data]"
                                        v-else-if="visibleImageContentMap[item.data].type === MediaType.THUMBNAIL"
                                    ></ly>
                                    <v v-else-if="visibleImageContentMap[item.data].type === MediaType.DESCRIBE">
                                        <textarea
                                            autoHeight
                                            @blur="onDescribeBlur"
                                            @input="handleDescribeInput"
                                            class="dxl"
                                            cursorSpacing="40"
                                            :data-unique="visibleImageContentMap[item.data].unique"
                                            :disabled="showHelpImageContent && activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                            maxlength="5000"
                                            :placeholder="'请输入' + chainName + '活动内容'"
                                            placeholderStyle="color: #9C9C9C"
                                            :value="visibleImageContentMap[item.data].content"
                                        ></textarea>
                                        <v class="dxn" v-if="visibleImageContentMap[item.data].isGenFromAI && visibleImageContentMap[item.data].content">
                                            <v class="dxo"></v>
                                            AI生成内容仅供参考，建议检查并调整后使用
                                        </v>
                                    </v>
                                    <hv
                                        customAdd
                                        customDelete
                                        customPlay
                                        @add="appendVideoByUnique"
                                        @changeMediaInfo="changeMediaInfo"
                                        @ended="endedVideoByUnique"
                                        :content="visibleImageContentMap[item.data].content"
                                        :cover="visibleImageContentMap[item.data].cover"
                                        :data-in-view-index="item.index"
                                        :data-unique="visibleImageContentMap[item.data].unique"
                                        :isPlaying="visibleImageContentMap[item.data].unique === currentPlayingUnique"
                                        :itemContent="visibleImageContentMap[item.data]"
                                        :needUploadingCover="false"
                                        :tmpFilePath="visibleImageContentMap[item.data].tmpFilePath"
                                        :type="MediaType.VIDEO"
                                        v-else-if="visibleImageContentMap[item.data].type === MediaType.VIDEO"
                                    ></hv>
                                    <h7
                                        @manageLabel="manageLabel"
                                        @removeLabel="removeLabel"
                                        :contentList="visibleImageContentMap[item.data].contentList"
                                        :itemContent="visibleImageContentMap[item.data]"
                                        :type="MediaType.LABEL"
                                        v-else-if="visibleImageContentMap[item.data].type === MediaType.LABEL"
                                    ></h7>
                                </v>
                            </v>
                        </block>
                    </lx>
                </lw>
                <block v-else>
                    <!-- parse <template is="image-content" :data="data:imageContentMap[item],list:imageContentList,index:index,isCoronaGroup:isCoronaGroup,MediaType:MediaType,promiseTemplate:promiseTemplate,ShopLocationTypeEnum:ShopLocationTypeEnum,MediaTypeName:MediaTypeName,chainName:chainName,showHelpImageContent:showHelpImageContent,activityType:activityType,ACTIVITY_TYPE:ACTIVITY_TYPE,currentPlayingUnique:currentPlayingUnique" v-for="(item,index) in (imageContentList)" :key="index"></template> -->
                    <block name="image-content" v-if="false" v-for="(item, index) in imageContentList" :key="index">
                        <v
                            :class="
                                'ao5 content-image-item ' +
                                (visibleImageContentMap[item.data].type === MediaType.DESCRIBE || visibleImageContentMap[item.data].type === MediaType.PROMISE_CARD ? 'dx3' : '') +
                                ' ' +
                                (visibleImageContentListSize.length - 1 === item.index && !(promiseTemplate.showLocationType === ShopLocationTypeEnum.Bottom) ? 'dx2' : '')
                            "
                        >
                            <v :class="'b4t ' + (item.index === 0 && !(promiseTemplate.showLocationType === ShopLocationTypeEnum.Top) ? 'a6a' : '')" v-if="!isCoronaGroup">
                                <v class="dzo">{{ MediaTypeName[visibleImageContentMap[item.data].type] }}</v>
                                <v class="das"></v>
                                <text @tap="handleItemContentPositionChange" :class="item.index === 0 ? 'ab' : ''" :data-index="item.index" data-type="up">上移</text>
                                <text
                                    @tap="handleItemContentPositionChange"
                                    :class="item.index === visibleImageContentListSize.length - 1 ? 'ab' : ''"
                                    :data-index="item.index"
                                    data-type="down"
                                >
                                    下移
                                </text>
                                <text @tap="handleItemContentPositionChange" :class="item.index === 0 ? 'ab' : ''" :data-index="item.index" data-type="top">置顶</text>
                                <text @tap="handleAddItemContent" class="a1a" :data-index="item.index">
                                    {{ visibleImageContentMap[item.data].type === MediaType.PROMISE_CARD ? '修改' : '添加' }}
                                </text>
                                <text @tap="handleItemContentPositionChange" data-type="delete" :data-unique="visibleImageContentMap[item.data].unique">删除</text>
                            </v>
                            <v class="content-list-item">
                                <v class="dxt" v-if="visibleImageContentMap[item.data].type === MediaType.FANS_CARD">
                                    <g externalClass="bal" mode="aspectFill" resizeWidth="120" :src="visibleImageContentMap[item.data].fansCard.cardUrl"></g>
                                    <v class="bkj">
                                        <v class="bkl">{{ visibleImageContentMap[item.data].fansCard.cardName }}</v>
                                        <v class="bkm">{{ visibleImageContentMap[item.data].fansCard.cardDesc }}</v>
                                    </v>
                                </v>
                                <lt
                                    @changeMediaInfo="changeMediaInfo"
                                    :data-in-view-index="item.index"
                                    :itemContent="visibleImageContentMap[item.data]"
                                    v-else-if="visibleImageContentMap[item.data].type === MediaType.POSTER"
                                ></lt>
                                <ly
                                    @add="appendThumbByUnique"
                                    @changeMediaInfo="changeMediaInfo"
                                    @onContentChange="handleItemContentChange"
                                    :data-in-view-index="item.index"
                                    :itemContent="visibleImageContentMap[item.data]"
                                    v-else-if="visibleImageContentMap[item.data].type === MediaType.THUMBNAIL"
                                ></ly>
                                <v v-else-if="visibleImageContentMap[item.data].type === MediaType.DESCRIBE">
                                    <textarea
                                        autoHeight
                                        @blur="onDescribeBlur"
                                        @input="handleDescribeInput"
                                        class="dxl"
                                        cursorSpacing="40"
                                        :data-unique="visibleImageContentMap[item.data].unique"
                                        :disabled="showHelpImageContent && activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER"
                                        maxlength="5000"
                                        :placeholder="'请输入' + chainName + '活动内容'"
                                        placeholderStyle="color: #9C9C9C"
                                        :value="visibleImageContentMap[item.data].content"
                                    ></textarea>
                                    <v class="dxn" v-if="visibleImageContentMap[item.data].isGenFromAI && visibleImageContentMap[item.data].content">
                                        <v class="dxo"></v>
                                        AI生成内容仅供参考，建议检查并调整后使用
                                    </v>
                                </v>
                                <hv
                                    customAdd
                                    customDelete
                                    customPlay
                                    @add="appendVideoByUnique"
                                    @changeMediaInfo="changeMediaInfo"
                                    @ended="endedVideoByUnique"
                                    :content="visibleImageContentMap[item.data].content"
                                    :cover="visibleImageContentMap[item.data].cover"
                                    :data-in-view-index="item.index"
                                    :data-unique="visibleImageContentMap[item.data].unique"
                                    :isPlaying="visibleImageContentMap[item.data].unique === currentPlayingUnique"
                                    :itemContent="visibleImageContentMap[item.data]"
                                    :needUploadingCover="false"
                                    :tmpFilePath="visibleImageContentMap[item.data].tmpFilePath"
                                    :type="MediaType.VIDEO"
                                    v-else-if="visibleImageContentMap[item.data].type === MediaType.VIDEO"
                                ></hv>
                                <h7
                                    @manageLabel="manageLabel"
                                    @removeLabel="removeLabel"
                                    :contentList="visibleImageContentMap[item.data].contentList"
                                    :itemContent="visibleImageContentMap[item.data]"
                                    :type="MediaType.LABEL"
                                    v-else-if="visibleImageContentMap[item.data].type === MediaType.LABEL"
                                ></h7>
                            </v>
                        </v>
                    </block>
                </block>
                <v class="ao5 dxh item-last" v-if="promiseTemplate.showLocationType === ShopLocationTypeEnum.Bottom">
                    <v :class="'b4t ' + (!(useRecycleImageContent ? visibleImageContentList.length : imageContentList.length) ? 'a6a' : '')">
                        <v class="dzo">服务承诺</v>
                        <v class="das"></v>
                        <text @tap="handleTopServicePromise" data-type="top" v-if="useRecycleImageContent ? visibleImageContentList.length : imageContentList.length">置顶</text>
                        <text @tap="handleEditServicePromise" class="a1a" :data-id="promiseTemplate.promiseTemplateId">修改</text>
                        <text
                            @tap="handleDeleteServicePromise"
                            :data-id="promiseTemplate.promiseTemplateId"
                            data-type="delete"
                            v-if="
                                editControl[EDIT_CONFIG.showDeleteServicePromise] ||
                                (!promiseTemplate.deliveryAddress && !promiseTemplate.deliveryExpress && !promiseTemplate.deliveryTimeType)
                            "
                        >
                            删除
                        </text>
                    </v>
                    <!-- parse <template is="service-promise" :data="promiseTemplate:promiseTemplate,ExpressTypeEnum:ExpressTypeEnum,ExpressTypeMap:ExpressTypeMap,nodes:tools.getPromiseRichText(promiseTemplate.otherInfo)"></template> -->
                    <block name="service-promise" v-if="false">
                        <v class="content-list-item">
                            <v class="promise-card">
                                <v class="dxu">
                                    <v
                                        class="dxy dx1"
                                        v-if="
                                            promiseTemplate.deliveryAddress.provinceName ||
                                            promiseTemplate.deliveryExpress ||
                                            (promiseTemplate.deliveryTimeType && promiseTemplate.deliveryTimeType !== ExpressTypeEnum.None)
                                        "
                                    >
                                        <v class="dx0">物流配送</v>
                                        <v>
                                            <text class="sy dtw" v-if="promiseTemplate.deliveryTimeType && promiseTemplate.deliveryTimeType !== ExpressTypeEnum.None">
                                                下单后{{ ExpressTypeMap[promiseTemplate.deliveryTimeType] }}内发货
                                            </text>
                                            <text class="dtw" v-if="promiseTemplate.deliveryAddress && promiseTemplate.deliveryAddress.provinceName">
                                                {{
                                                    promiseTemplate.deliveryAddress.provinceName +
                                                    promiseTemplate.deliveryAddress.cityName +
                                                    promiseTemplate.deliveryAddress.districtName
                                                }}发出
                                            </text>
                                        </v>
                                        <v v-if="promiseTemplate.deliveryExpress">发货快递: {{ promiseTemplate.deliveryExpress }}</v>
                                    </v>
                                    <v class="dxy dx1" v-if="promiseTemplate.afterSaleService">
                                        <v class="dx0">售后标准</v>
                                        <text>{{ promiseTemplate.afterSaleService }}</text>
                                    </v>
                                    <v class="dxy dx1" v-if="promiseTemplate.otherInfo">
                                        <v class="dx0">服务详情</v>
                                        <rich-text class="dx4" :nodes="tools.getPromiseRichText(promiseTemplate.otherInfo)"></rich-text>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </block>
                </v>
                <block v-if="!isCoronaGroup">
                    <v class="dy7">
                        <v @tap.native="addPoster" class="item b4z">
                            <v class="gp"></v>
                            <text class="j2">大图</text>
                        </v>
                        <v @tap.native="addThumbnails" class="item b40">
                            <v class="gp"></v>
                            <text class="j2">小图</text>
                        </v>
                        <v @tap.native="addVideo" class="item b41">
                            <v class="gp"></v>
                            <text class="j2">视频</text>
                        </v>
                        <v @tap.native="onAddDescClick" class="item bvn">
                            <v class="gp"></v>
                            <text class="j2">文字</text>
                        </v>
                        <v @tap.native="addLabel" :class="'item b42 ' + (hasLabelItem ? 'b43' : '')">
                            <v class="gp"></v>
                            <text class="j2">标签</text>
                        </v>
                    </v>
                    <v class="dy7 dy_" v-if="editControl[EDIT_CONFIG.showAddFans] || editControl[EDIT_CONFIG.showServicePromise]">
                        <v @tap.native="addFans" class="item dy8" v-if="editControl[EDIT_CONFIG.showAddFans]">
                            <v class="gp"></v>
                            <e useNew log="9186991">
                                <text class="j2">加粉</text>
                            </e>
                        </v>
                        <v @tap.native="addServicePromise" class="item dy9" v-if="editControl[EDIT_CONFIG.showServicePromise]">
                            <v class="gp"></v>
                            <text class="j2">承诺</text>
                            <v class="dx5" v-if="freqShowStore.servicePromiseTip.show">减少客服咨询</v>
                        </v>
                    </v>
                </block>
            </block>
        </v>
    </view>
</template>

<style>
@import '@/packageCreate/pages/createChain/r/m/a.css';
</style>
