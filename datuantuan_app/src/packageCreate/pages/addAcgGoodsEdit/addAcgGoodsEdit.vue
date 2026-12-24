<template>
    <view>
        <r style="display: contents">
            <el usePlace title="编辑商品"></el>
            <v class="acg-edit-page">
                <v class="dp4">
                    <v class="xe">
                        <v class="de0">商品设置</v>
                    </v>
                    <v @tap.native="handleEditItemClick($event, { editKey: EditKey.goodsName })" class="xe" :data-edit-key="EditKey.goodsName">
                        <v class="boe a58">
                            商品名称
                            <text>*</text>
                        </v>
                        <input
                            @blur="handleEditInputByKey"
                            @input="handleEditInputByKey"
                            class="cuu"
                            :data-edit-key="EditKey.goodsName"
                            :disabled="!goodsInfo.goodsConfig[EditKey.goodsName][EditConfigKey.canEdit]"
                            placeholder="请输入商品名称"
                            placeholderClass="c"
                            :value="goodsInfo[EditKey.goodsName]"
                        />
                    </v>
                    <v @tap.native="handleEditItemClick($event, { editKey: EditKey.goodsDesc })" class="xe dp6" :data-edit-key="EditKey.goodsDesc">
                        <v class="boe a58">商品描述</v>
                        <textarea
                            autoHeight
                            disableDefaultPadding
                            @blur="handleStandardBlur"
                            @input="L"
                            class="c2y"
                            :data-maxlength="maxGoodsDescSize"
                            :data-maxlengthMessage="'不能超过' + maxGoodsDescSize + '字'"
                            data-path="goodsInfo.goodsDesc"
                            :disabled="!goodsInfo.goodsConfig[EditKey.goodsDesc][EditConfigKey.canEdit]"
                            placeholder="请输入商品描述"
                            placeholderClass="c"
                            :value="goodsInfo.goodsDesc"
                        ></textarea>
                    </v>
                    <v class="xe dp5">
                        <v class="c_a">
                            <v class="dp7">
                                <text class="boe">商品图片</text>
                                <v class="dp8">
                                    <text class="dp9">{{ goodsInfo.galleryUrl.length }}</text>
                                    /9
                                </v>
                            </v>
                            <v @tap.native="handleGoToImgMarkSet" class="don" v-if="goodsInfo.goodsConfig[EditKey.imgMarkEntry][EditConfigKey.canEdit]">
                                {{ goodsInfo.imageMark && goodsInfo.imageMark.markId ? '修改' : '添加' }}图片装饰
                            </v>
                        </v>
                        <v class="dof" v-if="goodsInfo.goodsConfig[EditKey.picUrlList][EditConfigKey.canEdit] || goodsInfo.galleryUrl.length">
                            <ee
                                @addImage="handleAddImage"
                                @changeImage="handleChangeImage"
                                @deleteGallery="handleDeleteGallery"
                                @onGalleryUrlChange="handleGalleryUrlChange"
                                :canEdit="goodsInfo.goodsConfig[EditKey.picUrlList][EditConfigKey.canEdit]"
                                :countOneLine="5"
                                :galleryUrl="goodsInfo.galleryUrl"
                                :grap="24"
                                imgClass="doe"
                                itemClass="dod"
                                :itemBorderRadius="6"
                                :itemHeight="118"
                                :itemWidth="118"
                                :length="9"
                                :markInfo="goodsInfo.imageMark"
                            ></ee>
                        </v>
                    </v>
                    <v @tap.native="FU" class="dp-" v-if="!showAllSetting">
                        更多设置
                        <v class="dqa"></v>
                    </v>
                    <block v-else>
                        <v @tap.native="handleEditItemClick($event, { editKey: EditKey.video })" class="xe dp5" :data-edit-key="EditKey.video">
                            <v class="c_a">
                                <v class="dp7">
                                    <text class="boe">商品视频</text>
                                    <v class="dp8">
                                        <text class="dp9">{{ goodsInfo.videoList.length }}</text>
                                        /1
                                    </v>
                                </v>
                            </v>
                            <v class="dof" v-if="goodsInfo.goodsConfig[EditKey.video][EditConfigKey.canEdit] || goodsInfo.videoList[0]">
                                <hv
                                    :addHeight="118"
                                    :addWidth="118"
                                    @add="appendVideoByUnique"
                                    @onDelete="handleDeleteVideo"
                                    :canEdit="goodsInfo.goodsConfig[EditKey.video][EditConfigKey.canEdit]"
                                    :isPlaying="isPlaying"
                                    :itemContent="goodsInfo.videoList[0]"
                                    :videoType="2"
                                ></hv>
                            </v>
                        </v>
                        <v @tap.native="handleEditItemClick($event, { editKey: EditKey.multiLimitBuyIndex })" :data-edit-key="EditKey.multiLimitBuyIndex">
                            <v @tap.native="handleSelectBarClick" class="xe">
                                <v class="boe">可购数量</v>
                                <v class="c2w">
                                    <text
                                        :class="
                                            'cyy dsg ' +
                                            (goodsInfo[EditKey.multiLimitBuyIndex][0] ? 'll' : '') +
                                            ' ' +
                                            (!goodsInfo.goodsConfig[EditKey.multiLimitBuyIndex][EditConfigKey.canEdit] ? 'd0a' : '')
                                        "
                                    >
                                        {{ LIMIT_BUY_MUTLI_OPTIONS[goodsInfo[EditKey.multiLimitBuyIndex][0]][goodsInfo[EditKey.multiLimitBuyIndex][1]] }}
                                    </text>
                                </v>
                                <v class="dp_"></v>
                            </v>
                        </v>
                        <v @tap.native="handleEditItemClick($event, { editKey: EditKey.goodsActivityType })" class="dqb" :data-edit-key="EditKey.goodsActivityType">
                            <v class="dqc">
                                <v class="bfw">设置为秒杀商品</v>
                                <v class="c2x">
                                    <switch
                                        @change="FV"
                                        :checked="goodsInfo.goodsActivityType === 1"
                                        color="#07C160"
                                        :disabled="!goodsInfo.goodsConfig[EditKey.goodsActivityType][EditConfigKey.canEdit]"
                                    ></switch>
                                </v>
                            </v>
                            <v class="dqd" v-if="goodsInfo.goodsActivityType === 1">
                                <v class="cnc">
                                    <g3
                                        @change="FX"
                                        customTextColor="#58595B"
                                        :disabled="!goodsInfo.goodsConfig[EditKey.goodsActivityType][EditConfigKey.canEdit]"
                                        :showText="goodsInfo.showSpikeStartTime"
                                        :value="goodsInfo.spikeStartTimeStr"
                                    ></g3>
                                </v>
                                <v class="_w"></v>
                                <v class="bl_">
                                    <g3
                                        @change="FW"
                                        customTextColor="#58595B"
                                        :disabled="!goodsInfo.goodsConfig[EditKey.goodsActivityType][EditConfigKey.canEdit]"
                                        :showText="goodsInfo.showSpikeEndTime"
                                        :value="goodsInfo.spikeEndTimeStr"
                                    ></g3>
                                </v>
                            </v>
                        </v>
                        <v @tap.native.stop.prevent="showCategory($event, { editKey: EditKey.category })" class="xe" :data-edit-key="EditKey.category">
                            <v class="boe">更换分类</v>
                            <v class="c2w">{{ goodsInfo.displayCategoryName || goodsInfo.categoryName }}</v>
                            <v class="dp_"></v>
                        </v>
                        <!-- parse <template is="goodsTagsItem" :data="labels:goodsInfo.labels||[],extraClass:'edit-item',EditKey:EditKey"></template> -->
                        <block name="goodsTagsItem">
                            <v :class="'dpk ' + ('edit-item' === 'item-small' ? 'dot' : 'edit-item' === 'item-main-line' ? 'd38' : 'edit-item' === 'edit-item' ? 'xe' : '')">
                                <text class="b42">标签</text>
                                <v @tap.native="gotoAddLabel($event, { editKey: EditKey.label })" class="c2w" :data-edit-key="EditKey.label">
                                    <v class="dpl" v-if="(goodsInfo.labels || []).length">
                                        <v class="dpm" v-for="(item, index) in goodsInfo.labels || []" :key="index">{{ item }}</v>
                                    </v>
                                    <v class="c" v-else>添加标签会有效提升购买</v>
                                    <v class="d"></v>
                                </v>
                            </v>
                        </block>
                    </block>
                </v>
                <v class="dqe">
                    <v class="do0" :style="'top: ' + kttHeader.navBarHeight + 'px'">
                        <v class="af-">
                            <v class="dqf">
                                角色设置
                                <v @tap.native="Gl" class="cni" v-if="!isSingleBox"></v>
                            </v>
                            <v class="dqg">
                                <v @tap.native="Gj" class="dnp dqi">
                                    <a src="wx/b338" vClass="dqh"></a>
                                    批量添加角色
                                </v>
                                <v @tap.native="F_" class="dnp">
                                    <a src="wx/123a" vClass="dqh"></a>
                                    批量设置
                                </v>
                            </v>
                        </v>
                        <v class="dqj" v-if="!isSingleBox">
                            <v @tap.native="Gi" class="dql">
                                均价
                                <text>¥{{ goodsInfo.averagePriceYuan || 0 }}</text>
                                <v class="zj"></v>
                            </v>
                            <v class="dqk"></v>
                            <v class="dql">
                                调价
                                <text class="dq6" v-if="diffAllPriceYuan > 0">{{ diffAllPriceYuan }}</text>
                                <text class="cmm" v-else-if="diffAllPriceYuan < 0">{{ diffAllPriceYuan }}</text>
                                <text v-else>{{ diffAllPriceYuan }}</text>
                            </v>
                        </v>
                    </v>
                    <block v-if="specList.length">
                        <v class="dp0" v-for="(skuItem, index) in specList" :key="index">
                            <v class="dqm">{{ index + 1 }}</v>

                            <v class="dqn">
                                <block v-if="specList.length > 1">
                                    <v @tap.native="Gs($event, { index })" :class="'by1 ' + (index === 0 ? 'dqo' : '')" :data-index="index">上移</v>
                                    <v @tap.native="Gt($event, { index })" :class="'by1 ' + (index === specList.length - 1 ? 'dqo' : '')" :data-index="index">下移</v>
                                    <v @tap.native="Gu($event, { index })" :class="'by1 ' + (index === 0 ? 'dqo' : '')" :data-index="index">置顶</v>
                                </block>
                                <v @tap.native="F7($event, { index })" class="by1" :data-index="index">删除</v>
                            </v>

                            <v class="dqp">
                                <v @tap.native="FZ($event, { index })" class="dqq" :data-index="index">
                                    <a mode="aspectFill" :src="skuItem.galleryItem.url" vClass="dqq" v-if="skuItem.galleryItem.url"></a>
                                    <a src="wx/5cc8" vClass="dqr" v-else></a>
                                </v>
                                <v class="dqs">
                                    <v @tap.native="Gm($event, { disabled: skuItem.skuId && disableEditName })" class="dqt" :data-disabled="skuItem.skuId && disableEditName">
                                        <input
                                            @blur="handleStandardBlur"
                                            @input="L"
                                            :class="'c8z ' + (skuItem.skuId && disableEditName ? 'dqu' : '')"
                                            :data-maxlength="30"
                                            :data-path="'specList[' + index + '].specDetailList[0].name'"
                                            :disabled="skuItem.skuId && disableEditName"
                                            placeholder="请输入角色名称，选填"
                                            placeholderClass="c"
                                            :value="skuItem.specDetailList[0].name"
                                        />
                                        <v class="dqv">{{ skuItem.specDetailList[0].name.length || 0 }}/30</v>
                                    </v>
                                    <v class="dqw">
                                        <v class="de4" v-if="isSingleBox">
                                            <v class="bz0">
                                                单价
                                                <text>*</text>
                                            </v>
                                            <v class="dq0 dq1">
                                                <input
                                                    @blur="handleStandardBlur"
                                                    @input="L"
                                                    class="dlx"
                                                    :data-path="'specList[' + index + '].priceInYuan'"
                                                    data-type="price"
                                                    placeholder="请输入"
                                                    placeholderClass="c"
                                                    type="digit"
                                                    :value="skuItem.priceInYuan"
                                                />
                                                <v class="agp">元</v>
                                            </v>
                                        </v>
                                        <v class="de4" v-else>
                                            <v class="bz0">调价</v>
                                            <v class="dqx">
                                                <v @tap.native="F5($event, { index })" class="cxm" :data-index="index">
                                                    <a src="wx/6895" vClass="dlp"></a>
                                                </v>
                                                <v @tap.native="Gn($event, { index })" class="dqy" :data-index="index">
                                                    <input
                                                        focus
                                                        @blur="Go"
                                                        @input="L"
                                                        class="dqz"
                                                        :data-index="index"
                                                        :data-path="'specList[' + index + '].diffAveragePriceYuan'"
                                                        data-type="price"
                                                        placeholder="请输入"
                                                        placeholderClass="c"
                                                        :value="skuItem.diffAveragePriceYuan"
                                                        v-if="curInputIndex === index"
                                                    />
                                                    <block v-else>
                                                        <text class="dq6" v-if="skuItem.diffAveragePriceYuan > 0">+{{ skuItem.diffAveragePriceYuan }}</text>
                                                        <text class="cmm" v-else-if="skuItem.diffAveragePriceYuan < 0">{{ skuItem.diffAveragePriceYuan }}</text>
                                                        <text v-else>{{ skuItem.diffAveragePriceYuan }}</text>
                                                    </block>
                                                </v>
                                                <v @tap.native="F6($event, { index })" class="cxm" :data-index="index">
                                                    <a src="wx/6018" vClass="dlp"></a>
                                                </v>
                                            </v>
                                        </v>
                                        <v class="de4">
                                            <v class="bz0">库存</v>
                                            <v :class="'dq0 ' + (isSingleBox ? 'dq1' : '')">
                                                <input
                                                    @blur="handleQuantityChange"
                                                    @input="handleQuantityChange"
                                                    class="dlx"
                                                    :data-index="index"
                                                    placeholder="不限"
                                                    placeholderClass="c"
                                                    type="number"
                                                    :value="skuItem.quantityType === 1 ? '' : skuItem.totalQuantity"
                                                />
                                                <v class="agp">件</v>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="dq2">
                                        <v v-if="isSingleBox"></v>
                                        <v class="agy" v-else>
                                            单价
                                            <text>¥{{ skuItem.priceInYuan }}</text>
                                        </v>
                                        <v class="dq3" v-if="skuItem.soldQuantity || skuItem.reserveQuantity">
                                            已团
                                            <text class="ll">{{ skuItem.soldQuantity || 0 }}</text>
                                            ，
                                            <block v-if="skuItem.reserveQuantity > 0">
                                                支付中
                                                <text class="ll">{{ skuItem.reserveQuantity || 0 }}</text>
                                                ，
                                            </block>
                                            剩余可售
                                            <text class="ll" v-if="skuItem.quantityType === 1">不限</text>
                                            <text class="ll" v-else>{{ skuItem.totalQuantity - skuItem.soldQuantity - skuItem.reserveQuantity }}</text>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </block>
                    <v class="tt" v-else>
                        <bw hintText="暂无角色" type="goods"></bw>
                    </v>
                    <v @tap.native="F8" class="dq4">
                        <a src="wx/0678" vClass="dq5"></a>
                        添加角色
                    </v>
                </v>
                <hw @confirm="handleConfirm" okText="保存" type="confirm">
                    <v @tap.native="FT" :class="'c16 ' + (showScrollToTop ? 'h4' : '')" slot="body"></v>
                </hw>
            </v>
            <p slow @close="Ga" :show="showSelectRolePanel" title="选择角色">
                <v class="dq7" slot="body">
                    <scroll-view scrollY class="dq8">
                        <v @tap.native="Gg($event, { index })" class="dq9" :data-index="index" v-for="(skuItem, index) in specList" :key="index">
                            <m :select="skuItem.isSelected"></m>

                            <v class="dq_">
                                <a mode="aspectFill" :src="skuItem.galleryItem.url || 'https://promotion.pddpic.com/promo/ktt/wx/9097.png.slim.png'" vClass="ax6"></a>
                                <v class="ax8">
                                    <v class="dq-">
                                        <text v-if="skuItem.specDetailList[0].name">{{ skuItem.specDetailList[0].name }}</text>
                                        <text class="dra" v-else>暂未填写角色名称</text>
                                    </v>
                                    <v class="drb">
                                        <v class="drc">
                                            库存
                                            <text>{{ skuItem.quantityType === 1 ? '不限' : skuItem.totalQuantity }}</text>
                                        </v>
                                        <v class="drd"></v>
                                        <v class="drc">
                                            单价
                                            <text>¥{{ skuItem.priceInYuan }}</text>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </scroll-view>
                    <v class="aya">
                        <v @tap.native="handleSelectAll" class="b0c">
                            <m :select="isAllSelect"></m>
                            <text>全选</text>
                        </v>
                        <v @tap.native="Gh" class="lm">选好了(已选{{ selectedNum }})</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <i overDialog show wxModal @cancel="Gd" @confirm="Gf" cancelText="取消" confirmText="保存" v-if="showBatchModalInfo.showModal">
                <v class="dre">
                    <v class="drf">
                        <block v-if="showBatchModalInfo.type === 'averagePrice'">设置均价</block>
                        <block v-else>批量设置</block>
                    </v>
                    <v class="drg" v-if="showBatchModalInfo.type === 'batch'">
                        <a src="wx/d0d1" vClass="azm"></a>
                        不填的项目将会保持不变
                    </v>
                    <v class="drh dri">
                        <v class="batch-desc">{{ showBatchModalInfo.type === 'batch' ? '单价' : '均价' }}</v>
                        <v class="drj">
                            <input
                                @blur="handleStandardBlur"
                                @input="L"
                                class="drl"
                                :cursorSpacing="56"
                                data-path="curAveragePrice"
                                data-type="price"
                                placeholder="请输入"
                                placeholderClass="c"
                                type="digit"
                                :value="curAveragePrice"
                            />
                            <text class="a4o">元</text>
                        </v>
                    </v>
                    <v class="drh" v-if="showBatchModalInfo.type !== 'averagePrice'">
                        <v class="batch-desc">{{ showBatchModalInfo.type === 'default' ? '配数' : '库存' }}</v>
                        <v class="drj drk">
                            <input @blur="Gb" @input="Gb" class="drl" :cursorSpacing="56" placeholder="请输入" placeholderClass="c" type="number" :value="curBatchQuantity" />
                            <text class="a4o">件</text>
                        </v>
                        <v @tap.native="Gc" class="drm">
                            <m :select="isUnlimit"></m>
                            <text>不限</text>
                        </v>
                    </v>
                </v>
            </i>
            <d2 show @cancel="F0" @chooseChange="F1" :options="optionsList" v-if="moreOperationPanelVisible"></d2>
            <ld
                @close="closeChangeCategoryModal"
                @submit="changeCategory"
                @update="queryCategory"
                :categoryList="categoryList"
                :goods="goodsInfo"
                :showChangeCategory="showChangeCategory"
            ></ld>
            <le
                @close="handleItemCountPanelClose"
                @confirm="handleLimitBuyConfirm"
                @numChange="handleLimitBuyCntChange"
                @optChange="handleMultiLimitBuyOption"
                :options="multiLimitBuyOptions"
                :range="multiLimitBuyRange"
                :show="showItemCountPanel"
                :values="limitBuyValues"
            ></le>
            <c @close="Gl" closeType="inner" v-if="showIntrDialog">
                <v class="drn">
                    <v class="dro">相关概念说明</v>
                    <v class="b9z">
                        <v class="cni">
                            <text>均价：</text>
                            商品所有角色平均价格，固定值，是单角色单价调整标准线。
                        </v>
                        <v class="cni">
                            <text>配数：</text>
                            代表商品盒数，设置后角色的库存会默认使用该值。
                        </v>
                        <v class="cni">
                            <text>调价：</text>
                            角色初始单价取均价，点击“-
                            +”可调整角色单价，调价显示的值是“每个角色相对均价涨价及降价”的汇总值，代表1盒商品在均价基础上涨价/降价多少。例如，商品下有2角色A和B，均价10元，当A+5元，B-10元时，总调价值为“-5”，代表1商品在均价基础上降价5元。
                        </v>
                    </v>
                </v>
            </c>
            <p slow @close="Gp" :show="showInitOperationPanel" title="添加商品">
                <v class="drp" slot="body">
                    <v class="drq">
                        <v class="drr">选择角色添加方式</v>
                        <v
                            @tap.native="changeValue($event, { path: 'selectRoleType', value: item.key })"
                            class="drs"
                            data-path="selectRoleType"
                            :data-value="item.key"
                            v-for="(item, index) in optionsList"
                            :key="index"
                        >
                            <m :select="item.key === selectRoleType"></m>

                            <v class="drt">{{ item.title }}</v>
                        </v>
                        <v class="bf4"></v>
                        <v class="drr">选择商品类型</v>
                        <v
                            @tap.native="changeValue($event, { log: item.log, path: 'isSingleBox', value: item.key })"
                            class="drs"
                            :data-log="item.log"
                            data-path="isSingleBox"
                            :data-value="item.key"
                            v-for="(item, index) in OP_GOODS_TYPE_LIST"
                            :key="index"
                        >
                            <m :select="item.key === isSingleBox"></m>

                            <v class="drt">
                                {{ item.title }}
                                <text>（{{ item.desc }}）</text>
                            </v>
                        </v>
                    </v>
                    <v class="jr">
                        <v @tap.native="Gq" class="btn">确定</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e;
