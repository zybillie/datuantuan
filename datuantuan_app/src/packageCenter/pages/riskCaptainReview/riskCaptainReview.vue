<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" title="审核通道"></el>
            <v class="c6w" v-if="status === COMMIT_STATUS.PASS">
                <v class="dd5"></v>
                <v class="dd7"></v>
                <v class="bm2">你的账号正常，无需填写申请</v>
                <v class="dd6"></v>
            </v>
            <v class="ckv" v-else-if="hasSubmitSuccess || status === COMMIT_STATUS.NO_REVIEWED">
                <v class="apm"></v>
                <v class="del" v-if="hasSubmitSuccess">提交成功</v>
                <v class="del" v-else>审核中</v>
                <v class="vn dem">已接收到你的材料，我们将尽快处理</v>
                <v @tap.native.stop.prevent="back" class="ck4">返回</v>
            </v>
            <v class="dd8" v-else-if="useNewVersion">
                <v class="dd9" v-if="yellowTip">{{ yellowTip }}</v>
                <v class="dd_">
                    <block v-for="(item, index) in riskList" :key="index">
                        <v class="ded" v-if="item.elementType === EL_TYPE">
                            <v class="dee">
                                <text>{{ index + 1 }}.{{ item.elementDesc }}（{{ item.required ? '必填' : '选填' }}）</text>
                                <text class="def" v-if="item.required">*</text>
                            </v>
                            <v class="bn2">
                                <v class="amw">
                                    <kv
                                        @addImage="newAddImage($event, { idx: index, type: item.elementKey })"
                                        @deleteGallery="newDeleteGallery($event, { idx: index, type: item.elementKey })"
                                        @onGalleryUrlChange="newHandleGalleryUrlChange($event, { idx: index, type: item.elementKey })"
                                        :data-idx="index"
                                        :data-type="item.elementKey"
                                        :defaultUrl="item.exampleImage"
                                        :galleryUrl="item.elementValue"
                                        :grap="24"
                                        :itemHeight="212"
                                        :itemWidth="212"
                                        :length="NEW_MAX"
                                    ></kv>
                                    <v class="deg" v-if="item.elementEncourage">示例图说明：{{ item.elementEncourage }}</v>
                                </v>
                            </v>
                        </v>

                        <v class="aia" v-else>
                            <v class="dee">
                                <text>{{ index + 1 }}.{{ item.elementDesc }}（{{ item.required ? '必填' : '选填' }}）</text>
                                <text class="def" v-if="item.required">*</text>
                            </v>
                            <v class="deh">
                                <textarea
                                    autoHeight
                                    disableDefaultPadding
                                    @blur="newOnInput"
                                    @input="newOnInput"
                                    class="dei"
                                    :data-idx="index"
                                    maxlength="200"
                                    placeholder="请输入文案内容"
                                    placeholderClass="b4a"
                                    :value="item.elementValue"
                                ></textarea>
                                <v class="dej">
                                    <text>{{ note.length || '0' }}</text>
                                    /200
                                </v>
                            </v>
                        </v>
                    </block>
                </v>
                <t></t>
                <v class="dek">
                    <button @tap.stop.prevent="newHandleSubmit" class="hk">提交</button>
                    <t></t>
                </v>
            </v>
            <v class="dd8" v-else-if="isPartShow">
                <v class="dd9" v-if="yellowTip">{{ yellowTip }}</v>
                <v class="dd_">
                    <v class="aia" v-if="refuseData && refuseData.note">
                        <v class="deh">
                            <textarea
                                autoHeight
                                disableDefaultPadding
                                @blur="onInput"
                                @input="onInput"
                                class="dei"
                                :disabled="!canEdit"
                                maxlength="200"
                                placeholder="请详细说明生意模式，如与实际情况不符，可能会因此导致申诉不通过【例如：自卖、帮卖；落地配、批发；预售；】 "
                                placeholderClass="b4a"
                                :value="note"
                            ></textarea>
                            <v class="dej">
                                <text>{{ note.length || '0' }}</text>
                                /200
                            </v>
                        </v>
                    </v>
                    <v class="ari" v-if="refuseData && refuseData.deliveryType">
                        <v class="dee">
                            按照生意模式选择发货类型
                            <text class="dl">(必选)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="b0c">
                            <v @tap.native="setDataBooleanChange($event, { path: 'isLogistics' })" class="arl" data-path="isLogistics">
                                <m :select="isLogistics"></m>
                                <text>快递发货</text>
                            </v>
                            <v @tap.native="setDataBooleanChange($event, { path: 'isVirtual' })" class="arl dec" data-path="isVirtual">
                                <m :select="isVirtual"></m>
                                <text>虚拟商品</text>
                            </v>
                        </v>
                        <v @tap.native="setDataBooleanChange($event, { path: 'isNoLogistics' })" class="arl" data-path="isNoLogistics">
                            <m :select="isNoLogistics"></m>
                            <text>非快递发货（自提、同城配送等, 不含虚拟商品）</text>
                        </v>
                    </v>
                    <v>
                        <v class="ded" v-if="refuseData && refuseData.idCardImages">
                            <v class="dee">
                                团长本人手持身份证照片【请提供包含店铺、货物或者仓库的手持身份证照片，证件信息需清晰可见，如果提供佐证可增加通过率】
                                <text class="dl">(必填)</text>
                                <text class="def">*</text>
                            </v>
                            <v class="amw">
                                <kv
                                    @addImage="addImage($event, { type: 'idCardImages' })"
                                    @deleteGallery="deleteGallery($event, { type: 'idCardImages' })"
                                    @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'idCardImages' })"
                                    :canEdit="canEdit"
                                    data-type="idCardImages"
                                    defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/9341.png.slim.png"
                                    :galleryUrl="idCardImages"
                                    :grap="24"
                                    :itemHeight="212"
                                    :itemWidth="212"
                                    :length="3"
                                ></kv>
                            </v>
                        </v>
                        <v class="ded" v-if="refuseData && refuseData.licenseImages">
                            <v class="dee">团长本人手持营业执照在自家门店前照片【如材料不完整，可能会因此导致申诉不通过】</v>
                            <v class="amw">
                                <kv
                                    @addImage="addImage($event, { type: 'licenseImages' })"
                                    @deleteGallery="deleteGallery($event, { type: 'licenseImages' })"
                                    @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'licenseImages' })"
                                    :canEdit="canEdit"
                                    data-type="licenseImages"
                                    defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/23da.png.slim.png"
                                    :galleryUrl="licenseImages"
                                    :grap="24"
                                    :itemHeight="212"
                                    :itemWidth="212"
                                    :length="3"
                                ></kv>
                            </v>
                        </v>
                        <v class="ded" v-if="refuseData && refuseData.facadeImages">
                            <v class="dee">实体店门面照片、仓库租赁合同【例如店铺、门店照片，需清晰可见店铺名字或商标名称】</v>
                            <v class="amw">
                                <kv
                                    @addImage="addImage($event, { type: 'facadeImages' })"
                                    @deleteGallery="deleteGallery($event, { type: 'facadeImages' })"
                                    @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'facadeImages' })"
                                    :canEdit="canEdit"
                                    data-type="facadeImages"
                                    defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/ab2a.png.slim.png"
                                    :galleryUrl="facadeImages"
                                    :grap="24"
                                    :itemHeight="212"
                                    :itemWidth="212"
                                    :length="3"
                                ></kv>
                                <v class="deg">提醒：请尽量多提供材料，可增加材料通过概率</v>
                            </v>
                        </v>
                        <v class="ded" v-if="refuseData && refuseData.signContractImages">
                            <v class="dee">与品牌方的关系证明、签约合同</v>
                            <v class="amw">
                                <kv
                                    @addImage="addImage($event, { type: 'signContractImages' })"
                                    @deleteGallery="deleteGallery($event, { type: 'signContractImages' })"
                                    @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'signContractImages' })"
                                    :canEdit="canEdit"
                                    data-type="signContractImages"
                                    defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/ef19.png.slim.png"
                                    :galleryUrl="signContractImages"
                                    :grap="24"
                                    :itemHeight="212"
                                    :itemWidth="212"
                                    :length="8"
                                ></kv>
                            </v>
                        </v>
                        <v class="ded" v-if="refuseData && refuseData.communicateGoodsDetailText">
                            <v class="dee">
                                在售商品明细【请简述所售商品，如果提供图片佐证可增加通过率】
                                <text class="dl">(必填)</text>
                                <text class="def">*</text>
                            </v>
                            <v class="aia">
                                <v class="deh">
                                    <textarea
                                        autoHeight
                                        disableDefaultPadding
                                        @blur="partialRefuseInput"
                                        @input="partialRefuseInput"
                                        class="dei"
                                        data-type="communicateGoodsDetailText"
                                        :disabled="!canEdit"
                                        maxlength="256"
                                        placeholderClass="b4a"
                                        :value="communicateGoodsDetailText"
                                    ></textarea>
                                    <v class="dej">
                                        <text>{{ communicateGoodsDetailText.length || '0' }}</text>
                                        /256
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.environmentImages">
                        <v class="dee">
                            快递发货-团长本人与员工办公环境照片，仓库打包图片
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'environmentImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'environmentImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'environmentImages' })"
                                :canEdit="canEdit"
                                data-type="environmentImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/a93b.png.slim.png"
                                :galleryUrl="environmentImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                            <v class="deg">提醒：店铺、门店照片，需清晰可见店铺名字或商标名称</v>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.selfPickupDeliveryImages">
                        <v class="dee">
                            非快递发货-自提相关配送证明、现场图片等
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'selfPickupDeliveryImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'selfPickupDeliveryImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'selfPickupDeliveryImages' })"
                                :canEdit="canEdit"
                                data-type="selfPickupDeliveryImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/3ca8.png.slim.png"
                                :galleryUrl="selfPickupDeliveryImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.virtualDeliveryImages">
                        <v class="dee">
                            虚拟商品发货方式证明截图
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'virtualDeliveryImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'virtualDeliveryImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'virtualDeliveryImages' })"
                                :canEdit="canEdit"
                                data-type="virtualDeliveryImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/250b.png.slim.png"
                                :galleryUrl="virtualDeliveryImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.receiptImages">
                        <v class="dee">
                            近期主要售卖商品进货单据
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'receiptImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'receiptImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'receiptImages' })"
                                :canEdit="canEdit"
                                data-type="receiptImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/f2fa.png.slim.png"
                                :galleryUrl="receiptImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.communicateGoodsDetailImages">
                        <v class="dee">
                            与用户沟通涉及商品明细的证明
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'communicateGoodsDetailImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'communicateGoodsDetailImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'communicateGoodsDetailImages' })"
                                :canEdit="canEdit"
                                data-type="communicateGoodsDetailImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/300b.png.slim.png"
                                :galleryUrl="communicateGoodsDetailImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.communityChatImages">
                        <v class="dee">
                            社群聊天售货截图
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'communityChatImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'communityChatImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'communityChatImages' })"
                                :canEdit="canEdit"
                                data-type="communityChatImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/300b.png.slim.png"
                                :galleryUrl="communityChatImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.deliveryChatImages">
                        <v class="dee">
                            商品交付相关聊天截图【如：团长在居民群发的到货照片等，消费者群内反馈收到货的截图等】
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'deliveryChatImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'deliveryChatImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'deliveryChatImages' })"
                                :canEdit="canEdit"
                                data-type="deliveryChatImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/300b.png.slim.png"
                                :galleryUrl="deliveryChatImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.fulfillmentText">
                        <v class="dee">
                            当前履约证明【请您简述当前履约方式及履约情况，如果提供图片佐证可增加通过率】
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="aia">
                            <v class="deh">
                                <textarea
                                    autoHeight
                                    disableDefaultPadding
                                    @blur="partialRefuseInput"
                                    @input="partialRefuseInput"
                                    class="dei"
                                    data-type="fulfillmentText"
                                    :disabled="!canEdit"
                                    maxlength="256"
                                    placeholderClass="b4a"
                                    :value="fulfillmentText"
                                ></textarea>
                                <v class="dej">
                                    <text>{{ fulfillmentText.length || '0' }}</text>
                                    /256
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.harvestImages">
                        <v class="dee">
                            用户收货相关凭证
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'harvestImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'harvestImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'harvestImages' })"
                                :canEdit="canEdit"
                                data-type="harvestImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/a7d7.png.slim.png"
                                :galleryUrl="harvestImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.deliveryImages">
                        <v class="dee">
                            自提/同城配送商品货物交付现场照片【如司机送达货品照片、可提供几单当天用户手机订单页面现场提货照片】
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'deliveryImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'deliveryImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'deliveryImages' })"
                                :canEdit="canEdit"
                                data-type="deliveryImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/a94a.png.slim.png"
                                :galleryUrl="deliveryImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.transportImages">
                        <v class="dee">货运信息，司机沟通截图、货运费用等相关凭证</v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'transportImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'transportImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'transportImages' })"
                                :canEdit="canEdit"
                                data-type="transportImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/2dfe.png.slim.png"
                                :galleryUrl="transportImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.payChatImages">
                        <v class="dee">涉及大金额的付款截图和沟通记录</v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'payChatImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'payChatImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'payChatImages' })"
                                :canEdit="canEdit"
                                data-type="payChatImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/6f41.png.slim.png"
                                :galleryUrl="payChatImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="refuseData && refuseData.virtualGoodsSellImages">
                        <v class="dee">
                            虚拟核销证明
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'virtualGoodsSellImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'virtualGoodsSellImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'virtualGoodsSellImages' })"
                                :canEdit="canEdit"
                                data-type="virtualGoodsSellImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/b601.png.slim.png"
                                :galleryUrl="virtualGoodsSellImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                            <v class="deg">
                                提醒:
                                课程类虚拟商品需提供上课证明(课程安排,课程上课附带时间的照片)，线下活动类虚拟商品需提供活动安排截图/照片，酒店住宿类虚拟商品需提供酒店合作材料/入住证明
                            </v>
                        </v>
                    </v>
                    <v class="ari" v-if="refuseData && refuseData.completeFulfillment !== null">
                        <v class="dee">
                            截止到今日，所有订单是否全部履约、签收
                            <text class="dl">(必选)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="b0c">
                            <v @tap.native="setCompleteStatusChecked($event, { path: 'completeFulfillment' })" class="arl" data-path="completeFulfillment">
                                <m :select="completeFulfillment"></m>
                                <text>是</text>
                            </v>
                            <v @tap.native="setCompleteStatusUnChecked($event, { path: 'completeFulfillment' })" class="arl dec" data-path="completeFulfillment">
                                <m :select="!completeFulfillment"></m>
                                <text>否</text>
                            </v>
                        </v>
                    </v>
                    <v class="dd_" v-if="refuseData && refuseData.unShipOrders">
                        <v class="dee">
                            未发货订单【请整理上传相关订单号并保证订单真实性，否则会影响账号解封进度。如订单过多，请告知具体时间段的未履约订单】
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="aia">
                            <v class="deh">
                                <textarea
                                    autoHeight
                                    disableDefaultPadding
                                    @blur="partialRefuseInput"
                                    @input="partialRefuseInput"
                                    class="dei"
                                    data-type="unShipOrders"
                                    :disabled="!canEdit"
                                    maxlength="4096"
                                    placeholderClass="b4a"
                                    :value="unShipOrders"
                                ></textarea>
                                <v class="dej">
                                    <text>{{ unShipOrders.length || '0' }}</text>
                                    /4096
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <t></t>
                <v class="dek">
                    <button @tap.stop.prevent="partRefuseSubmit" :class="'hk ' + (canEdit ? '' : 'b')">提交</button>
                    <t></t>
                </v>
            </v>
            <v class="dd8" v-else-if="showRiskPage">
                <v class="dd9" v-if="yellowTip">{{ yellowTip }}</v>
                <v class="dd_">
                    <v class="dd- dea">一、生意模式说明</v>
                    <v class="aia">
                        <v class="deh">
                            <textarea
                                autoHeight
                                disableDefaultPadding
                                @blur="onInput"
                                @input="onInput"
                                class="dei"
                                :disabled="!canEdit"
                                maxlength="200"
                                placeholder="请详细说明生意模式，如与实际情况不符，可能会因此导致申诉不通过【例如：自卖、帮卖；落地配、批发；预售；】 "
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
                <v class="dd_">
                    <v class="dd-">二、发货类型</v>
                    <v class="ari">
                        <v class="dee">
                            按照生意模式选择发货类型
                            <text class="dl">(必选)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="b0c">
                            <v @tap.native="setDataBooleanChange($event, { path: 'isLogistics' })" class="arl" data-path="isLogistics">
                                <m :select="isLogistics"></m>
                                <text>快递发货</text>
                            </v>
                            <v @tap.native="setDataBooleanChange($event, { path: 'isVirtual' })" class="arl dec" data-path="isVirtual">
                                <m :select="isVirtual"></m>
                                <text>虚拟商品</text>
                            </v>
                        </v>
                        <v @tap.native="setDataBooleanChange($event, { path: 'isNoLogistics' })" class="arl" data-path="isNoLogistics">
                            <m :select="isNoLogistics"></m>
                            <text>非快递发货（自提、同城配送等, 不含虚拟商品）</text>
                        </v>
                    </v>
                </v>
                <v class="dd_">
                    <v class="dd-">三、资质证明</v>
                    <v>
                        <v class="ded">
                            <v class="dee">
                                团长在货物前手持身份证照片+单独身份证照片（
                                <text class="ll">务必确保身份证上文字清晰</text>
                                ）
                                <text class="dl">(必填)</text>
                                <text class="def">*</text>
                            </v>
                            <v class="amw">
                                <kv
                                    @addImage="addImage($event, { type: 'idCardImages' })"
                                    @deleteGallery="deleteGallery($event, { type: 'idCardImages' })"
                                    @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'idCardImages' })"
                                    :canEdit="canEdit"
                                    data-type="idCardImages"
                                    defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/9341.png.slim.png"
                                    :galleryUrl="idCardImages"
                                    :grap="24"
                                    :itemHeight="212"
                                    :itemWidth="212"
                                    :length="3"
                                ></kv>
                            </v>
                        </v>
                        <v class="ded">
                            <v class="dee">
                                团长在自家门店前手持营业执照照片+单独营业执照照片（
                                <text class="ll">务必确保营业执照上文字清晰</text>
                                ）
                            </v>
                            <v class="amw">
                                <kv
                                    @addImage="addImage($event, { type: 'licenseImages' })"
                                    @deleteGallery="deleteGallery($event, { type: 'licenseImages' })"
                                    @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'licenseImages' })"
                                    :canEdit="canEdit"
                                    data-type="licenseImages"
                                    defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/23da.png.slim.png"
                                    :galleryUrl="licenseImages"
                                    :grap="24"
                                    :itemHeight="212"
                                    :itemWidth="212"
                                    :length="3"
                                ></kv>
                            </v>
                        </v>
                        <v class="ded">
                            <v class="dee">实体店门面照片、仓库租赁合同【例如店铺、门店照片，需清晰可见店铺名字或商标名称】</v>
                            <v class="amw">
                                <kv
                                    @addImage="addImage($event, { type: 'facadeImages' })"
                                    @deleteGallery="deleteGallery($event, { type: 'facadeImages' })"
                                    @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'facadeImages' })"
                                    :canEdit="canEdit"
                                    data-type="facadeImages"
                                    defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/ab2a.png.slim.png"
                                    :galleryUrl="facadeImages"
                                    :grap="24"
                                    :itemHeight="212"
                                    :itemWidth="212"
                                    :length="3"
                                ></kv>
                                <v class="deg">提醒：请尽量多提供材料，可增加材料通过概率</v>
                            </v>
                        </v>
                        <v class="ded">
                            <v class="dee">与品牌方的关系证明、签约合同</v>
                            <v class="amw">
                                <kv
                                    @addImage="addImage($event, { type: 'signContractImages' })"
                                    @deleteGallery="deleteGallery($event, { type: 'signContractImages' })"
                                    @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'signContractImages' })"
                                    :canEdit="canEdit"
                                    data-type="signContractImages"
                                    defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/ef19.png.slim.png"
                                    :galleryUrl="signContractImages"
                                    :grap="24"
                                    :itemHeight="212"
                                    :itemWidth="212"
                                    :length="8"
                                ></kv>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="dd_">
                    <v class="dd-">四、发货类型证明</v>
                    <v class="ded" v-if="isLogistics">
                        <v class="dee">
                            快递发货-团长本人与员工办公环境照片，仓库打包图片
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'environmentImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'environmentImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'environmentImages' })"
                                :canEdit="canEdit"
                                data-type="environmentImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/a93b.png.slim.png"
                                :galleryUrl="environmentImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                            <v class="deg">提醒：店铺、门店照片，需清晰可见店铺名字或商标名称</v>
                        </v>
                    </v>
                    <v class="ded" v-if="isNoLogistics">
                        <v class="dee">
                            非快递发货-自提相关配送证明、现场图片等
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'selfPickupDeliveryImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'selfPickupDeliveryImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'selfPickupDeliveryImages' })"
                                :canEdit="canEdit"
                                data-type="selfPickupDeliveryImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/3ca8.png.slim.png"
                                :galleryUrl="selfPickupDeliveryImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="isVirtual">
                        <v class="dee">
                            虚拟商品发货方式证明截图
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'virtualDeliveryImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'virtualDeliveryImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'virtualDeliveryImages' })"
                                :canEdit="canEdit"
                                data-type="virtualDeliveryImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/250b.png.slim.png"
                                :galleryUrl="virtualDeliveryImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                </v>
                <v class="dd_">
                    <v class="dd-">五、商品明细</v>
                    <v class="ded" v-if="isLogistics || isNoLogistics">
                        <v class="dee">
                            近期主要售卖商品进货单据
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'receiptImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'receiptImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'receiptImages' })"
                                :canEdit="canEdit"
                                data-type="receiptImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/f2fa.png.slim.png"
                                :galleryUrl="receiptImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded">
                        <v class="dee">
                            与用户沟通涉及商品明细的证明
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'communicateGoodsDetailImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'communicateGoodsDetailImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'communicateGoodsDetailImages' })"
                                :canEdit="canEdit"
                                data-type="communicateGoodsDetailImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/300b.png.slim.png"
                                :galleryUrl="communicateGoodsDetailImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                </v>
                <v class="dd_">
                    <v class="dd-">
                        <v>
                            六、聊天明细
                            <text class="ctq">(聊天证明截图必须带：时间、用户头像)</text>
                        </v>
                        <v class="deb" v-if="orderSnStr">
                            <v>注意：请提供以下订单对应的完整聊天明细</v>
                            <v>{{ orderSnStr }}</v>
                        </v>
                    </v>
                    <v class="ded">
                        <v class="dee">
                            社群聊天售货截图
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'communityChatImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'communityChatImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'communityChatImages' })"
                                :canEdit="canEdit"
                                data-type="communityChatImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/300b.png.slim.png"
                                :galleryUrl="communityChatImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="isLogistics || isNoLogistics">
                        <v class="dee">
                            商品交付相关聊天截图【如：团长在居民群发的到货照片等，消费者群内反馈收到货的截图等】
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'deliveryChatImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'deliveryChatImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'deliveryChatImages' })"
                                :canEdit="canEdit"
                                data-type="deliveryChatImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/300b.png.slim.png"
                                :galleryUrl="deliveryChatImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                </v>
                <v class="dd_">
                    <v class="dd-">
                        <v>
                            七、履约证明
                            <text class="ctq">(履约证明截图必须带：时间、用户头像)</text>
                        </v>
                        <v class="deb" v-if="orderSnStr">
                            <v>注意：请提供以下订单对应的完整履约证明</v>
                            <v>{{ orderSnStr }}</v>
                        </v>
                    </v>
                    <v class="ded">
                        <v class="dee">
                            用户收货凭证（材料务必能
                            <text class="ll">明确表明用户已收到货</text>
                            ，例团员买家秀、售后反馈等）
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'harvestImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'harvestImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'harvestImages' })"
                                :canEdit="canEdit"
                                data-type="harvestImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/a7d7.png.slim.png"
                                :galleryUrl="harvestImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="isNoLogistics">
                        <v class="dee">
                            自提/同城配送商品货物交付现场照片【如司机送达货品照片、可提供几单当天用户手机订单页面现场提货照片】
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'deliveryImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'deliveryImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'deliveryImages' })"
                                :canEdit="canEdit"
                                data-type="deliveryImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/a94a.png.slim.png"
                                :galleryUrl="deliveryImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="isNoLogistics">
                        <v class="dee">货运信息，司机沟通截图、货运费用等相关凭证</v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'transportImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'transportImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'transportImages' })"
                                :canEdit="canEdit"
                                data-type="transportImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/2dfe.png.slim.png"
                                :galleryUrl="transportImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="isLogistics || isNoLogistics">
                        <v class="dee">涉及大金额的付款截图和沟通记录</v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'payChatImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'payChatImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'payChatImages' })"
                                :canEdit="canEdit"
                                data-type="payChatImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/6f41.png.slim.png"
                                :galleryUrl="payChatImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                        </v>
                    </v>
                    <v class="ded" v-if="isVirtual">
                        <v class="dee">
                            虚拟核销证明
                            <text class="dl">(必填)</text>
                            <text class="def">*</text>
                        </v>
                        <v class="amw">
                            <kv
                                @addImage="addImage($event, { type: 'virtualGoodsSellImages' })"
                                @deleteGallery="deleteGallery($event, { type: 'virtualGoodsSellImages' })"
                                @onGalleryUrlChange="handleGalleryUrlChange($event, { type: 'virtualGoodsSellImages' })"
                                :canEdit="canEdit"
                                data-type="virtualGoodsSellImages"
                                defaultUrl="https://promotion.pddpic.com/promo/ktt/wx/b601.png.slim.png"
                                :galleryUrl="virtualGoodsSellImages"
                                :grap="24"
                                :itemHeight="212"
                                :itemWidth="212"
                                :length="8"
                            ></kv>
                            <v class="deg">
                                提醒:
                                课程类虚拟商品需提供上课证明(课程安排,课程上课附带时间的照片)，线下活动类虚拟商品需提供活动安排截图/照片，酒店住宿类虚拟商品需提供酒店合作材料/入住证明
                            </v>
                        </v>
                    </v>
                </v>
                <t></t>
                <v class="dek">
                    <button @tap.stop.prevent="submit" :class="'hk ' + (canEdit ? '' : 'b')">提交</button>
                    <t></t>
                </v>
            </v>
            <i @cancel="backAndStore" @confirm="confirm" cancelText="取消" confirmText="确定" contentClass="den" v-if="showCancelModal">
                <v class="t">审核材料编辑中</v>
                <v class="dl">您的店铺存在风险，请继续编辑提交相关资质审核</v>
            </i>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/y');
