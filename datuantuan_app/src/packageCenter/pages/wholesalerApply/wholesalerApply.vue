<template>
    <view>
        <r style="display: contents">
            <el usePlace :showHomeTip="false" title="批发商申请资料填写"></el>
            <block v-if="inited">
                <v class="tt" v-if="status === COMMIT_STATUS.PASS">
                    <bw hintText="您的申请已通过，无需再次填写申请" type="order"></bw>
                </v>
                <v class="ckv" :style="'height: calc(100vh - ' + kttHeader.navBarHeight + 'px);'" v-else-if="hasSubmitSuccess || status === COMMIT_STATUS.NO_REVIEWED">
                    <v class="apm"></v>
                    <v class="del">提交成功</v>
                    <v class="vn dem">已接收到你的材料，我们将尽快处理</v>
                    <v @tap.native.stop.prevent="back" class="ck4">返回</v>
                </v>
                <block v-else>
                    <v class="dd8">
                        <v class="v1">
                            <a src="wx/bf1b"></a>
                        </v>
                        <v class="dd_">
                            <v class="dd-">一、团长资质部分</v>
                            <v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>1.团长本人手持身份证, 需在货物前的照片(必填)</text>
                                        <text class="def">*</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="添加身份证"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.idCardImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.idCardImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.idCardImages })"
                                                :data-type="UPLOAD_MAP.idCardImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/6cdd.png.slim.png"
                                                :galleryUrl="idCardImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.idCardImages].max"
                                            ></kv>
                                        </v>
                                    </v>
                                </v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>2.团长本人手持营业执照在自家门店前照片(必填)</text>
                                        <text class="def">*</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.licenseImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.licenseImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.licenseImages })"
                                                :data-type="UPLOAD_MAP.licenseImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/4b02.png.slim.png"
                                                :galleryUrl="licenseImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.licenseImages].max"
                                            ></kv>
                                        </v>
                                    </v>
                                </v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>3.实体店门面照片(必填)</text>
                                        <text class="def">*</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.facadeImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.facadeImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.facadeImages })"
                                                :data-type="UPLOAD_MAP.facadeImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/be93.png.slim.png"
                                                :galleryUrl="facadeImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.facadeImages].max"
                                            ></kv>
                                        </v>
                                    </v>
                                </v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>4.团长店面、仓库租赁合同(必填)</text>
                                        <text class="def">*</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.contractImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.contractImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.contractImages })"
                                                :data-type="UPLOAD_MAP.contractImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/ea77.png.slim.png"
                                                :galleryUrl="contractImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.contractImages].max"
                                            ></kv>
                                        </v>
                                    </v>
                                </v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>5.与品牌方的关系证明、签约合同</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.signContractImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.signContractImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.signContractImages })"
                                                :data-type="UPLOAD_MAP.signContractImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/9dc9.png.slim.png"
                                                :galleryUrl="signContractImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.signContractImages].max"
                                            ></kv>
                                            <v class="deg">示例图说明：此项为强证明，填写可提高审核通过率</v>
                                        </v>
                                    </v>
                                </v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>6.团长本人与员工办公环境照片，仓库打包图片商品图片</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.environmentImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.environmentImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.environmentImages })"
                                                :data-type="UPLOAD_MAP.environmentImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/1382.png.slim.png"
                                                :galleryUrl="environmentImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.environmentImages].max"
                                            ></kv>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v class="dd_">
                            <v class="dd-" style="height: 84rpx">二、团购证明</v>
                            <v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>1.近期主要售卖商品进货单据(必填)</text>
                                        <text class="def">*</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.receiptImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.receiptImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.receiptImages })"
                                                :data-type="UPLOAD_MAP.receiptImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/4a48.png.slim.png"
                                                :galleryUrl="receiptImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.receiptImages].max"
                                            ></kv>
                                            <v class="deg">
                                                示例图说明：可提供与供货商的沟通记录、付款截图、商品购买合同等，请确保原图、清晰，要求最好体现团长信息、商品信息、日期(请提供完整材料，如材料不完整，可能会因此导致申诉不通过）
                                            </v>
                                        </v>
                                    </v>
                                </v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>2.社群聊天售货截图(必填)</text>
                                        <text class="def">*</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.communityChatImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.communityChatImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.communityChatImages })"
                                                :data-type="UPLOAD_MAP.communityChatImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/bf81.png.slim.png"
                                                :galleryUrl="communityChatImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.communityChatImages].max"
                                            ></kv>
                                            <v class="deg">示例图说明：可展示群成员数量、群内聊天记录、团购沟通过程，越多越好。</v>
                                        </v>
                                    </v>
                                </v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>3.用户收货相关凭证</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.harvestImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.harvestImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.harvestImages })"
                                                :data-type="UPLOAD_MAP.harvestImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/255a.png.slim.png"
                                                :galleryUrl="harvestImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.harvestImages].max"
                                            ></kv>
                                            <v class="deg">示例图说明：如用户收货后晒单截图、晒单好评等</v>
                                        </v>
                                    </v>
                                </v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>4.自提商品货物交付现场照片</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.deliveryImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.deliveryImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.deliveryImages })"
                                                :data-type="UPLOAD_MAP.deliveryImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/947e.png.slim.png"
                                                :galleryUrl="deliveryImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.deliveryImages].max"
                                            ></kv>
                                            <v class="deg">
                                                示例图说明：如司机送达货品照片、团长在居民群发的到货照片等。可提供当天用户手机订单页面现场提货照片（几单，手机订单+相应货物）
                                            </v>
                                        </v>
                                    </v>
                                </v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>5.虚拟商品核销截图</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.virtualGoodsSellImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.virtualGoodsSellImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.virtualGoodsSellImages })"
                                                :data-type="UPLOAD_MAP.virtualGoodsSellImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/255a.png.slim.png"
                                                :galleryUrl="virtualGoodsSellImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.virtualGoodsSellImages].max"
                                            ></kv>
                                            <v class="deg">示例图说明：如课程截图、核销凭证、使用记录、发货证明</v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v class="dd_">
                            <v class="dd-" style="height: 84rpx">三、交易部分(近15天)</v>
                            <v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>1.履约证明(必填)</text>
                                        <text class="def">*</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.fulfillmentImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.fulfillmentImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.fulfillmentImages })"
                                                :data-type="UPLOAD_MAP.fulfillmentImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/83d4.png.slim.png"
                                                :galleryUrl="fulfillmentImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.fulfillmentImages].max"
                                            ></kv>
                                            <v class="deg">示例图说明：可上传大额物流单号的截图、与物流配送方结算证明及其他可以证明履约的相关材料</v>
                                        </v>
                                    </v>
                                </v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>2.会计对账单(请确保原图、清晰)</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.billImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.billImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.billImages })"
                                                :data-type="UPLOAD_MAP.billImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/6f6c.png.slim.png"
                                                :galleryUrl="billImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.billImages].max"
                                            ></kv>
                                        </v>
                                    </v>
                                </v>
                                <v class="ded">
                                    <v class="dee">
                                        <text>3.涉及大金额的付款截图和沟通记录</text>
                                    </v>
                                    <v class="bn2">
                                        <v class="amw">
                                            <kv
                                                addTitle="上传图片"
                                                @addImage="addImage($event, { type: UPLOAD_MAP.payChatImages })"
                                                @deleteGallery="deleteGallery($event, { type: UPLOAD_MAP.payChatImages })"
                                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: UPLOAD_MAP.payChatImages })"
                                                :data-type="UPLOAD_MAP.payChatImages"
                                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/d403.png.slim.png"
                                                :galleryUrl="payChatImages"
                                                :grap="24"
                                                :itemHeight="212"
                                                :itemWidth="212"
                                                :length="UPLOAD_CONFIG_MAP[UPLOAD_MAP.payChatImages].max"
                                            ></kv>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v class="dd_">
                            <v class="dd-" style="height: 84rpx">四、团长自定义备注</v>
                            <v class="aia">
                                <v class="deh">
                                    <textarea
                                        autoHeight
                                        @blur="onInput"
                                        @input="onInput"
                                        class="dei"
                                        :cursorSpacing="100"
                                        maxlength="200"
                                        placeholder="请输入文案内容"
                                        placeholderClass="b4a"
                                        :value="note"
                                    ></textarea>
                                    <v class="dej">
                                        <text>{{ note.length || '0' }}</text>
                                        /200
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v @tap.native.stop.prevent="toggleProtocol" class="dit">
                            <m :select="protocolSelected"></m>
                            <v class="diu">我已阅读并同意</v>
                            <v @tap.native.stop.prevent="read" class="gw">《特别条款》</v>
                        </v>
                        <t></t>
                    </v>
                    <v class="dek">
                        <v @tap.native="preSubmit" class="hk">提交</v>
                        <t></t>
                    </v>
                </block>
                <c @close="closeSubmitConfirmDialog" closeType="inner" v-if="showSubmitConfirm">
                    <v class="div">
                        <v class="b0j">批发商申请确认</v>
                        <v class="b0e">
                            <v class="gn">
                                <text>申请账号:</text>
                                <a :src="avatar"></a>
                                <text class="j2">{{ nickName }}</text>
                            </v>
                            <v class="lq">
                                <text>注: 批发商</text>
                                <text class="an6">无帮卖功能和店铺功能，</text>
                                <text>认证成功后</text>
                                <text class="an6">不可再回退到普通团长身份</text>
                            </v>
                        </v>
                        <v class="diw">
                            <v @tap.native="closeSubmitConfirmDialog" class="_ btn">取消</v>
                            <v @tap.native="submit" class="hk btn">确认申请</v>
                        </v>
                    </v>
                </c>
            </block>
        </r>
    </view>