var t = require('../../../@babel/runtime/w');
var i = require('../../../@babel/runtime/a');
var a = require('../../../c');
var s = require('../../c');
var o = require('../../$/kx');
var n = require('../../$/lk');
var r = [
    {
        title: '海报自动切图添加',
        key: 'auto'
    },
    {
        title: '上传图片添加（多选可批量添加）',
        key: 'album'
    },
    {
        title: '常用角色添加',
        key: 'ip'
    }
];
var l = function (e) {
    var { parentName: t = '', url: i = '', name: a = '' } = void 0 === e ? {} : e;
    return {
        showParentName: t || '角色',
        quantityType: 1,
        totalQuantity: s.U,
        galleryItem: {
            url: i
        },
        specDetailList: [
            {
                name: a,
                newAdd: true,
                parentName: t || '角色',
                specId: ''
            }
        ],
        diffAveragePriceYuan: 0,
        isOnSale: 1
    };
};
var c = 'averagePrice';
var d = 'default';
(0, a.f_)({
    pageProperties: s.l,
    behaviors: [a.s, a.Z, a.x],
    initProperties: {
        cancelGoodsEdit: null,
        tabsInfo: {},
        isQueryCategory: false,
        staticData: {
            originFrontSpecIdsMapSku: {},
            originSpecListStr: '[]'
        },
        skuInfoList: [],
        showParentName: '角色',
        setQuantityInfo: {
            totalQuantity: '',
            quantityType: 1
        }
    },
    data: {
        limitBuyValues: [0, 0],
        showItemCountPanel: false,
        isEdit: false,
        EditKey: s.E,
        EditConfigKey: s.m,
        SOURCE_TYPE: s.S,
        LIMIT_BUY_MUTLI_OPTIONS: s.L,
        multiLimitBuyOptions: [s.b, s.L[0]],
        startTime: 0,
        endTime: 0,
        isExpend: false,
        useLimitQuantity: false,
        ACTIVITY_TYPE: a.cm,
        activityType: a.cm.NORMAL,
        showChangeCategory: false,
        canEditSkuInfo: true,
        categoryList: [],
        disableMsg: '',
        isDeleteGoods: false,
        goodsInfo:
            ((e = {}),
            i(
                i(
                    i(
                        i(
                            i(i(i(i(i(i(e, s.E.goodsName, ''), s.E.goodsDesc, ''), s.E.picUrlList, []), 'videoList', []), 'itemContent', {}), 'quantityType', 1),
                            s.E.goodsActivityType,
                            0
                        ),
                        'goodsStatus',
                        s.n.DOING
                    ),
                    'marketPrice',
                    0
                ),
                'marketPriceYuan',
                ''
            ),
            i(
                i(
                    i(
                        i(
                            i(i(i(i(i(i(e, 'costPriceLowYuan', '0'), 'costPriceHighYuan', '0'), 'totalQuantity', 0), 'soldQuantity', 0), 'reserveQuantity', 0), 'quantity', 0),
                            'skuList',
                            []
                        ),
                        'sourceType',
                        s.S.DEFAULT
                    ),
                    'weight',
                    0
                ),
                'galleryUrl',
                []
            ),
            i(
                i(
                    i(
                        i(
                            i(
                                i(
                                    i(i(i(i(e, 'reserveQuantitySum', 0), 'priceInterval', []), 'specIdsMapSku', {}), 'skuInfoList', [
                                        {
                                            parentName: '角色',
                                            specList: [
                                                {
                                                    name: ''
                                                }
                                            ]
                                        }
                                    ]),
                                    s.E.multiLimitBuyIndex,
                                    [0, 0]
                                ),
                                'spikeStartTimeStr',
                                ''
                            ),
                            'spikeEndTimeStr',
                            ''
                        ),
                        'showSpikeStartTime',
                        ''
                    ),
                    'showSpikeEndTime',
                    ''
                ),
                s.E.marketPriceYuan,
                ''
            ),
            i(i(i(i(i(e, 'needGoToMulSku', false), 'goodsConfig', (0, s.o)()), 'labels', []), 'imageMark', null), 'averagePrice', null)),
        subActivityType: a.S.NORMAL,
        SUB_ACTIVITY_TYPE: a.S,
        collectionActivityNo: '',
        showAllSetting: false,
        specList: [],
        moreOperationPanelVisible: false,
        editSkuIndex: 0,
        optionsList: [],
        allocateNum: 0,
        showBatchModalInfo: {
            showModal: false,
            type: ''
        },
        curBatchQuantity: '',
        curAveragePrice: '',
        selectedNum: 0,
        isAllSelect: false,
        showSelectRolePanel: false,
        diffAllPriceYuan: '',
        showIntrDialog: false,
        curInputIndex: null,
        disableEditName: false,
        OP_GOODS_TYPE_LIST: [
            {
                key: false,
                title: '拼盒',
                desc: '可设置均价和配数',
                log: 9889637
            },
            {
                key: true,
                title: '单领',
                desc: '无需设置均价和配数',
                log: 9889638
            }
        ],
        isSingleBox: false,
        selectRoleType: r[0].key,
        isUnlimit: false,
        maxGoodsDescSize: s.P
    },
    methods: {
        onSign() {
            var { is_edit: e } = this.$query;
            var t = !!e;
            if (t) {
                this.s({
                    isEdit: t
                });
            }
            if (this.cancelGoodsEdit) {
                this.cancelGoodsEdit();
            }
            this.cancelGoodsEdit = a.J.listenOnce(107, (e) => {
                var {
                    startTime: i,
                    endTime: o,
                    goodsInfo: n,
                    activityType: l,
                    useLimitQuantity: c,
                    commissionConfigType: d,
                    multiLimitBuyRange: h,
                    tabsInfo: u,
                    collectionActivityNo: g,
                    transportChargeByWeight: p,
                    canEditSkuInfo: m = true,
                    originFrontSpecIdsMapSku: y,
                    disableMsg: f,
                    isDeleteGoods: v,
                    subActivityType: I,
                    status: L,
                    isModify: S
                } = e;
                this.tabsInfo = u;
                (0, a.c5)(this, 'staticData.originFrontSpecIdsMapSku', y);
                var T = (0, s.p)(n, {
                    isModify: t,
                    activityType: l,
                    commissionConfigType: d
                });
                var { skuInfoList: k, specIdsMapSku: w, averagePrice: P } = T;
                var b = (0, s.q)({
                    skuInfoList: k,
                    specIdsMapSku: w,
                    averagePrice: P
                });
                this.showParentName = (0, a.k)(b, '0.specList.0.parentName') || '角色';
                var E = {
                    startTime: i,
                    disableMsg: f,
                    isDeleteGoods: v,
                    endTime: o,
                    useLimitQuantity: c,
                    activityType: l,
                    commissionConfigType: d,
                    multiLimitBuyRange: h,
                    goodsInfo: T,
                    collectionActivityNo: g,
                    canEditSkuInfo: m,
                    transportChargeByWeight: p,
                    subActivityType: I,
                    specList: b,
                    disableEditName: S && L !== a.M.PREVIEW && n.goodsId
                };
                b.length
                    ? Object.assign(E, {
                          isSingleBox: !P && 0 !== P
                      })
                    : (this.Gr(),
                      Object.assign(E, {
                          optionsList: r.concat({
                              title: '直接添加',
                              key: 'addOne'
                          }),
                          showInitOperationPanel: true
                      }));
                this.s(E);
                this.queryCategory();
                this.Gk();
            });
        },
        onUnload() {
            if (this.cancelGoodsEdit) {
                this.cancelGoodsEdit();
            }
            a.J.cancel(194);
            a.J.cancel(196);
        },
        onPageScroll(e) {
            var { scrollTop: t } = e;
            this.g1(t);
        },
        g1: (0, a.bV)(function (e) {
            if (e >= 1800 !== this.showScrollToTop) {
                this.s({
                    showScrollToTop: e >= 1800
                });
            }
        }, 100),
        FT() {
            uni.pageScrollTo({
                scrollTop: 0
            });
        },
        queryCategory: (0, a._)(function () {
            var that = this;
            if (!that.isQueryCategory) {
                that.isQueryCategory = true;
                return (0, a.f)(that.$baseRequest(s.I).catch(a.e), function (i) {
                    that.isQueryCategory = false;
                    if (i && i.result) {
                        var { list: a = [] } = i.result;
                        var s = that.tabsInfo || [];
                        var n = {};
                        var r = (a || []).map((e) => {
                            var i = e.isSysDefault ? '更多好货' : e.categoryName;
                            var a = (0, o.t)(i);
                            n[a] = true;
                            return t(
                                t({}, e),
                                {},
                                {
                                    categoryName: i
                                }
                            );
                        });
                        var l = s.filter((e) => !n[e.categoryKey]);
                        that.s({
                            categoryList: l.concat(r)
                        });
                    }
                });
            }
        }),
        handleEditInputByKey(e) {
            var { editKey: t, value: s } = (0, a.g)(e);
            this.s(i({}, 'goodsInfo.' + t, s));
        },
        handleAddImage: (0, a._)(function () {
            var that = this;
            var {
                goodsInfo: { galleryUrl: t }
            } = that;
            return (0, a.a8)(
                (0, a.bH)(9 - t.length, {
                    anti: true,
                    area: 1048576,
                    gifEnable: true,
                    onSizeChange: (i) => {
                        var a = {
                            'goodsInfo.galleryUrl': [...t, ...i]
                        };
                        that.s(a);
                    }
                }).catch(a.e)
            );
        }),
        handleChangeImage: (0, a._)(function (e) {
            var that = this;
            var { index: i } = (0, a.g)(e);
            var {
                goodsInfo: { galleryUrl: s }
            } = that;
            return (0, a.f)(
                (0, a.bH)(1, {
                    area: 1048576,
                    anti: true,
                    gifEnable: true
                }).catch(a.e),
                function (e) {
                    if ((e = e || []) && e[0]) {
                        s.splice(i, 1, e[0]);
                        that.s({
                            'goodsInfo.galleryUrl': s
                        });
                    }
                }
            );
        }),
        handleDeleteGallery(e) {
            var { index: t } = (0, a.g)(e);
            var {
                goodsInfo: { galleryUrl: i }
            } = this;
            var s = [...i];
            s.splice(t, 1);
            this.s({
                'goodsInfo.galleryUrl': s
            });
        },
        handleGalleryUrlChange(e) {
            var { galleryUrl: t } = (0, a.g)(e);
            this.s({
                'goodsInfo.galleryUrl': t
            });
        },
        handleGoToImgMarkSet() {
            var { galleryUrl: e, imageMark: t, goodsId: i } = this.goodsInfo || {};
            var { collectionActivityNo: s } = this;
            a.J.cancel(194);
            a.J.trigger(194, {
                goodsImg: e && e.length > 0 ? e[0].url : '',
                imgMark: t,
                collectionActivityNo: s,
                goodsId: i
            });
            a.J.cancel(196);
            a.J.listen(196, (e) => {
                var { markInfo: t } = e;
                this.s({
                    'goodsInfo.imageMark': t
                });
            });
            (0, a.O)({
                url: a.L.imgMarkSet
            });
        },
        FU() {
            this.s({
                showAllSetting: true
            });
        },
        appendVideoByUnique(e) {
            var { url: t, localCover: i, tmpFilePath: s } = (0, a.g)(e);
            this.s({
                'goodsInfo.videoList': [
                    {
                        videoUrl: t,
                        localCover: i,
                        tmpFilePath: s
                    }
                ]
            });
        },
        handleDeleteVideo() {
            this.s({
                'goodsInfo.videoList': [],
                isPlaying: false
            });
        },
        handleSelectBarClick(e) {
            var { goodsInfo: t, EditKey: i, EditConfigKey: o, multiLimitBuyOptions: n } = this;
            if (t.goodsConfig[i.multiLimitBuyIndex][o.canEdit]) {
                var { editKey: r } = (0, a.g)(e);
                this.s({
                    showItemCountPanel: true,
                    limitBuyValues: t[i.multiLimitBuyIndex]
                });
                if (-1 === this.goodsInfo[i.multiLimitBuyIndex].findIndex((e) => !!e)) {
                    this.s({
                        multiLimitBuyOptions: (0, s.r)(t, r, n)
                    });
                }
            } else {
                var l = t.goodsConfig[i.multiLimitBuyIndex][o.disableMessage];
                if (l) {
                    this.$showToast({
                        title: l
                    });
                }
            }
        },
        handleItemCountPanelClose() {
            this.s({
                showItemCountPanel: false
            });
        },
        handleMultiLimitBuyOption(e) {
            var { value: t, values: i } = (0, a.g)(e);
            this.s({
                limitBuyValues: i,
                multiLimitBuyOptions: (0, s.s)(this.multiLimitBuyOptions, t)
            });
        },
        handleLimitBuyCntChange(e) {
            var { values: t } = (0, a.g)(e);
            this.s({
                limitBuyValues: t
            });
        },
        handleLimitBuyConfirm() {
            this.s(i(i({}, 'goodsInfo.' + s.E.multiLimitBuyIndex, this.limitBuyValues), 'showItemCountPanel', false));
        },
        FV(e) {
            var { value: t } = (0, a.g)(e);
            var i = {
                'goodsInfo.goodsActivityType': t ? 1 : 0
            };
            var { goodsInfo: s } = this;
            if (t) {
                var o = (0, a.hl)(2);
                var n = (0, a.hl)(5);
                i['goodsInfo.spikeStartTimeStr'] = o;
                i['goodsInfo.spikeEndTimeStr'] = n;
                i['goodsInfo.showSpikeStartTime'] = (o || '').replace(/-/g, '.');
                i['goodsInfo.showSpikeEndTime'] = (n || '').replace(/-/g, '.');
            } else {
                i['goodsInfo.spikeStartTimeStr'] = '';
                i['goodsInfo.spikeEndTimeStr'] = '';
                i['goodsInfo.showSpikeStartTime'] = '';
                i['goodsInfo.showSpikeEndTime'] = '';
            }
            Object.keys(s.specIdsMapSku || []).forEach((e) => {
                i['goodsInfo.specIdsMapSku.' + e + '.goodsActivityType'] = t ? 1 : 0;
            });
            this.s(i);
        },
        validateGoodsTimeRange(e, t) {
            var { startTime: i, endTime: s } = this;
            var o = new a.bN();
            o.add('isBeforeReferenceTime', e, i, '秒杀开始时间需晚于团购开始时间');
            o.add('isBeforeReferenceTime', s, t, '秒杀结束时间需早于团购结束时间');
            o.add('isBeforeOrEqualReferenceTime', t, e, '秒杀开始时间需早于秒杀结束时间');
            var n = o.validate();
            if (!n) {
                return true;
            }
            this.$showToast({
                title: n
            });
        },
        FW(e) {
            var { value: t } = e.detail || {};
            var { goodsInfo: i } = this;
            var { spikeStartTimeStr: a, spikeEndTimeStr: s } = i;
            var o = (0, n.f)(t);
            var r = (0, n.f)(a);
            var l = this.validateGoodsTimeRange(r, o);
            var c = {};
            var d = (t || '').replace(/-/g, '.');
            l ? ((c['goodsInfo.spikeEndTimeStr'] = t), (c['goodsInfo.showSpikeEndTime'] = d)) : (c['goodsInfo.spikeEndTimeStr'] = s);
            this.s(c);
        },
        FX(e) {
            var { value: t } = e.detail || {};
            var { goodsInfo: i } = this;
            var { spikeStartTimeStr: a, spikeEndTimeStr: s } = i;
            var o = (0, n.f)(t);
            var r = (0, n.f)(s);
            var l = this.validateGoodsTimeRange(o, r);
            var c = {};
            var d = (t || '').replace(/-/g, '.');
            l ? ((c['goodsInfo.spikeStartTimeStr'] = t), (c['goodsInfo.showSpikeStartTime'] = d)) : (c['goodsInfo.spikeStartTimeStr'] = a);
            this.s(c);
        },
        handleEditItemClick(e) {
            var { editKey: t } = (0, a.g)(e);
            var {
                goodsInfo: { goodsConfig: i },
                isDeleteGoods: o
            } = this;
            var { [s.m.canEdit]: n, [s.m.disableMessage]: r } = i[t];
            return (
                !!(n || (t === s.E.skuInfoList && o)) ||
                (this.$showToast({
                    title: r
                }),
                false)
            );
        },
        showCategory(e) {
            if (this.handleEditItemClick(e)) {
                this.s({
                    showChangeCategory: true
                });
            }
        },
        closeChangeCategoryModal() {
            this.s({
                showChangeCategory: false
            });
        },
        changeCategory(e) {
            var { categoryName: t } = (0, a.g)(e);
            this.s({
                'goodsInfo.displayCategoryName': '',
                'goodsInfo.categoryName': t
            });
        },
        gotoAddLabel(e) {
            (this.handleEditItemClick && !this.handleEditItemClick(e)) ||
                (a.J.cancel(101),
                a.J.trigger(100, {
                    labelList: (0, a.dB)((0, a.k)(this, 'goodsInfo.labels') || [])
                }),
                a.J.listen(101, (e) => {
                    var { labelList: t } = e;
                    this.s({
                        'goodsInfo.labels': t
                    });
                }),
                (0, a.O)({
                    url: a.L.addLabel
                }));
        },
        _FY: (0, a._)(function (e) {
            var that = this;
            return (0, a.f)(
                (0, a.bH)(1, {
                    area: 1048576,
                    anti: true
                }),
                function (a) {
                    var s = (a = a || [])[0];
                    if (s) {
                        that.s(i({}, 'specList[' + e + '].galleryItem', s));
                    }
                }
            );
        }),
        FZ(e) {
            var { index: t, disable: i } = (0, a.g)(e);
            if (!i) {
                var { specList: s } = this;
                (0, a.k)(s, t + '.galleryItem.url')
                    ? this.s({
                          moreOperationPanelVisible: true,
                          editSkuIndex: t,
                          optionsList: ['查看大图', '替换', '删除']
                      })
                    : this._FY(t);
            }
        },
        F0() {
            this.s({
                moreOperationPanelVisible: false
            });
        },
        F1(e) {
            var { key: t } = (0, a.g)(e);
            var { editSkuIndex: s, specList: o, isSingleBox: n } = this;
            this.F0();
            '查看大图' === t
                ? a.w.previewImage({
                      urls: o.map((e) => (0, a.k)(e, 'galleryItem.url')).filter((e) => e),
                      current: o[s].galleryItem.url
                  })
                : '替换' === t
                ? this._FY(s)
                : '删除' === t
                ? this.s(i({}, 'specList[' + s + '].galleryItem', {}))
                : 'auto' === t
                ? this.F3()
                : 'album' === t
                ? this.F4()
                : 'addOne' === t
                ? (this.$click({
                      page_el_sn: 9855675
                  }),
                  this.F8(),
                  n ||
                      this.s({
                          showBatchModalInfo: {
                              showModal: true,
                              type: d
                          }
                      }))
                : 'ip' === t && this.F2();
        },
        F2() {
            var that = this;
            this.$click({
                page_el_sn: 9868954
            });
            var {
                specList: t,
                goodsInfo: { goodsName: i }
            } = this;
            var s = Math.max(150 - t.length, 0);
            s
                ? (this.$eventChannel.cancel(366),
                  this.$eventChannel.on(
                      366,
                      (0, a._)(function (t) {
                          var { seriesSn: o, seriesName: n, isRole: r, roleNameList: l } = t;
                          return (0, a.D)(function () {
                              if (!r) {
                                  return (0, a.f)(
                                      that
                                          .$baseRequest({
                                              url: '/api/ktt_gateway/acg/group/source/query_detail',
                                              $c: true,
                                              data: {
                                                  series_no: o,
                                                  size: s
                                              }
                                          })
                                          .catch(a.e),
                                      function (t) {
                                          var s = ((0, a.k)(t, 'result.list') || []).map((e) => ({
                                              url: e.thumbUrl,
                                              name: e.name
                                          }));
                                          if (s.length) {
                                              that.s({
                                                  'goodsInfo.goodsName': i ? i + '；' + n : n
                                              });
                                          }
                                          that.F9(s);
                                      }
                                  );
                              }
                              var t = (l || []).map((e) => ({
                                  name: e
                              }));
                              that.F9(t);
                          });
                      })
                  ),
                  (0, a.O)({
                      url: a.L.acgSelectGoodsIp
                  }))
                : this.$showToast({
                      title: '不能超过150个角色'
                  });
        },
        F3: (0, a._)(function () {
            var that = this;
            that.$click({
                page_el_sn: 9855673
            });
            var { specList: t } = that;
            return (0, a.f)(
                (0, a.bH)(1, {
                    sourceType: ['album'],
                    anti: true,
                    isRect: false
                }).catch(a.e),
                function (i) {
                    if ((i = i || []) && i[0]) {
                        var { url: s } = i[0];
                        that.$eventChannel.cancel(364);
                        that.$eventChannel.cancel(365);
                        that.$eventChannel.emitPromise(364, {
                            posterUrl: s,
                            canAddCount: Math.max(150 - t.length, 0)
                        });
                        that.$eventChannel.on(365, (t) => {
                            var { imgUrls: i } = t;
                            that.F9(i);
                        });
                        (0, a.O)({
                            url: a.L.acgPosterSliceImage
                        });
                    }
                }
            );
        }),
        F4: (0, a._)(function () {
            var that = this;
            that.$click({
                page_el_sn: 9855674
            });
            var { specList: t } = that;
            if (!(t.length >= 150)) {
                var i = Math.min(150 - t.length, 20);
                return (0, a.f)(
                    (0, a.bH)(i, {
                        sourceType: ['album'],
                        anti: true,
                        useChooseMedia: true,
                        area: 1048576
                    }).catch(a.e),
                    function (t) {
                        var i = (t = t || []).filter((e) => e.finished && e.url);
                        that.F9(i);
                    }
                );
            }
            that.$showToast({
                title: '不能超过150个角色'
            });
        }),
        F5(e) {
            var { index: t } = (0, a.g)(e);
            var {
                specList: o,
                goodsInfo: { averagePriceYuan: n }
            } = this;
            var { diffAveragePriceYuan: r } = o[t] || {};
            var l = (0, s.z)(r) - (0, s.z)('0.5');
            var c = ((0, s.z)(n) || 0) + l;
            c <= 0
                ? this.$showToast({
                      title: '单价必须大于0'
                  })
                : (this.s(i(i({}, 'specList[' + t + '].diffAveragePriceYuan', (0, s.t)(l)), 'specList[' + t + '].priceInYuan', (0, s.t)(c))), this.Gk());
        },
        F6(e) {
            var { index: t } = (0, a.g)(e);
            var {
                specList: o,
                goodsInfo: { averagePriceYuan: n }
            } = this;
            var { diffAveragePriceYuan: r } = o[t] || {};
            var l = (0, s.z)(r) + (0, s.z)('0.5');
            var c = ((0, s.z)(n) || 0) + l;
            this.s(i(i({}, 'specList[' + t + '].diffAveragePriceYuan', (0, s.t)(l)), 'specList[' + t + '].priceInYuan', (0, s.t)(c)));
            this.Gk();
        },
        handleQuantityChange(e) {
            var { index: t, value: o } = (0, a.g)(e);
            var { totalQuantity: n, quantityType: r } = (0, s.u)(o);
            this.s(i(i({}, 'specList[' + t + '].totalQuantity', n), 'specList[' + t + '].quantityType', r));
        },
        F7: (0, a._)(function (e) {
            var that = this;
            var { index: i } = (0, a.g)(e);
            var { specList: s } = that;
            return (0, a.f)(
                that.$showModal({
                    content: '确定删除角色吗？',
                    confirmText: '确定',
                    cancelText: '取消'
                }),
                function (e) {
                    if (e.confirm) {
                        that.$showToast({
                            title: '删除成功'
                        });
                        s.splice(i, 1);
                        that.s({
                            specList: s
                        });
                        that.Gk();
                    }
                }
            );
        }),
        caculateSpecList() {
            var e = (0, s.v)(this.specList);
            var t = (0, s.q)({
                skuInfoList: this.skuInfoList,
                frontSpecIdsMapSku: (0, s.w)(e)
            });
            var i = this.staticData.originFrontSpecIdsMapSku || {};
            t.forEach((e) => {
                (0, s.x)(e, i[(0, s.y)(e.specDetailList)]);
            });
            if (1 === t.length && 1 === Object.keys(i).length) {
                (0, s.x)(t[0], Object.values(i)[0]);
            }
            this.s({
                specList: t
            });
        },
        F8() {
            var {
                specList: e,
                goodsInfo: { averagePriceYuan: t }
            } = this;
            if (e.length >= 150) {
                this.$showToast({
                    title: '不能超过150个角色'
                });
            } else {
                var { totalQuantity: i, quantityType: a } = this.setQuantityInfo;
                var s = Object.assign(
                    {},
                    l({
                        parentName: this.showParentName
                    }),
                    {
                        priceInYuan: t || '0',
                        totalQuantity: i,
                        quantityType: a
                    }
                );
                this.s({
                    specList: e.concat(s)
                });
                this.Gk();
            }
        },
        F9(e) {
            if (e.length) {
                var {
                    specList: i,
                    goodsInfo: { averagePriceYuan: a },
                    isSingleBox: s
                } = this;
                var { totalQuantity: o, quantityType: n } = this.setQuantityInfo;
                var r = (e || []).map((e) => {
                    var { url: i = '', name: s = '' } = e;
                    return t(
                        t(
                            {},
                            l({
                                parentName: this.showParentName,
                                url: i,
                                name: s
                            })
                        ),
                        {},
                        {
                            priceInYuan: a || '0',
                            totalQuantity: o,
                            quantityType: n
                        }
                    );
                });
                var c = {
                    specList: i.concat(r)
                };
                a ||
                    s ||
                    Object.assign(c, {
                        showBatchModalInfo: {
                            showModal: true,
                            type: d
                        }
                    });
                this.s(c);
                this.Gk();
            }
        },
        F_() {
            var { specList: e } = this;
            e.length
                ? (e.forEach((e) => {
                      e.isSelected = false;
                  }),
                  this.s({
                      showSelectRolePanel: true,
                      specList: e,
                      isAllSelect: false,
                      selectedNum: 0
                  }))
                : this.$showToast({
                      title: '请先添加角色'
                  });
        },
        Ga() {
            this.s({
                showSelectRolePanel: false
            });
        },
        Gb(e) {
            var { value: t } = (0, a.g)(e);
            var { totalQuantity: i } = (0, s.u)(t);
            this.s({
                curBatchQuantity: t ? i : '',
                isUnlimit: false
            });
        },
        Gc() {
            this.s({
                curBatchQuantity: '',
                isUnlimit: !this.isUnlimit
            });
        },
        Gd() {
            this.s({
                'showBatchModalInfo.showModal': false
            });
        },
        Ge(e) {
            var { value: t } = (0, a.g)(e);
            this.s({
                curAveragePrice: t
            });
        },
        Gf() {
            var { showBatchModalInfo: e, curBatchQuantity: o, curAveragePrice: n, specList: r, isUnlimit: l, goodsInfo: h } = this;
            var { totalQuantity: u, quantityType: g } = (0, s.u)(l ? '' : o);
            var p = new a.bN();
            var m = {};
            if ('batch' === e.type) {
                p.add('required', o || l || n, '请输入至少一项');
                if (n) {
                    p.add('shouldBePrice', n, '请输入正确的单价');
                }
                var y = p.validate();
                if (y) {
                    return void this.$showToast({
                        title: y
                    });
                }
                r.forEach((e, t) => {
                    var { isSelected: a } = e;
                    if (a && (l || o)) {
                        Object.assign(m, i(i({}, 'specList[' + t + '].quantityType', g), 'specList[' + t + '].totalQuantity', u));
                    }
                    if (a && n) {
                        Object.assign(
                            m,
                            i(i({}, 'specList[' + t + '].priceInYuan', n), 'specList[' + t + '].diffAveragePriceYuan', (0, s.t)((0, s.z)(n) - (0, s.z)(h.averagePriceYuan || '0')))
                        );
                    }
                });
            } else {
                if (n) {
                    p.add('shouldBePrice', n, '请输入正确的均价', true);
                }
                if (e.type === d) {
                    p.add('required', o || l, '请设置配数');
                }
                var f = p.validate();
                if (f) {
                    return void this.$showToast({
                        title: f
                    });
                }
                Object.assign(m, {
                    'goodsInfo.averagePriceYuan': n || '0'
                });
                if (e.type === d) {
                    this.setQuantityInfo = {
                        totalQuantity: u,
                        quantityType: g
                    };
                }
                r.forEach((t, a) => {
                    var { diffAveragePriceYuan: o } = t;
                    if (e.type === d) {
                        Object.assign(m, i(i({}, 'specList[' + a + '].quantityType', g), 'specList[' + a + '].totalQuantity', u));
                    }
                    (e.type !== c && e.type !== d) ||
                        (parseFloat(o)
                            ? Object.assign(m, i({}, 'specList[' + a + '].priceInYuan', (0, s.t)((0, s.z)(o) + (0, s.z)(n || '0'))))
                            : Object.assign(m, i(i({}, 'specList[' + a + '].diffAveragePriceYuan', 0), 'specList[' + a + '].priceInYuan', n || '0')));
                });
            }
            this.s(
                t(
                    {
                        'showBatchModalInfo.showModal': false,
                        showSelectRolePanel: false
                    },
                    m
                )
            );
            this.Gk();
        },
        Gg(e) {
            var { index: t } = (0, a.g)(e);
            var { specList: i } = this;
            var s = i[t].isSelected;
            i[t].isSelected = !s;
            var o = i.filter((e) => e.isSelected).length;
            this.s({
                specList: i,
                selectedNum: o,
                isAllSelect: o === i.length
            });
        },
        handleSelectAll() {
            var { specList: e, isAllSelect: t } = this;
            e.forEach((e) => {
                e.isSelected = !t;
            });
            this.s({
                specList: e,
                isAllSelect: !t,
                selectedNum: t ? 0 : e.length
            });
        },
        Gh() {
            var { selectedNum: e } = this;
            e
                ? this.s({
                      showBatchModalInfo: {
                          showModal: true,
                          type: 'batch'
                      },
                      curBatchQuantity: '',
                      curAveragePrice: '',
                      isUnlimit: false
                  })
                : this.$showToast({
                      title: '请选择角色'
                  });
        },
        Gi() {
            this.s({
                showBatchModalInfo: {
                    showModal: true,
                    type: c
                },
                curAveragePrice: ''
            });
        },
        Gj() {
            var { specList: e } = this;
            e.length >= 150
                ? this.$showToast({
                      title: '不能超过150个角色'
                  })
                : this.s({
                      optionsList: r,
                      moreOperationPanelVisible: true
                  });
        },
        validateSpec() {
            var { specList: e } = this;
            var t = {};
            for (var i in e) {
                var s = e[i] || {};
                var { priceInYuan: o, totalQuantity: n = 0, soldQuantity: r = 0, reserveQuantity: l = 0, quantityType: c = 1, specDetailList: d } = s;
                var h = parseFloat(i) + 1;
                var u = new a.bN({
                    errorPrefix: '角色' + h
                });
                var g = ((0, a.k)(d, '0.name') || '').trim();
                u.add('required', o, '未设置单价');
                u.add('shouldBePrice', o, '单价不正确');
                g || ((d[0].name = String(h)), (g = String(h)));
                u.add('maxValue', g.length, 30, '名称不能大于30个字');
                var p = parseInt(n || 0, 10) - parseInt(r || 0, 10) - parseInt(l || 0, 10);
                u.add('onlyNumber', n, '库存输入不正确');
                if (1 !== c) {
                    u.add('minValue', p, 0, '剩余库存不能小于0');
                }
                u.add('required', !t[g], '与角色' + t[g] + '名称相同');
                t[g] = h;
                var m = u.validate();
                if (m) {
                    this.$showToast({
                        title: m
                    });
                    return false;
                }
            }
            return true;
        },
        generateSpecId(e) {
            var i = {};
            e.forEach((e) => {
                var { parentName: t, specList: a } = e;
                if (t) {
                    i[t] = [];
                    a.forEach((e) => {
                        var { name: a } = e;
                        var s = a.replace(/^\s*/g, '');
                        if (s) {
                            i[t].push(s);
                        }
                    });
                }
            });
            this.$showLoading();
            return (0, s.C)(i)
                .then((i) => {
                    this.$hideLoading();
                    var a = (e || []).map((e) => {
                        var a = e.parentName;
                        var s = i[a] || [];
                        return t(
                            t({}, e),
                            {},
                            {
                                parentName: a,
                                specList: s
                            }
                        );
                    });
                    this.skuInfoList = a;
                    this.caculateSpecList();
                })
                .catch((t) => {
                    this.$hideLoading();
                    this.$showToast({
                        title: '创建角色失败，请重试'
                    });
                    this.skuInfoList = e;
                    Promise.reject(t);
                });
        },
        handleConfirm() {
            var { specList: e, goodsInfo: t, isSingleBox: i, maxGoodsDescSize: o } = this;
            var { averagePriceYuan: n, goodsName: r, galleryUrl: l, goodsDesc: c } = t || {};
            var d = new a.bN();
            d.add('required', r, '请填写商品名称');
            d.add('maxLength', r, 120, '商品名称最大长度不能超过120个字');
            d.add('maxLength', l, 9, '请最多上传9张商品图片');
            d.add('maxLength', c, o, '商品描述不能超过' + o + '个字');
            d.add('required', e.length, '请添加角色');
            d.add('maxValue', e.length, 150, '不能超过150个角色');
            if (n && !i) {
                d.add('shouldBePrice', n, '均价设置不正确', true);
            }
            var h = d.validate();
            if (h)
                this.$showToast({
                    title: h
                });
            else if (this.validateSpec()) {
                var u = [
                    {
                        parentName: this.showParentName,
                        specList: e.map((e) => e.specDetailList[0])
                    }
                ];
                this.generateSpecId(u)
                    .then(() => {
                        var e = (0, s.v)(this.specList);
                        var o = (0, s.D)((0, s.F)(e), t);
                        Object.keys(o).forEach((e) => {
                            t[e] = o[e];
                        });
                        var r = (0, s.H)(t);
                        a.J.triggerOnce(106, {
                            goodsInfo: Object.assign(r, {
                                averagePrice: i ? null : Math.round(100 * parseFloat(n)) || 0
                            })
                        });
                        (0, a.dy)();
                    })
                    .catch(a.e);
            }
        },
        Gk() {
            var {
                specList: e,
                goodsInfo: { averagePriceYuan: t }
            } = this;
            var i = (0, s.z)(t) || 0;
            var a = 0;
            (e || []).forEach((e) => {
                var { priceInYuan: t } = e;
                a += (0, s.z)(t) || 0;
            });
            this.s({
                diffAllPriceYuan: (0, s.t)(a - i * e.length)
            });
        },
        Gl() {
            this.s({
                showIntrDialog: !this.showIntrDialog
            });
        },
        Gm(e) {
            var { disabled: t } = (0, a.g)(e);
            if (t) {
                this.$showToast({
                    title: '团购发布后不可修改角色名称'
                });
            }
        },
        Gn(e) {
            var { index: t } = (0, a.g)(e);
            this.s({
                curInputIndex: t
            });
        },
        Go(e) {
            var { index: t, value: o } = (0, a.g)(e);
            var {
                goodsInfo: { averagePriceYuan: n = '0' }
            } = this;
            var r = o.trim();
            var l = String(r);
            if (0 === l.indexOf('-')) {
                l = l.slice(1);
            }
            /^[0-9.]+$/gi.test(l) ||
                this.$showToast({
                    title: '请输入正确的数字'
                });
            var c = (0, s.t)(100 * parseFloat(r)) || 0;
            this.s(i(i(i({}, 'specList[' + t + '].diffAveragePriceYuan', c), 'specList[' + t + '].priceInYuan', (0, s.t)((0, s.z)(n) + (0, s.z)(c))), 'curInputIndex', null));
            this.Gk();
        },
        Gp() {
            this.s({
                showInitOperationPanel: false
            });
        },
        changeValue(e) {
            var { path: t, value: s, log: o } = (0, a.g)(e);
            if (o) {
                this.$click({
                    page_el_sn: o
                });
            }
            this.s(i({}, t, s));
        },
        Gq() {
            var { selectRoleType: e, isSingleBox: t } = this;
            this.setCloudStorage({
                scene: 129,
                data: t
            });
            this.F1({
                detail: {
                    key: e
                }
            });
            this.s({
                showInitOperationPanel: false
            });
        },
        Gr: (0, a._)(function () {
            var that = this;
            return (0, a.f)(that.getCloudStorage(129).catch(a.e), function (t) {
                that.s({
                    isSingleBox: !!t
                });
            });
        }),
        Gs(e) {
            var { index: t } = (0, a.g)(e);
            if (0 !== t) {
                var { specList: i } = this;
                i.splice(t - 1, 0, ...i.splice(t, 1));
                this.s({
                    specList: i
                });
            }
        },
        Gt(e) {
            var { specList: t } = this;
            var { index: i } = (0, a.g)(e);
            if (i !== t.length - 1) {
                t.splice(i + 1, 0, ...t.splice(i, 1));
                this.s({
                    specList: t
                });
            }
        },
        Gu(e) {
            var { specList: t } = this;
            var { index: i } = (0, a.g)(e);
            if (0 !== i) {
                t.splice(0, 0, ...t.splice(i, 1));
                this.s({
                    specList: t
                });
            }
        }
    }
});
</script>
<style>
.dpk {
    align-items: center;
    border-bottom: 1px solid #f4f4f4;
    display: flex;
    font-size: 32rpx;
    justify-content: space-around;
    line-height: 44rpx;
    padding: 24rpx 32rpx;
}
.dpk .b42 {
    color: #151516;
    flex-shrink: 0;
    width: 176rpx;
}
.dpk .c2w {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    line-height: 52rpx;
}
.dpk .c2w,
.dpk .c2w .c {
    flex-grow: 1;
}
.dpk .c2w .dpl {
    display: flex;
    flex-grow: 1;
}
.dpk .c2w .dpl .dpm {
    background-color: rgba(7, 193, 96, 0.08);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: 26rpx;
    line-height: 28rpx;
    margin-right: 16rpx;
    padding: 12rpx 16rpx;
}
.dpk .d {
    flex-shrink: 0;
    margin-left: 8rpx;
}
.do0 {
    position: sticky;
    position: -webkit-sticky;
    width: 100%;
    z-index: 99;
}
.do0,
.dp4 {
    background: #fff;
}
.dp4 .xe {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    min-height: 96rpx;
    padding: 0 32rpx;
}
.dp4 .xe.dp5 {
    display: block;
}
.dp4 .xe.dp5,
.dp4 .xe.dp6 {
    padding: 32rpx;
}
.dp4 .xe .de0 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.dp4 .xe .boe {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.dp4 .xe .boe.a58 {
    flex-shrink: 0;
    width: 176rpx;
}
.dp4 .xe .boe text {
    color: #fa5151;
}
.dp4 .xe .cuu {
    align-items: center;
    display: flex;
    height: 80rpx;
    line-height: 1;
    width: 500rpx;
}
.dp4 .xe .c2y,
.dp4 .xe .cuu {
    color: #58595b;
    font-size: 30rpx;
}
.dp4 .xe .c2y {
    line-height: 44rpx;
    max-height: 450rpx;
    width: 510rpx;
}
.dp4 .xe .c_a {
    justify-content: space-between;
}
.dp4 .xe .c_a,
.dp4 .xe .c_a .dp7 {
    align-items: center;
    display: flex;
}
.dp4 .xe .c_a .dp8 {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 12rpx;
}
.dp4 .xe .c_a .dp8 .dp9 {
    color: #151516;
}
.dp4 .xe .c_a .don {
    color: var(--theme-color-green, #07c160);
    font-size: 30rpx;
    line-height: 1;
}
.dp4 .xe .dof {
    margin-top: 24rpx;
}
.dp4 .xe .dof .dod,
.dp4 .xe .dof .doe {
    height: 118rpx;
    width: 118rpx;
}
.dp4 .xe .c2w {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-grow: 1;
    font-size: 30rpx;
    justify-content: flex-end;
    position: relative;
}
.dp4 .xe .c2w .cyy {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
}
.dp4 .xe .dp_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9449.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 12rpx;
    width: 24rpx;
}
.dp4 .dp- {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
}
.dp4 .dp- .dqa {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6966.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 4rpx;
    width: 26rpx;
}
.dqb {
    background: #fff;
    padding: 32rpx;
    position: relative;
}
.dqb:after {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    height: 1px;
    left: 32rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.dqb .bfw {
    font-size: 32rpx;
    width: 300rpx;
}
.dqb .dqc,
.dqb .dqd {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.dqb .dqd {
    margin-top: 16rpx;
}
.dqb .dqd .bl_,
.dqb .dqd .cnc {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
    line-height: 66rpx;
    width: 292rpx;
}
.dqb ._w {
    background-color: #9c9c9c;
    height: 1px;
    width: 20rpx;
}
.dqe {
    background: #fff;
    margin-top: 16rpx;
    padding-bottom: 32rpx;
}
.dqe .af- {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.dqe .af-,
.dqe .af- .dqf {
    align-items: center;
    display: flex;
}
.dqe .af- .dqf {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.dqe .af- .dqf .cni {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ae5a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 8rpx;
    width: 26rpx;
}
.dqe .af- .dqg,
.dqe .af- .dqg .dnp {
    align-items: center;
    display: flex;
}
.dqe .af- .dqg .dnp {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #151516;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 16rpx;
    width: 170rpx;
}
.dqe .af- .dqg .dnp .dqh {
    height: 26rpx;
    margin-right: 8rpx;
    width: 26rpx;
}
.dqe .af- .dqg .dnp.dqi {
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
    width: 222rpx;
}
.dqe .dqj {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 90rpx;
}
.dqe .dqj .dqk {
    background: rgba(0, 0, 0, 0.16);
    flex-shrink: 0;
    height: 28rpx;
    width: 2rpx;
}
.dqe .dqj .dql {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    line-height: 1;
    width: 50%;
}
.dqe .dqj .dql text {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin-left: 8rpx;
}
.dqe .dqj .dql .zj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/63bf.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 8rpx;
    width: 26rpx;
}
.dqe .dp0 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 12rpx;
    margin: 24rpx auto 0;
    padding: 24rpx;
    position: relative;
    width: 686rpx;
}
.dqe .dp0 .dqm {
    background: #d7f5e5;
    border-radius: 12rpx 0 12rpx 0;
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    height: 42rpx;
    left: 0;
    line-height: 42rpx;
    min-width: 56rpx;
    padding: 0 12rpx;
    position: absolute;
    text-align: center;
    top: 0;
}
.dqe .dp0 .dqn {
    align-items: center;
    display: flex;
    justify-content: flex-end;
    width: 100%;
}
.dqe .dp0 .dqn .by1 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 24rpx;
    width: 76rpx;
}
.dqe .dp0 .dqn .by1.dqo {
    opacity: 0.5;
}
.dqe .dp0 .dqp {
    align-items: flex-start;
    display: flex;
    justify-content: space-between;
    margin-top: 24rpx;
}
.dqe .dp0 .dqq,
.dqe .dp0 .dqr {
    border-radius: 8rpx;
    height: 116rpx;
    width: 116rpx;
}
.dqe .dp0 .dqs .dqt {
    align-items: center;
    background: #fff;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 66rpx;
    justify-content: space-between;
    padding: 0 16rpx;
    width: 506rpx;
}
.dqe .dp0 .dqs .dqt .c8z {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 64rpx;
    line-height: 1;
    width: 380rpx;
}
.dqe .dp0 .dqs .dqt .c8z.dqu {
    opacity: 0.4;
}
.dqe .dp0 .dqs .dqt .dqv {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 1;
}
.dqe .dp0 .dqs .dqw {
    justify-content: space-between;
    margin-top: 16rpx;
}
.dqe .dp0 .dqs .dqw,
.dqe .dp0 .dqs .dqw .de4 {
    align-items: center;
    display: flex;
}
.dqe .dp0 .dqs .dqw .bz0 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
}
.dqe .dp0 .dqs .dqw .bz0 text {
    color: #ff6722;
}
.dqe .dp0 .dqs .dqw .dqx {
    align-items: center;
    background: #fff;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    margin-left: 8rpx;
}
.dqe .dp0 .dqs .dqw .dqx .cxm {
    align-items: center;
    display: flex;
    height: 66rpx;
    justify-content: center;
    width: 54rpx;
}
.dqe .dp0 .dqs .dqw .dqx .cxm .dlp {
    height: 30rpx;
    width: 30rpx;
}
.dqe .dp0 .dqs .dqw .dqx .dqy {
    align-items: center;
    border-left: 1px solid rgba(0, 0, 0, 0.16);
    border-right: 1px solid rgba(0, 0, 0, 0.16);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 66rpx;
    justify-content: center;
    line-height: 1;
    width: 104rpx;
}
.dqe .dp0 .dqs .dqw .dqx .dqy .dqz {
    align-items: center;
    color: #151516;
    display: flex;
    height: 64rpx;
    text-align: center;
    width: 100rpx;
}
.dqe .dp0 .dqs .dqw .dq0 {
    align-items: center;
    background: #fff;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 66rpx;
    justify-content: space-between;
    line-height: 1;
    margin-left: 8rpx;
    padding: 0 16rpx;
    width: 158rpx;
}
.dqe .dp0 .dqs .dqw .dq0.dq1 {
    width: 178rpx;
}
.dqe .dp0 .dqs .dqw .dq0 .dlx {
    align-items: center;
    color: #151516;
    display: flex;
    height: 64rpx;
    width: 90rpx;
}
.dqe .dp0 .dqs .dq2 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 16rpx;
}
.dqe .dp0 .dqs .dq2 .agy {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
}
.dqe .dp0 .dqs .dq2 .agy text {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    margin-left: 8rpx;
}
.dqe .dp0 .dqs .dq2 .dq3 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.dqe .dp0 .dqs .dq2 .dq3 text {
    color: #ff6722;
    font-weight: bolds;
}
.dqe .dq4 {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    margin: 24rpx auto 0;
    width: 686rpx;
}
.dqe .dq4 .dq5 {
    height: 32rpx;
    margin-right: 8rpx;
    width: 30rpx;
}
.cmm {
    color: var(--theme-color-green, #07c160) !important;
}
.dq6 {
    color: #ff6722 !important;
}
.tt {
    height: 418rpx;
    position: relative;
    width: 100%;
}
.dq7 {
    background: #fff;
}
.dq7 .dq8 {
    height: 960rpx;
    width: 100%;
}
.dq7 .dq9 {
    justify-content: space-between;
    padding-left: 32rpx;
}
.dq7 .dq9,
.dq7 .dq_ {
    align-items: center;
    display: flex;
}
.dq7 .dq_ {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 192rpx;
    width: 658rpx;
}
.dq7 .dq_ .ax6 {
    border-radius: 8rpx;
    height: 128rpx;
    width: 128rpx;
}
.dq7 .dq_ .ax8 {
    margin-left: 16rpx;
}
.dq7 .dq_ .ax8 .dq- {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 480rpx;
}
.dq7 .dq_ .ax8 .dq- .dra {
    color: #9c9c9c;
}
.dq7 .dq_ .ax8 .drb {
    align-items: center;
    display: flex;
    margin-top: 24rpx;
}
.dq7 .dq_ .ax8 .drb .drc {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.dq7 .dq_ .ax8 .drb .drc text {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin-left: 8rpx;
}
.dq7 .dq_ .ax8 .drb .drd {
    background: rgba(0, 0, 0, 0.16);
    height: 24rpx;
    margin: 0 24rpx;
    width: 2rpx;
}
.dq7 .aya {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 24rpx;
    width: 100%;
}
.dq7 .aya,
.dq7 .aya .b0c {
    align-items: center;
    display: flex;
}
.dq7 .aya .b0c text {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.dq7 .aya .lm {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 456rpx;
}
.dre .drf {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.dre .drg {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 24rpx;
}
.dre .drg .azm {
    height: 36rpx;
    margin-right: 4rpx;
    width: 36rpx;
}
.dre .drh {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 24rpx;
}
.dre .drh.dri {
    margin-top: 32rpx;
}
.dre .drh .drj {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    height: 90rpx;
    justify-content: space-between;
    margin-left: 16rpx;
    padding: 0 24rpx;
    width: 424rpx;
}
.dre .drh .drj.drk {
    width: 284rpx;
}
.dre .drh .drj.drk .drl {
    width: 190rpx;
}
.dre .drh .drj .drl {
    align-items: center;
    color: #151516;
    display: flex;
    height: 80rpx;
    text-align: left;
    width: 280rpx;
}
.dre .drh .drj .a4o,
.dre .drm {
    color: #58595b;
}
.dre .drm {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 32rpx;
}
.dre .drm text {
    color: #58595b;
    margin-left: 16rpx;
}
.drn {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.drn .dro {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.drn .b9z {
    margin-top: 32rpx;
}
.drn .b9z .cni {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
}
.drn .b9z .cni:not(:first-child) {
    margin-top: 16rpx;
}
.drn .b9z .cni text {
    color: #151516;
    font-weight: 700;
}
.c16 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fa4e.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 96rpx;
    opacity: 0;
    position: absolute;
    right: 12rpx;
    top: -140rpx;
    transform: translateY(96rpx);
    transition: transform 0.8s ease, opacity 0.6s ease;
    width: 96rpx;
    will-change: transform, opacity;
    z-index: 2;
}
.c16.h4 {
    opacity: 1;
    top: -160rpx;
    transform: translateY(0);
}
.drp {
    background: #fff;
}
.drp .drq {
    padding: 40rpx 32rpx;
}
.drp .drq .drr {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.drp .drq .drs {
    align-items: center;
    display: flex;
    margin-top: 32rpx;
}
.drp .drq .drs .drt {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.drp .drq .drs .drt text {
    color: #9c9c9c;
}
.drp .drq .bf4 {
    background: rgba(0, 0, 0, 0.03);
    height: 2rpx;
    margin: 40rpx 0;
    width: 100%;
}
.drp .jr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.drp .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
@import '@/packageCreate/e/f/a.css';
</style>