var a = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var i = require('../../../c');
var s = require('../../$/a5');
var r = require('../../c');
var l = ['deliveryType', 'orderSnList'];
var n = {
    INIT: 0,
    NO_REVIEWED: 1,
    NO_PASS: 2,
    PASS: 3,
    PARTIAL_REFUSE: 7
};
var u = 'img';
(0, s.p)({
    pageProperties: r.cU,
    isManualReview: false,
    mixins: [i.gl],
    data: {
        yellowTip: '',
        showCancelModal: false,
        hasSubmitSuccess: false,
        canEdit: true,
        commit: false,
        reject: false,
        status: 0,
        COMMIT_STATUS: n,
        showRiskReview: true,
        idCardImages: [],
        licenseImages: [],
        facadeImages: [],
        signContractImages: [],
        environmentImages: [],
        selfPickupDeliveryImages: [],
        virtualDeliveryImages: [],
        receiptImages: [],
        communicateGoodsDetailImages: [],
        communityChatImages: [],
        deliveryChatImages: [],
        transportImages: [],
        harvestImages: [],
        deliveryImages: [],
        virtualGoodsSellImages: [],
        payChatImages: [],
        note: '',
        NEW_MAX: 9,
        riskList: [],
        userMaterialSn: '',
        useNewVersion: false,
        showRiskPage: false,
        EL_TYPE: u,
        isLogistics: true,
        isVirtual: false,
        isNoLogistics: false,
        orderSnStr: '',
        isPartShow: false,
        partShowMaterials: [],
        refuseData: {},
        communicateGoodsDetailText: '',
        fulfillmentText: '',
        completeFulfillment: false,
        unShipOrders: ''
    },
    onLoad: (0, i._)(function () {
        var that = this;
        var { is_manual_review: a } = that.$query;
        return (0, i.D)(function () {
            if (a) {
                that.isManualReview = !!a;
                return (0, i.f)(that.queryIsCommitCertificate().catch(i.e), function (a) {
                    that.setData({
                        yellowTip: '为快速解决您的问题，请将所需材料尽快提供到审核小组',
                        showRiskPage: true,
                        useNewVersion: a
                    });
                    if (a) {
                        that.queryWithdrawUserInfo();
                    }
                });
            }
            that.setData({
                showRiskPage: true
            });
            that.fetchSubmittals();
        });
    }),
    queryIsCommitCertificate: (0, i._)(function () {
        return (0, i.f)(
            this.$baseRequest({
                url: '/api/ktt/safe/withdraw/audit/query/certificate',
                $c: true,
                $s: true
            }).catch(i.e),
            function (e) {
                e = e || {};
                var { tipsInfo: a, commitResult: t, useNewVersion: s } = e || {};
                return (0, i.d)(
                    function () {
                        if (!t && a) {
                            return (0, i.f)(
                                (0, i.aj)({
                                    title: a
                                }),
                                function () {
                                    if (getCurrentPages().length > 1) {
                                        (0, i.dy)();
                                    } else {
                                        (0, i.bk)({
                                            url: i.L.index
                                        });
                                    }
                                }
                            );
                        }
                    },
                    function () {
                        return s;
                    }
                );
            }
        );
    }),
    addImage: (0, i._)(function (e) {
        var that = this;
        var { type: s, maxSize: r } = (0, i.g)(e);
        var l = (0, i.k)(that, s) || [];
        if (!(l.length >= r)) {
            return (0, i.a8)(
                (0, i.bH)(r - l.length, {
                    anti: false,
                    isRect: false,
                    onSizeChange: (e) => {
                        that.setData(t({}, s, [...l, ...e]));
                    }
                }).catch(i.e)
            );
        }
        (0, i.h)({
            title: '最多只能上传' + r + '张图片',
            icon: 'none'
        });
    }),
    deleteGallery(e) {
        var { index: a, type: s } = (0, i.g)(e);
        var r = [...((0, i.k)(this, s) || [])];
        r.splice(a, 1);
        this.setData(t({}, s, r));
    },
    handleGalleryUrlChange(e) {
        var a = (0, i.g)(e, 'type');
        var { galleryUrl: s } = (0, i.g)(e);
        this.setData(t({}, a, s));
    },
    onInput(e) {
        var { value: a } = e.detail;
        this.setData({
            note: a
        });
    },
    confirm() {
        this.setData({
            showCancelModal: false
        });
    },
    submit: (0, i._)(function () {
        var that = this;
        var {
            note: t,
            canEdit: s,
            idCardImages: l,
            licenseImages: n,
            facadeImages: u,
            signContractImages: m,
            environmentImages: d,
            selfPickupDeliveryImages: o,
            virtualDeliveryImages: c,
            receiptImages: g,
            communicateGoodsDetailImages: h,
            communityChatImages: I,
            deliveryChatImages: p,
            transportImages: v,
            harvestImages: f,
            deliveryImages: y,
            virtualGoodsSellImages: S,
            payChatImages: D,
            isLogistics: b,
            isVirtual: q,
            isNoLogistics: w
        } = that;
        if (!s) {
            return that.$showToast({
                title: '您已提交过资料'
            });
        }
        var C = new i.bN();
        C.add('required', t, '请填写生意模式说明');
        C.add('required', b || q || w, '请选择发货类型');
        C.add('required', l.length, '请上传团长手持身份证照片');
        if (b) {
            C.add('required', d.length, '请上传发货类型证明');
        }
        if (w) {
            C.add('required', o.length, '请上传发货类型证明');
            C.add('required', y.length, '自提/同城配送商品货物交付现场照片');
        }
        if (q) {
            C.add('required', c.length, '请上传发货类型证明');
            C.add('required', S.length, '虚拟核销证明');
        }
        if (b || w) {
            C.add('required', g.length, '请上传近期主要售卖商品进货单据');
            C.add('required', p.length, '商品交付相关聊天截图');
        }
        C.add('required', h.length, '请上传与用户沟通涉及商品明细的证明');
        C.add('required', I.length, '请上传社群聊天售货截图');
        C.add('required', f.length, '用户收货相关凭证');
        var k = C.validate();
        if (!k) {
            var T = {
                idCardImages: l.map((e) => e.url),
                licenseImages: n.map((e) => e.url),
                facadeImages: u.map((e) => e.url),
                signContractImages: m.map((e) => e.url),
                communicateGoodsDetailImages: h.map((e) => e.url),
                communityChatImages: I.map((e) => e.url),
                harvestImages: f.map((e) => e.url)
            };
            var R = [];
            if (b) {
                Object.assign(T, {
                    environmentImages: d.map((e) => e.url)
                });
                R.push(0);
            }
            if (w) {
                Object.assign(T, {
                    selfPickupDeliveryImages: o.map((e) => e.url),
                    deliveryImages: y.map((e) => e.url),
                    transportImages: v.map((e) => e.url)
                });
                R.push(2);
            }
            if (q) {
                Object.assign(T, {
                    virtualDeliveryImages: c.map((e) => e.url),
                    virtualGoodsSellImages: S.map((e) => e.url)
                });
                R.push(1);
            }
            if (b || w) {
                Object.assign(T, {
                    receiptImages: g.map((e) => e.url),
                    deliveryChatImages: p.map((e) => e.url),
                    payChatImages: D.map((e) => e.url)
                });
            }
            return (0, i.f)(
                that.$showModal(
                    a(
                        a(
                            {},
                            n.length
                                ? {
                                      title: '确认提交材料吗?',
                                      content: '请确保身份证和营业执照上文字清晰可见。如果内容模糊，可能导致申诉不通过。'
                                  }
                                : {
                                      title: '营业执照未上传，是否继续提交',
                                      content: '如果材料不完整，可能导致申诉不通过。请确保身份证上文字清晰可见。'
                                  }
                        ),
                        {},
                        {
                            cancelText: '返回修改',
                            confirmText: '确认提交'
                        }
                    )
                ),
                function (s) {
                    if (null == s ? void 0 : s.confirm) {
                        return that
                            .$baseRequest(
                                a(
                                    a({}, r.cV),
                                    {},
                                    {
                                        data: a(
                                            a(
                                                {
                                                    note: t,
                                                    deliveryTypes: R
                                                },
                                                T
                                            ),
                                            {},
                                            {
                                                type: that.isManualReview ? 1 : 0
                                            }
                                        )
                                    }
                                )
                            )
                            .then(() => {
                                that.setData({
                                    hasSubmitSuccess: true
                                });
                            })
                            .catch(i.e);
                    }
                }
            );
        }
        that.$showToast({
            title: k
        });
    }),
    partRefuseSubmit: (0, i._)(function () {
        var that = this;
        var {
            note: t,
            canEdit: s,
            idCardImages: l,
            licenseImages: n,
            facadeImages: u,
            signContractImages: m,
            environmentImages: d,
            selfPickupDeliveryImages: o,
            virtualDeliveryImages: c,
            receiptImages: g,
            communicateGoodsDetailImages: h,
            communityChatImages: I,
            completeFulfillment: p,
            deliveryChatImages: v,
            transportImages: f,
            harvestImages: y,
            deliveryImages: S,
            virtualGoodsSellImages: D,
            payChatImages: b,
            communicateGoodsDetailText: q,
            fulfillmentText: w,
            unShipOrders: C,
            isPartShow: k,
            refuseData: T
        } = that;
        if (!s) {
            return that.$showToast({
                title: '您已提交过资料'
            });
        }
        var R = new i.bN();
        if (T.note) {
            R.add('required', t, '请填写生意模式说明');
        }
        if (T.idCardImages) {
            R.add('required', l.length, '请上传团长手持身份证照片');
        }
        if (T.environmentImages) {
            R.add('required', d.length, '请上传发货类型证明');
        }
        if (T.selfPickupDeliveryImages) {
            R.add('required', o.length, '请上传发货类型证明');
        }
        if (T.deliveryImages) {
            R.add('required', S.length, '自提/同城配送商品货物交付现场照片');
        }
        if (T.virtualDeliveryImages) {
            R.add('required', c.length, '请上传发货类型证明');
        }
        if (T.virtualGoodsSellImages) {
            R.add('required', D.length, '虚拟核销证明');
        }
        if (T.receiptImages) {
            R.add('required', g.length, '请上传近期主要售卖商品进货单据');
        }
        if (T.deliveryChatImages) {
            R.add('required', v.length, '商品交付相关聊天截图');
        }
        if (T.communicateGoodsDetailImages) {
            R.add('required', h.length, '请上传与用户沟通涉及商品明细的证明');
        }
        if (T.communityChatImages) {
            R.add('required', I.length, '请上传社群聊天售货截图');
        }
        if (T.harvestImages) {
            R.add('required', y.length, '用户收货相关凭证');
        }
        if (k) {
            if (T.communicateGoodsDetailText) {
                R.add('required', q, '请填写在售商品明细');
            }
            if (T.fulfillmentText) {
                R.add('required', w, '请填写当前履约证明');
            }
            if (T.unShipOrders) {
                R.add('required', C, '请填写未发货订单');
            }
        }
        var O = R.validate();
        if (!O) {
            var E = {
                idCardImages: l.map((e) => e.url),
                licenseImages: n.map((e) => e.url),
                facadeImages: u.map((e) => e.url),
                signContractImages: m.map((e) => e.url),
                communicateGoodsDetailImages: h.map((e) => e.url),
                communityChatImages: I.map((e) => e.url),
                harvestImages: y.map((e) => e.url)
            };
            if (T.environmentImages) {
                Object.assign(E, {
                    environmentImages: d.map((e) => e.url)
                });
            }
            if (T.selfPickupDeliveryImages) {
                Object.assign(E, {
                    selfPickupDeliveryImages: o.map((e) => e.url)
                });
            }
            if (T.deliveryImages) {
                Object.assign(E, {
                    deliveryImages: S.map((e) => e.url)
                });
            }
            if (T.transportImages) {
                Object.assign(E, {
                    transportImages: f.map((e) => e.url)
                });
            }
            if (T.virtualDeliveryImages) {
                Object.assign(E, {
                    virtualDeliveryImages: c.map((e) => e.url)
                });
            }
            if (T.virtualGoodsSellImages) {
                Object.assign(E, {
                    virtualGoodsSellImages: D.map((e) => e.url)
                });
            }
            if (T.receiptImages) {
                Object.assign(E, {
                    receiptImages: g.map((e) => e.url)
                });
            }
            if (T.deliveryChatImages) {
                Object.assign(E, {
                    deliveryChatImages: v.map((e) => e.url)
                });
            }
            if (T.payChatImages) {
                Object.assign(E, {
                    payChatImages: b.map((e) => e.url)
                });
            }
            if ('boolean' == typeof T.completeFulfillment) {
                Object.assign(E, {
                    completeFulfillment: p
                });
            }
            if (k) {
                Object.assign(E, {
                    communicateGoodsDetailText: q,
                    fulfillmentText: w,
                    unShipOrders: C
                });
            }
            return (0, i.f)(
                that.$showModal(
                    a(
                        a(
                            {},
                            T.licenseImages
                                ? n.length
                                    ? {
                                          title: '确认提交材料吗?'
                                      }
                                    : {
                                          title: '营业执照未上传，是否继续提交',
                                          content: '如果材料不完整，可能导致申诉不通过'
                                      }
                                : {
                                      title: '确认提交材料吗?'
                                  }
                        ),
                        {},
                        {
                            cancelText: '返回修改',
                            confirmText: '确认提交'
                        }
                    )
                ),
                function (s) {
                    if (null == s ? void 0 : s.confirm) {
                        return that
                            .$baseRequest(
                                a(
                                    a({}, r.cV),
                                    {},
                                    {
                                        data: a(
                                            a(
                                                {
                                                    note: t
                                                },
                                                E
                                            ),
                                            {},
                                            {
                                                type: that.isManualReview ? 1 : 0
                                            }
                                        )
                                    }
                                )
                            )
                            .then(() => {
                                that.setData({
                                    hasSubmitSuccess: true
                                });
                            })
                            .catch(i.e);
                    }
                }
            );
        }
        that.$showToast({
            title: O
        });
    }),
    handleBack() {
        var { hasSubmitSuccess: e, note: a, useNewVersion: t, idCardImages: s } = this;
        if (t) {
            (0, i.dy)();
        } else {
            var r = a.length || s.length;
            !e && r && this.canEdit
                ? this.setData({
                      showCancelModal: true
                  })
                : (0, i.dy)();
        }
    },
    backAndStore() {
        (0, i.dy)();
    },
    back() {
        (0, i.dy)();
    },
    fetchSubmittals: (0, i._)(function () {
        var that = this;
        return (0, i.f)(that.$baseRequest(a({}, r.cW)).catch(i.e), function (s) {
            if (null == s ? void 0 : s.info) {
                var r = (0, i.k)(s, 'info') || {};
                var { deliveryType: u, orderSnList: m } = r;
                var d = e(r, l);
                var o = {
                    isLogistics: (u || []).includes(0),
                    isVirtual: (u || []).includes(1),
                    isNoLogistics: (u || []).includes(2),
                    orderSnStr: (m || []).join('、')
                };
                Object.entries(d).forEach((e) => {
                    var [a, t] = e;
                    Array.isArray(t)
                        ? (o[a] = t.map((e) => ({
                              url: e
                          })))
                        : null != t && (o[a] = t);
                });
                var c = (0, i.k)(s, 'isPartShow');
                var g = (0, i.k)(s, 'partShowMaterials') || [];
                if (c) {
                    var h = {};
                    (g || []).forEach((e) => {
                        h[e.name] = true;
                    });
                    return void that.setData(
                        a(
                            {
                                yellowTip:
                                    r.status === n.INIT || r.status === n.NO_REVIEWED
                                        ? '您的店铺存在风险，请提交相关资质审核'
                                        : r.refuseReason
                                        ? '驳回原因：' + r.refuseReason
                                        : '您的店铺存在风险，请提交相关资质审核',
                                isPartShow: c,
                                partShowMaterials: g,
                                refuseData: h
                            },
                            o
                        ),
                        that.checkEdit
                    );
                }
                r.status === n.INIT
                    ? that.setData(
                          a(
                              {
                                  yellowTip: '您的店铺存在风险，请提交相关资质审核'
                              },
                              o
                          )
                      )
                    : that.setData(
                          a(
                              {
                                  yellowTip: r.refuseReason ? '驳回原因：' + r.refuseReason : '您的店铺存在风险，请提交相关资质审核'
                              },
                              o
                          ),
                          that.checkEdit
                      );
            }
        });
    }),
    checkEdit() {
        [n.INIT, n.NO_PASS, n.PARTIAL_REFUSE].includes(this.status)
            ? this.setData({
                  canEdit: true
              })
            : this.setData({
                  canEdit: false
              });
    },
    queryWithdrawUserInfo: (0, i._)(function () {
        var that = this;
        return (0, i.f)(
            that
                .$baseRequest({
                    url: '/api/ktt/safe/user_material/base_info/query',
                    $c: true,
                    $s: true
                })
                .catch(i.e),
            function (t) {
                if (t) {
                    var { elements: s, userMaterialSn: r = '' } = t;
                    var l = (s || []).map((e) => {
                        var { elementType: t, elementValue: s } = e;
                        return a(
                            a({}, e),
                            {},
                            {
                                elementValue:
                                    t === u
                                        ? (0, i.aF)(() => JSON.parse(s), []).map((e) => ({
                                              url: e
                                          }))
                                        : s
                            }
                        );
                    });
                    that.setData({
                        riskList: l,
                        userMaterialSn: r
                    });
                }
            }
        );
    }),
    newHandleGalleryUrlChange(e) {
        var { idx: a } = (0, i.g)(e);
        var { galleryUrl: s } = (0, i.g)(e);
        this.setData(t({}, 'riskList[' + a + '].elementValue', s));
    },
    newDeleteGallery(e) {
        var { index: a, idx: s } = (0, i.g)(e);
        var { riskList: r } = this;
        var l = [...((0, i.k)(r, s + '.elementValue') || [])];
        l.splice(a, 1);
        this.setData(t({}, 'riskList[' + s + '].elementValue', l));
    },
    newAddImage: (0, i._)(function (e) {
        var that = this;
        var { idx: s } = (0, i.g)(e);
        var { riskList: r } = that;
        var l = (0, i.k)(r, s + '.elementValue') || [];
        if (!(l.length >= 9)) {
            return (0, i.a8)(
                (0, i.bH)(9 - l.length, {
                    anti: false,
                    isRect: false,
                    onSizeChange: (e) => {
                        that.setData(t({}, 'riskList[' + s + '].elementValue', [...l, ...e]));
                    }
                }).catch(i.e)
            );
        }
        (0, i.h)({
            title: '最多只能上传9张图片',
            icon: 'none'
        });
    }),
    newOnInput(e) {
        var { value: a, idx: s } = (0, i.g)(e);
        this.setData(t({}, 'riskList[' + s + '].elementValue', a));
    },
    newHandleSubmit: (0, i._)(function () {
        for (var that = this, { riskList: a = [], userMaterialSn: t } = that, s = '', r = 0; r < a.length; r++) {
            var { required: l, elementValue: n } = a[r];
            if (l && n.length < 1) {
                s = '请填写第' + (r + 1) + '项的内容';
                break;
            }
        }
        if (!s) {
            var m = a.map((e) => {
                var { elementValue: a, elementKey: t, elementType: i } = e;
                return {
                    elementKey: t,
                    elementValue: i === u ? JSON.stringify(a.map((e) => e.url)) : a
                };
            });
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt/safe/user_material/base_info/commit',
                        $c: true,
                        $s: true,
                        data: {
                            elements: m,
                            userMaterialSn: t
                        }
                    })
                    .catch(i.e),
                function (a) {
                    if (null == a ? void 0 : a.success) {
                        that.setData({
                            hasSubmitSuccess: true
                        });
                    }
                }
            );
        }
        that.$showToast({
            title: s
        });
    }),
    partialRefuseInput(e) {
        var { value: a, type: s } = (0, i.g)(e);
        this.setData(t({}, s, a));
    },
    setCompleteStatusChecked() {
        this.setData({
            completeFulfillment: true
        });
    },
    setCompleteStatusUnChecked() {
        this.setData({
            completeFulfillment: false
        });
    }
});
</script>
<style>
page {
    flex-direction: column;
    min-height: 100vh;
}
.c6w,
page {
    display: flex;
}
.c6w {
    align-items: center;
    flex: auto;
    flex-direction: column;
    line-height: 1;
}
.c6w .dd5 {
    flex: 1;
}
.c6w .dd6 {
    flex: 2;
}
.c6w .dd7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aaf3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 260rpx;
    width: 260rpx;
}
.c6w .bm2 {
    color: #151516;
    font-size: 32rpx;
}
.dd8 {
    padding-bottom: 162rpx;
}
.dd8 .dd9 {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 32rpx;
}
.dd8 .dd_ {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.dd8 .dd_ .dd- {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    padding: 32rpx;
}
.dd8 .dd_ .dd-.dea {
    padding: 32rpx 32rpx 0;
}
.dd8 .dd_ .dd- .ctq {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 1;
    margin-left: 8rpx;
}
.dd8 .dd_ .dd- .deb {
    background-color: #fff9e4;
    border-radius: 8rpx;
    color: #ff6722;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 32rpx;
    margin-top: 24rpx;
    padding: 16rpx 20rpx;
    width: 686rpx;
}
.dd8 .dd_ .ari {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 0 0 32rpx;
}
.dd8 .dd_ .ari .b0c {
    align-items: center;
    display: flex;
    margin: 24rpx 0 30rpx;
}
.dd8 .dd_ .ari .arl {
    align-items: center;
    display: flex;
    margin-left: 32rpx;
}
.dd8 .dd_ .ari .arl.dec {
    margin-left: 58rpx;
}
.dd8 .dd_ .ari .arl text {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.dd8 .dd_ .ded {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.dd8 .dd_ .dee {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
    padding: 40rpx 32rpx 0;
}
.dd8 .dd_ .dee .dl {
    color: #9c9c9c;
}
.dd8 .dd_ .dee .def {
    color: #ff6722;
}
.dd8 .dd_ .amw {
    padding: 32rpx 30rpx 40rpx;
}
.dd8 .dd_ .deg {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 24rpx;
}
.dd8 .aia {
    background: #fff;
    margin-top: 24rpx;
    padding: 0 32rpx 32rpx;
}
.dd8 .aia .dee {
    padding: 0;
}
.dd8 .aia .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    height: 32rpx;
    line-height: 32rpx;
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
    min-height: 120rpx;
    width: 638rpx;
}
.dd8 .aia .deh .b4a {
    color: hsla(0, 0%, 61%, 0.8);
}
.dd8 .aia .deh .dej {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 1;
    text-align: right;
}
.dd8 .aia .deh .dej text {
    color: #58595b;
}
.dd8 .dek {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 100;
}
.dd8 .dek .hk {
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
.dd8 .dek .b {
    opacity: 0.5;
}
.dd8 .ll {
    color: #e02e24;
}
.ckv {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    height: calc(100vh - 176rpx);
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
.den {
    padding: 52rpx 0 40rpx;
}
.den .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    height: 34rpx;
    line-height: 34rpx;
    text-align: center;
}
.den .dl {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    height: 40rpx;
    line-height: 40rpx;
    margin: 24rpx 40rpx 0;
}
</style>