</template>

<script>
var e;
var a;
var t;
var s = require('../../../@babel/runtime/w');
var i = require('../../../@babel/runtime/a');
var r = require('../../../c');
var m = require('../../$/a5');
var n = require('../../c');
(t = a || (a = {})).idCardImages = 'idCardImages';
t.licenseImages = 'licenseImages';
t.facadeImages = 'facadeImages';
t.contractImages = 'contractImages';
t.signContractImages = 'signContractImages';
t.environmentImages = 'environmentImages';
t.receiptImages = 'receiptImages';
t.communityChatImages = 'communityChatImages';
t.harvestImages = 'harvestImages';
t.deliveryImages = 'deliveryImages';
t.virtualGoodsSellImages = 'virtualGoodsSellImages';
t.fulfillmentImages = 'fulfillmentImages';
t.billImages = 'billImages';
t.payChatImages = 'payChatImages';
var o =
    (i(
        i(
            i(
                i(
                    i(
                        i(
                            i(
                                i(
                                    i(
                                        i((e = {}), a.idCardImages, {
                                            max: 9,
                                            require: true,
                                            name: '货物前手持身份证照片'
                                        }),
                                        a.licenseImages,
                                        {
                                            max: 9,
                                            require: true,
                                            name: '在自家门店前的营业执照'
                                        }
                                    ),
                                    a.facadeImages,
                                    {
                                        max: 9,
                                        require: true,
                                        name: '店面照片'
                                    }
                                ),
                                a.contractImages,
                                {
                                    max: 9,
                                    require: true,
                                    name: '租赁合同'
                                }
                            ),
                            a.signContractImages,
                            {
                                max: 9,
                                require: false,
                                name: '签约合同'
                            }
                        ),
                        a.environmentImages,
                        {
                            max: 9,
                            require: false,
                            name: '办公环境照片'
                        }
                    ),
                    a.receiptImages,
                    {
                        max: 9,
                        require: true,
                        name: '商品进货单据'
                    }
                ),
                a.communityChatImages,
                {
                    max: 9,
                    require: true,
                    name: '社群聊天售货截图'
                }
            ),
            a.harvestImages,
            {
                max: 9,
                require: false,
                name: '用户收货相关凭证'
            }
        ),
        a.deliveryImages,
        {
            max: 9,
            require: false,
            name: '货物交付现场照片'
        }
    ),
    i(
        i(
            i(
                i(e, a.virtualGoodsSellImages, {
                    max: 9,
                    require: false,
                    name: '虚拟商品核销截图'
                }),
                a.fulfillmentImages,
                {
                    max: 9,
                    require: true,
                    name: '履约证明'
                }
            ),
            a.billImages,
            {
                max: 9,
                require: false,
                name: '会计对账单'
            }
        ),
        a.payChatImages,
        {
            max: 9,
            require: false,
            name: '涉及大金额的付款截图'
        }
    ));
var l = {
    INIT: 0,
    NO_REVIEWED: 1,
    NO_PASS: 2,
    PASS: 3
};
(0, m.p)({
    pageProperties: n.ds,
    mixins: [r.gf],
    data: {
        inited: false,
        hasSubmitSuccess: false,
        commit: false,
        reject: false,
        status: l.INIT,
        COMMIT_STATUS: l,
        protocolSelected: false,
        showRiskReview: true,
        UPLOAD_MAP: a,
        UPLOAD_CONFIG_MAP: o,
        idCardImages: [],
        licenseImages: [],
        facadeImages: [],
        contractImages: [],
        signContractImages: [],
        environmentImages: [],
        receiptImages: [],
        communityChatImages: [],
        harvestImages: [],
        deliveryImages: [],
        virtualGoodsSellImages: [],
        fulfillmentImages: [],
        billImages: [],
        payChatImages: [],
        note: '',
        currentUserInfo: {},
        showSubmitConfirm: false
    },
    onLoad() {
        this.fetchSubmittals();
    },
    addImage: (0, r._)(function (e) {
        var that = this;
        var t = (0, r.g)(e, 'type');
        var s = that[t];
        var m = o[t].max;
        if (!(s.length >= m)) {
            return (0, r.a8)(
                (0, r.bH)(m - s.length, {
                    anti: false,
                    isRect: false,
                    onSizeChange: (e) => {
                        that.setData(i({}, t, [...s, ...e]));
                    }
                }).catch(r.e)
            );
        }
        (0, r.h)({
            title: '最多只能上传' + m + '张图片',
            icon: 'none'
        });
    }),
    deleteGallery(e) {
        var { index: a } = (0, r.g)(e);
        var t = (0, r.g)(e, 'type');
        var s = [...this[t]];
        s.splice(a, 1);
        this.setData(i({}, t, s));
    },
    handleGalleryUrlChange: (0, r._)(function (e) {
        var a = (0, r.g)(e, 'type');
        var { galleryUrl: t } = (0, r.g)(e);
        this.setData(i({}, a, t));
        return (0, r.f)();
    }),
    onInput(e) {
        var { value: a } = e.detail;
        this.setData({
            note: a
        });
    },
    toggleProtocol() {
        this.setData({
            protocolSelected: !this.protocolSelected
        });
    },
    submit: (0, r._)(function () {
        var that = this;
        var { note: a } = that;
        var t = {};
        Object.keys(o).forEach((a) => {
            t[a] = (that[a] || []).map((e) => e.url || '');
        });
        that.setData({
            showSubmitConfirm: false
        });
        that.$showLoading({
            mask: true
        });
        return (0, r.f)(
            that
                .$baseRequest(
                    s(
                        s({}, n.cV),
                        {},
                        {
                            data: s(
                                s(
                                    {
                                        note: a
                                    },
                                    t
                                ),
                                {},
                                {
                                    type: 2
                                }
                            )
                        }
                    )
                )
                .catch(r.e),
            function (a) {
                that.$hideLoading();
                if (null == a ? void 0 : a.success) {
                    that.setData({
                        hasSubmitSuccess: true
                    });
                } else {
                    that.$showToast({
                        title: '提交失败，请重新尝试~'
                    });
                }
            }
        );
    }),
    back() {
        (0, r.bk)({
            url: r.L.index
        });
    },
    fetchSubmittals: (0, r._)(function () {
        var that = this;
        that.$showLoading();
        return (0, r.f)(
            that
                .$baseRequest(
                    s(
                        s({}, n.cW),
                        {},
                        {
                            data: {
                                type: 2
                            }
                        }
                    )
                )
                .catch(r.e),
            function (a) {
                that.$hideLoading();
                if (null == a ? void 0 : a.info) {
                    var t = a.info;
                    Object.entries(t).forEach((e) => {
                        var [a, s] = e;
                        Array.isArray(s)
                            ? (t[a] = s
                                  .filter((e) => !!e)
                                  .map((e) => ({
                                      url: e
                                  })))
                            : (t[a] = s || '');
                    });
                    if (t.status === l.NO_PASS) {
                        that.$showToast({
                            title: '您的资料被驳回，请重新填写认证资料'
                        });
                    }
                    that.setData(
                        s(
                            {
                                inited: true
                            },
                            t
                        )
                    );
                } else {
                    that.setData({
                        inited: true
                    });
                }
            }
        );
    }),
    read() {
        (0, r.eA)(r.a6.KTT_WHOLESALE_APPLY_PROTOCOL);
    },
    preSubmit() {
        var { currentUserInfo: e, protocolSelected: a } = this;
        var t = new r.bN();
        Object.keys(o).forEach((e) => {
            var { name: a, require: s } = o[e];
            if (s) {
                t.add('minLength', this[e] || [], 1, '请上传' + a);
            }
        });
        var s = t.validate();
        if (s) {
            this.$showToast({
                title: s
            });
        } else {
            if (!a) {
                return this.$showToast({
                    title: '请阅读并同意《特别条款》'
                });
            }
            var i = (null == e ? void 0 : e.avatar) || 'https://promotion.pddpic.com/promo/ktt/wx/1c41.png.slim.png';
            var m = (null == e ? void 0 : e.nickName) || '快团团用户';
            this.setData({
                avatar: i,
                nickName: m,
                showSubmitConfirm: true
            });
        }
    },
    closeSubmitConfirmDialog() {
        this.setData({
            showSubmitConfirm: false
        });
    }
});
</script>
<style>
page {
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
.dd8 {
    padding-bottom: 162rpx;
}
.dd8 .v1 {
    background-color: #fff;
    padding: 28rpx;
    width: 100%;
}
.dd8 .v1 image {
    display: block;
    height: 286rpx;
    width: 100%;
}
.dd8 .dd_ {
    background-color: #fff;
    box-shadow: 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.03);
    margin-bottom: 24rpx;
}
.dd8 .dd_ .dd- {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 80rpx;
    line-height: 1;
    padding: 0 32rpx;
}
.dd8 .dd_ .ded {
    box-shadow: 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.04);
}
.dd8 .dd_ .ded:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.dd8 .dd_ .dee {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    padding: 28rpx 32rpx 0;
}
.dd8 .dd_ .dee .def {
    color: #ff6722;
}
.dd8 .dd_ .amw {
    overflow: hidden;
    padding: 30rpx;
}
.dd8 .dd_ .deg {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 24rpx;
}
.dd8 .dit {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 56rpx;
    padding: 0 24rpx;
}
.dd8 .dit .diu {
    margin-left: 8rpx;
}
.dd8 .dit .gw {
    color: var(--theme-color-green, #07c160);
}
.dd8 .aia {
    background: #fff;
    margin-top: 24rpx;
    padding: 0 32rpx 32rpx;
}
.dd8 .aia .deh {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 24rpx;
    padding: 24rpx;
    width: 686rpx;
}
.dd8 .aia .deh .dei {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 38rpx;
    min-height: 208rpx;
    width: 638rpx;
}
.dd8 .aia .deh .b4a {
    color: hsla(0, 0%, 61%, 0.8);
}
.dd8 .aia .deh .dej {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    line-height: 26px;
    text-align: right;
}
.dd8 .aia .deh .dej text {
    color: #58595b;
}
.dek {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 100;
}
.dek .hk {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 702rpx;
}
.ckv {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    padding-top: 88rpx;
    width: 100%;
}
.ckv .apm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/79a9.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    width: 108rpx;
}
.ckv .del {
    color: #333;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-top: 56rpx;
}
.ckv .vn {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 42rpx;
}
.ckv .vn.dem {
    margin-top: 20rpx;
}
.ckv .ck4 {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 702rpx;
}
.div {
    background-color: #fff;
    border-radius: 16rpx;
    padding-top: 48rpx;
    width: 580rpx;
}
.div .b0j {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 46rpx;
    margin-bottom: 40rpx;
    padding: 0 12rpx;
    text-align: center;
}
.div .b0e {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    height: 230rpx;
    margin: 0 auto;
    padding: 0rpx 26rpx;
    width: 516rpx;
}
.div .b0e .gn {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 97rpx;
}
.div .b0e .gn image {
    border-radius: 8rpx;
    height: 44rpx;
    margin: 0 8rpx 0 12rpx;
    width: 44rpx;
}
.div .b0e .gn .j2 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 250rpx;
}
.div .b0e .lq {
    font-size: 26rpx;
    height: 129rpx;
    line-height: 44rpx;
    margin-top: 19rpx;
}
.div .b0e .lq .an6 {
    color: #ff6722;
}
.div .diw {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    margin-top: 40rpx;
}
.div .diw .btn {
    background: #fff;
    box-shadow: 2rpx 2rpx 0rpx 0rpx rgba(0, 0, 0, 0.03);
    height: 112rpx;
    line-height: 112rpx;
    text-align: center;
    width: 290rpx;
}
.div .diw ._ {
    border-radius: 0 0 0 20rpx;
    border-right: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
}
.div .diw .hk {
    border-radius: 0 0 20rpx 0;
    color: #07c160;
    font-size: 500;
}
</style>
