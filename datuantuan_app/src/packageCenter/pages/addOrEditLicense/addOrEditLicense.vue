<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="brandUid ? '编辑经营许可证' : '新增经营许可证'"></el>
            <v class="bfj">
                <v class="b0m">仅支持上传账号认证企业自己持有的证照，且证照拍摄完整、清晰、不可遮盖关键信息</v>
                <scroll-view scrollY class="h5">
                    <v class="aga" v-if="!brandUid">
                        <v class="t">选择许可证类型</v>
                        <v class="tab-wrap">
                            <v @tap.native="handleTabChange($event, { type: TAB_TYPE.food })" :class="'a1f ' + (tabType === TAB_TYPE.food ? 'a0l' : '')" :data-type="TAB_TYPE.food">
                                食品经营许可
                            </v>
                            <v
                                @tap.native="handleTabChange($event, { type: TAB_TYPE.publish, value: BRAND_TYPE.publish })"
                                :class="'a1f ' + (tabType === TAB_TYPE.publish ? 'a0l' : '') + ' ' + (disabledMap[BRAND_TYPE.publish].disable ? 'ab' : '')"
                                :data-type="TAB_TYPE.publish"
                                :data-value="BRAND_TYPE.publish"
                            >
                                出版物经营许可
                            </v>
                            <v
                                @tap.native="handleTabChange($event, { type: TAB_TYPE.agricultural, value: BRAND_TYPE.pesticideProductionLicense })"
                                :class="'a1f ' + (tabType === TAB_TYPE.agricultural ? 'a0l' : '') + ' ' + (disabledMap[BRAND_TYPE.pesticideProductionLicense].disable ? 'ab' : '')"
                                :data-type="TAB_TYPE.agricultural"
                                :data-value="BRAND_TYPE.pesticideProductionLicense"
                            >
                                农资经营许可
                            </v>
                            <v
                                @tap.native="handleTabChange($event, { type: TAB_TYPE.virtual })"
                                :class="'a1f ' + (tabType === TAB_TYPE.virtual ? 'a0l' : '')"
                                :data-type="TAB_TYPE.virtual"
                            >
                                虚拟商品经营许可
                            </v>
                        </v>
                    </v>
                    <block v-if="tabType === TAB_TYPE.publish">
                        <v class="aga">
                            <v class="t">
                                出版物经营许可证
                                <text class="cuq">(*请上传原图)</text>
                                <v @tap.native="AS" class="a42">查看示例</v>
                            </v>
                            <v class="e9">
                                <ee
                                    useDefaultUpload
                                    @onGalleryUrlChange="AM($event, { path: 'brandCertificate' })"
                                    :countOneLine="5"
                                    data-path="brandCertificate"
                                    :galleryUrl="brandCertificate"
                                    :isRect="false"
                                    :itemHeight="116"
                                    :itemWidth="116"
                                    :length="3"
                                ></ee>
                            </v>
                        </v>
                        <v class="aga cuj">
                            <v class="t">许可证编号</v>
                            <input @blur="handleStandardBlur" @input="L" class="a_e" data-path="brandSn" placeholder="请输入许可证编号" placeholderClass="c" :value="brandSn" />
                        </v>
                        <v class="aga cuj">
                            <v class="t">有效期截止至</v>
                            <v class="cur">
                                <cb @change="changeEndDate" :value="expireAtStr">
                                    <v class="crj">
                                        <v class="cus" :style="'color: ' + (expireAtStr ? '#58595B' : '#9c9c9c')">{{ expireAtStr ? expireAtStr : '选择日期' }}</v>
                                        <v class="crk"></v>
                                    </v>
                                </cb>
                            </v>
                        </v>
                        <v class="aga">
                            <v class="t">
                                证件核实方式
                                <text>(选填)</text>
                            </v>
                            <v class="cut">
                                <textarea
                                    disableDefaultPadding
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    class="cuu"
                                    cursorSpacing="40"
                                    data-path="brandSecondProof"
                                    maxlength="200"
                                    placeholder="请输入证件核实方式"
                                    placeholderClass="c"
                                    :value="brandSecondProof"
                                ></textarea>
                            </v>
                            <v class="dl">请填写您证照的官方公式网址并备注查询步骤，若无，请填写官方联系方式(区号+号码)并备注部门</v>
                            <v class="cuw">
                                <ee
                                    useDefaultUpload
                                    addTitle="上传图片"
                                    @onGalleryUrlChange="AM($event, { path: 'brandSecondProofImages' })"
                                    :countOneLine="brandSecondProofImages.length > 2 ? 3 : brandSecondProofImages.length + 1"
                                    data-path="brandSecondProofImages"
                                    :galleryUrl="brandSecondProofImages"
                                    :isRect="false"
                                    :itemHeight="116"
                                    :itemWidth="116"
                                    :length="3"
                                ></ee>
                                <v class="cux">
                                    <hv :addHeight="116" :addWidth="116" @add="A7" @onDelete="A8" :height="116" :itemContent="brandSecondProofVideos[0]"></hv>
                                </v>
                            </v>
                        </v>
                    </block>
                    <block v-else-if="tabType === TAB_TYPE.food">
                        <v class="aga cuj" v-if="!brandUid">
                            <v class="t">许可类型</v>
                            <v @tap.native="setDataBooleanChange($event, { path: 'showOperatePanel' })" class="cur" data-path="showOperatePanel">
                                <v class="crj">
                                    <v class="cus" :style="'color: ' + (brandType ? '#58595B' : '#9c9c9c')">
                                        {{ brandType ? BRAND_DATA_MAP[brandType].title : '请选择食品经营许可类型' }}
                                    </v>
                                    <v class="crk"></v>
                                </v>
                            </v>
                        </v>
                        <block v-if="brandType">
                            <v class="aga">
                                <v class="t">
                                    {{ brandUid ? BRAND_DATA_MAP[brandType].title : '证件照片' }}
                                    <text class="cuq">(*请上传原图)</text>
                                    <v @tap.native="AS" class="a42">查看示例</v>
                                </v>
                                <v class="e9">
                                    <ee
                                        useDefaultUpload
                                        @onGalleryUrlChange="AM($event, { path: 'brandCertificate' })"
                                        :countOneLine="5"
                                        data-path="brandCertificate"
                                        :galleryUrl="brandCertificate"
                                        :isRect="false"
                                        :itemHeight="116"
                                        :itemWidth="116"
                                        :length="3"
                                    ></ee>
                                </v>
                            </v>
                            <v class="aga cuk" v-if="brandType === BRAND_TYPE.foodSales">
                                <v class="t">备案材料编号</v>
                                <v class="ckq">
                                    <input
                                        @blur="handleStandardBlur"
                                        @input="L"
                                        class="a_e"
                                        data-path="brandSn"
                                        placeholder="请输入备案材料编号"
                                        placeholderClass="c"
                                        :value="brandSn"
                                    />
                                    <v class="dl">
                                        1.请填写YB/BZ等开头的预包装备案编号 2.特殊情况：①如您“多证合一”提供营业执照，此处请填写“统一信用代码”；②
                                        如预包装采集表没有备案编号，此处请填写“统一社会信用代码”
                                    </v>
                                </v>
                            </v>
                            <v class="aga cuj" v-if="brandType === BRAND_TYPE.foodBusiness || brandType === BRAND_TYPE.foodProduction">
                                <v class="t">许可证编号</v>
                                <input @blur="handleStandardBlur" @input="L" class="a_e" data-path="brandSn" placeholder="请输入许可证编号" placeholderClass="c" :value="brandSn" />
                            </v>
                            <v class="aga cuj" v-if="brandType === BRAND_TYPE.smallWordShop">
                                <v class="t">证照编号</v>
                                <input @blur="handleStandardBlur" @input="L" class="a_e" data-path="brandSn" placeholder="请输入证照编号" placeholderClass="c" :value="brandSn" />
                            </v>
                            <v
                                class="aga cuk"
                                v-if="
                                    brandType === BRAND_TYPE.foodBusiness ||
                                    brandType === BRAND_TYPE.foodSales ||
                                    brandType === BRAND_TYPE.smallWordShop ||
                                    expireAtType === EXPIRE_TYPE.long
                                "
                            >
                                <v class="t">有效期</v>
                                <v class="select-time-right">
                                    <v class="cul">
                                        <v
                                            @tap.native="handleChange($event, { path: 'expireAtType', value: EXPIRE_TYPE.short })"
                                            class="cum"
                                            data-path="expireAtType"
                                            :data-value="EXPIRE_TYPE.short"
                                        >
                                            <m :select="expireAtType === EXPIRE_TYPE.short"></m>
                                            <text>有截止日期</text>
                                        </v>
                                        <v
                                            @tap.native="handleChange($event, { path: 'expireAtType', value: EXPIRE_TYPE.long })"
                                            class="cum"
                                            data-path="expireAtType"
                                            :data-value="EXPIRE_TYPE.long"
                                        >
                                            <m :select="expireAtType === EXPIRE_TYPE.long"></m>
                                            <text>长期</text>
                                        </v>
                                    </v>
                                    <v class="cun">若无有效截止日期，可选长期</v>
                                </v>
                            </v>
                            <v class="aga cuj" v-if="expireAtType === EXPIRE_TYPE.short">
                                <v class="t">有效期截止至</v>
                                <v class="cur">
                                    <cb @change="changeEndDate" :value="expireAtStr">
                                        <v class="crj">
                                            <v class="cus" :style="'color: ' + (expireAtStr ? '#58595B' : '#9c9c9c')">{{ expireAtStr ? expireAtStr : '选择日期' }}</v>
                                            <v class="crk"></v>
                                        </v>
                                    </cb>
                                </v>
                            </v>
                            <v class="aga cuk" v-if="brandType === BRAND_TYPE.foodProduction">
                                <v class="t">食品类别</v>
                                <v @tap.native="Ba($event, { path: 'showCategoryPanel' })" class="cur" data-path="showCategoryPanel">
                                    <v class="crj">
                                        <v class="cus" :style="'color: ' + (selectCategoryStr ? '#58595B' : '#9c9c9c')">{{ selectCategoryStr ? selectCategoryStr : '请选择' }}</v>
                                        <v class="crk"></v>
                                    </v>
                                </v>
                            </v>
                            <v class="aga cuk" v-if="brandType === BRAND_TYPE.smallWordShop">
                                <v class="t">注册省份</v>
                                <v @tap.native="setDataBooleanChange($event, { path: 'showSelectProvincePanel' })" class="cur" data-path="showSelectProvincePanel">
                                    <v class="crj">
                                        <v class="cus" :style="'color: ' + (registerProvinceName ? '#58595B' : '#9c9c9c')">
                                            {{ registerProvinceName ? registerProvinceName : '请选择' }}
                                        </v>
                                        <v class="crk"></v>
                                    </v>
                                </v>
                            </v>
                            <v class="aga cuk" v-if="brandType === BRAND_TYPE.foodBusiness || brandType === BRAND_TYPE.foodSales || brandType === BRAND_TYPE.smallWordShop">
                                <v class="t">经营范围</v>
                                <v @tap.native="Bd" class="cur">
                                    <v class="crj">
                                        <v class="cus" :style="'color: ' + (selectBusinessStr ? '#58595B' : '#9c9c9c')">{{ selectBusinessStr ? selectBusinessStr : '请选择' }}</v>
                                        <v class="crk"></v>
                                    </v>
                                </v>
                            </v>
                            <v class="aga cuk" v-if="brandType === BRAND_TYPE.foodBusiness && businessScopeMp[FOOD_BUSINESS_MAP.liquor]">
                                <v class="t">酒类制品承诺 书</v>
                                <v class="cur">
                                    <v class="cuo">
                                        <v
                                            @tap.native="handleChange($event, { path: 'alcoholProductCommitmentType', value: ALCOHOL_PRODUCT_COMMITMENT_TYPE.packagingFood })"
                                            class="cup"
                                            data-path="alcoholProductCommitmentType"
                                            :data-value="ALCOHOL_PRODUCT_COMMITMENT_TYPE.packagingFood"
                                        >
                                            <m :select="alcoholProductCommitmentType === ALCOHOL_PRODUCT_COMMITMENT_TYPE.packagingFood"></m>
                                            <text>食品经营许可证的经营范围无“酒类”有“预包装食品”，我承诺已与当地食药监确认，预包装食品可以经营酒类</text>
                                        </v>
                                        <v
                                            @tap.native="
                                                handleChange($event, { path: 'alcoholProductCommitmentType', value: ALCOHOL_PRODUCT_COMMITMENT_TYPE.licenseContainsLiquor })
                                            "
                                            class="cup"
                                            data-path="alcoholProductCommitmentType"
                                            :data-value="ALCOHOL_PRODUCT_COMMITMENT_TYPE.licenseContainsLiquor"
                                        >
                                            <m :select="alcoholProductCommitmentType === ALCOHOL_PRODUCT_COMMITMENT_TYPE.licenseContainsLiquor"></m>
                                            <text>我上传的食品经营许可证的经营范围内含“酒类”</text>
                                        </v>
                                    </v>
                                </v>
                            </v>
                            <v
                                class="aga cuk"
                                v-if="
                                    brandType === BRAND_TYPE.foodBusiness ||
                                    brandType === BRAND_TYPE.foodSales ||
                                    brandType === BRAND_TYPE.smallWordShop ||
                                    brandType === BRAND_TYPE.foodProduction
                                "
                            >
                                <v class="t">食品安全管理 员</v>
                                <v class="ckq">
                                    <input
                                        @blur="handleStandardBlur"
                                        @input="L"
                                        class="a_e"
                                        data-path="foodSafetyManagerName"
                                        placeholder="请输入食品安全管理员姓名"
                                        placeholderClass="c"
                                        :value="foodSafetyManagerName"
                                    />
                                    <v class="dl">食品安全管理员需为真实有效个人，可填入营业执照法人或经营者</v>
                                </v>
                            </v>
                            <v
                                class="aga cuk"
                                v-if="
                                    brandType === BRAND_TYPE.foodBusiness ||
                                    brandType === BRAND_TYPE.foodSales ||
                                    brandType === BRAND_TYPE.smallWordShop ||
                                    brandType === BRAND_TYPE.foodProduction
                                "
                            >
                                <v class="t">我方承诺</v>
                                <v class="cur">
                                    <v class="cuo">
                                        <v
                                            @tap.native="setDataBooleanChange($event, { path: 'foodSafetyManagerCommitment', value: foodSafetyManagerCommitment })"
                                            class="cup"
                                            data-path="foodSafetyManagerCommitment"
                                            :data-value="foodSafetyManagerCommitment"
                                        >
                                            <m :select="foodSafetyManagerCommitment"></m>
                                            <text>我方上述食品安全管理员真实合法且具备担任食品安全管理员资格</text>
                                        </v>
                                    </v>
                                </v>
                            </v>
                            <v class="aga" v-if="brandType !== BRAND_TYPE.licenseGroupType">
                                <v class="t">
                                    证照核实辅助材料
                                    <text>(选填)</text>
                                </v>
                                <v class="cuw">
                                    <ee
                                        useDefaultUpload
                                        addTitle="上传图片"
                                        @onGalleryUrlChange="AM($event, { path: 'brandSecondProofImages' })"
                                        :countOneLine="brandSecondProofImages.length > 2 ? 3 : brandSecondProofImages.length + 1"
                                        data-path="brandSecondProofImages"
                                        :galleryUrl="brandSecondProofImages"
                                        :isRect="false"
                                        :itemHeight="116"
                                        :itemWidth="116"
                                        :length="3"
                                    ></ee>
                                    <v class="cux">
                                        <hv :addHeight="116" :addWidth="116" @add="A7" @onDelete="A8" :height="116" :itemContent="brandSecondProofVideos[0]"></hv>
                                    </v>
                                </v>
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    class="cuv"
                                    data-path="brandSecondProof"
                                    placeholder="证照的官方查询网址"
                                    placeholderClass="c"
                                    :value="brandSecondProof"
                                />
                                <v class="dl">
                                    1.请提供证照在官网的展示链接（您可联系当地发证机关，确认证照核验网址）。
                                    2.若证照上包含二维码，您可以扫描证照上的二维码后，将对应的网页链接复制后提供。
                                </v>
                            </v>
                        </block>
                    </block>
                    <block v-else-if="tabType === TAB_TYPE.agricultural">
                        <block v-if="brandType">
                            <v class="aga">
                                <v class="t">
                                    农药经营许可证/农药生产许可证
                                    <text class="cuq">(*请上传原图)</text>
                                    <v @tap.native="AS" class="a42">查看示例</v>
                                </v>
                                <v class="e9">
                                    <ee
                                        useDefaultUpload
                                        @onGalleryUrlChange="AM($event, { path: 'brandCertificate' })"
                                        :countOneLine="5"
                                        data-path="brandCertificate"
                                        :galleryUrl="brandCertificate"
                                        :isRect="false"
                                        :itemHeight="116"
                                        :itemWidth="116"
                                        :length="3"
                                    ></ee>
                                </v>
                            </v>
                            <v class="aga cuj">
                                <v class="t">有效期截止至</v>
                                <v class="cur">
                                    <cb @change="changeEndDate" :value="expireAtStr">
                                        <v class="crj">
                                            <v class="cus" :style="'color: ' + (expireAtStr ? '#58595B' : '#9c9c9c')">{{ expireAtStr ? expireAtStr : '选择日期' }}</v>
                                            <v class="crk"></v>
                                        </v>
                                    </cb>
                                </v>
                            </v>
                            <v class="aga">
                                <v class="t">
                                    证件核实方式
                                    <text>(选填)</text>
                                </v>
                                <v class="cut">
                                    <textarea
                                        disableDefaultPadding
                                        @blur="handleStandardBlur"
                                        @input="L"
                                        class="cuu"
                                        cursorSpacing="40"
                                        data-path="brandSecondProof"
                                        maxlength="200"
                                        placeholder="请输入证件核实方式"
                                        placeholderClass="c"
                                        :value="brandSecondProof"
                                    ></textarea>
                                </v>
                                <v class="dl">请填写您证照的官方公式网址并备注查询步骤，若无，请填写官方联系方式(区号+号码)并备注部门</v>
                                <v class="cuw">
                                    <ee
                                        useDefaultUpload
                                        addTitle="上传图片"
                                        @onGalleryUrlChange="AM($event, { path: 'brandSecondProofImages' })"
                                        :countOneLine="brandSecondProofImages.length > 2 ? 3 : brandSecondProofImages.length + 1"
                                        data-path="brandSecondProofImages"
                                        :galleryUrl="brandSecondProofImages"
                                        :isRect="false"
                                        :itemHeight="116"
                                        :itemWidth="116"
                                        :length="3"
                                    ></ee>
                                    <v class="cux">
                                        <hv :addHeight="116" :addWidth="116" @add="A7" @onDelete="A8" :height="116" :itemContent="brandSecondProofVideos[0]"></hv>
                                    </v>
                                </v>
                            </v>
                        </block>
                    </block>
                    <block v-else-if="tabType === TAB_TYPE.virtual">
                        <v class="aga cuj" v-if="!brandUid">
                            <v class="t">许可类型</v>
                            <v @tap.native="setDataBooleanChange($event, { path: 'showOperatePanel' })" class="cur" data-path="showOperatePanel">
                                <v class="crj">
                                    <v class="cus" :style="'color: ' + (brandType ? '#58595B' : '#9c9c9c')">
                                        {{ brandType ? BRAND_DATA_MAP[brandType].title : '请选择虚拟商品经营许可类型' }}
                                    </v>
                                    <v class="crk"></v>
                                </v>
                            </v>
                        </v>
                        <block v-if="brandType">
                            <v class="aga">
                                <v class="t">
                                    {{ brandUid ? BRAND_DATA_MAP[brandType].title : '证件照片' }}
                                    <text class="cuq">(*请上传原图)</text>
                                    <v @tap.native="AS" class="a42" v-if="BRAND_DATA_MAP[brandType].example">查看示例</v>
                                </v>
                                <v class="e9">
                                    <ee
                                        useDefaultUpload
                                        @onGalleryUrlChange="AM($event, { path: 'brandCertificate' })"
                                        :countOneLine="5"
                                        data-path="brandCertificate"
                                        :galleryUrl="brandCertificate"
                                        :isRect="false"
                                        :itemHeight="116"
                                        :itemWidth="116"
                                        :length="3"
                                    ></ee>
                                </v>
                            </v>
                            <v class="aga cuk" v-if="brandType === BRAND_TYPE.fireSafety">
                                <v class="t">有效期</v>
                                <v class="select-time-right">
                                    <v class="cul">
                                        <v
                                            @tap.native="handleChange($event, { path: 'expireAtType', value: EXPIRE_TYPE.short })"
                                            class="cum"
                                            data-path="expireAtType"
                                            :data-value="EXPIRE_TYPE.short"
                                        >
                                            <m :select="expireAtType === EXPIRE_TYPE.short"></m>
                                            <text>有截止日期</text>
                                        </v>
                                        <v
                                            @tap.native="handleChange($event, { path: 'expireAtType', value: EXPIRE_TYPE.long })"
                                            class="cum"
                                            data-path="expireAtType"
                                            :data-value="EXPIRE_TYPE.long"
                                        >
                                            <m :select="expireAtType === EXPIRE_TYPE.long"></m>
                                            <text>长期</text>
                                        </v>
                                    </v>
                                    <v class="cun">若无有效截止日期，可选长期</v>
                                </v>
                            </v>
                            <v class="aga cuj" v-if="expireAtType === EXPIRE_TYPE.short">
                                <v class="t">有效期截止至</v>
                                <v class="cur">
                                    <cb @change="changeEndDate" :value="expireAtStr">
                                        <v class="crj">
                                            <v class="cus" :style="'color: ' + (expireAtStr ? '#58595B' : '#9c9c9c')">{{ expireAtStr ? expireAtStr : '选择日期' }}</v>
                                            <v class="crk"></v>
                                        </v>
                                    </cb>
                                </v>
                            </v>
                        </block>
                    </block>
                </scroll-view>
                <v class="jr awb">
                    <v @tap.native="handleSubmit" class="btn">提交</v>
                    <t></t>
                </v>
            </v>
            <d2
                show
                showGrayBottomLine
                showSelectIcon
                @cancel="setDataBooleanChange($event, { path: 'showOperatePanel' })"
                @onValueChange="onChooseChange($event, { path: 'showOperatePanel' })"
                data-path="showOperatePanel"
                :disabledMap="disabledMap"
                :options="tabType === TAB_TYPE.virtual ? virtual : operateList"
                :showCancel="false"
                :title="tabType === TAB_TYPE.virtual ? '选择虚拟商品经营许可类型' : '选择食品经营许可类型'"
                :value="brandType"
                v-if="showOperatePanel"
            ></d2>
            <d2
                show
                showGrayBottomLine
                showSelectIcon
                @cancel="setDataBooleanChange($event, { path: 'showSelectProvincePanel' })"
                @onValueChange="A_($event, { path: 'showSelectProvincePanel' })"
                data-path="showSelectProvincePanel"
                :options="provinceOperateList"
                :showCancel="false"
                title="选择注册省份"
                :value="registerProvinceId"
                v-if="showSelectProvincePanel"
            ></d2>
            <p
                overHeader
                show
                slow
                @close="setDataBooleanChange($event, { path: 'showCategoryPanel' })"
                data-path="showCategoryPanel"
                title="选择食品类别"
                v-if="showCategoryPanel"
            >
                <v class="cu9" slot="body">
                    <v class="b0m">食品类别请按照您上传的食品证照如实勾选</v>
                    <scroll-view scrollY class="cu_">
                        <v
                            @tap.native="handleChangeCategory($event, { type: item.type })"
                            class="cu-"
                            :data-type="item.type"
                            v-for="(item, index) in selectFoodCategoryList"
                            :key="index"
                        >
                            <v class="select-type-left">
                                <v class="cvb">{{ item.name }}</v>
                                <v class="cvc" v-if="item.desc">{{ item.desc }}</v>
                            </v>

                            <m :select="foodCategoryMp[item.type]"></m>
                        </v>
                    </scroll-view>
                    <v class="jr">
                        <v @tap.native="yY" class="btn">确认</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <p
                overHeader
                show
                slow
                @close="setDataBooleanChange($event, { path: 'showBusinessPanel' })"
                data-path="showBusinessPanel"
                title="选择经营范围"
                v-if="showBusinessPanel"
            >
                <v class="cu9" slot="body">
                    <v @tap.native="parseEventDynamicCode($event, brandType === BRAND_TYPE.foodBusiness ? 'Bb' : '')" class="b0m">
                        经营范围请按照您上传的食品证照如实勾选
                        <v class="cqr" v-if="brandType === BRAND_TYPE.foodBusiness"></v>
                    </v>
                    <scroll-view scrollY class="cu_" :scrollIntoView="businessScrollIntoView">
                        <block v-if="brandType === BRAND_TYPE.foodBusiness">
                            <block v-for="(item, index) in businessGroupList" :key="index">
                                <block v-if="item.children">
                                    <v
                                        @tap.native="Bh($event, { key: item.key, tagId: 'business-group-' + item.key })"
                                        class="cu-"
                                        :data-key="item.key"
                                        :id="'business-group-' + item.key"
                                    >
                                        <v class="select-type-left">
                                            <v class="cvb">{{ item.name }}</v>
                                            <v class="cvc" v-if="item.desc">{{ item.desc }}</v>
                                        </v>
                                        <m :select="businessGroupMp[item.key]"></m>
                                    </v>
                                    <block v-if="businessGroupExpanded[item.key]">
                                        <v
                                            @tap.native="Bi($event, { extra: child.extra ? 1 : 0, key: item.key, type: child.type })"
                                            class="cu- cva"
                                            :data-extra="child.extra ? 1 : 0"
                                            :data-key="item.key"
                                            :data-type="child.type"
                                            v-for="(child, index1) in item.children"
                                            :key="index1"
                                        >
                                            <v class="select-type-left">
                                                <v class="cvb">{{ child.name }}</v>
                                                <v class="cvc" v-if="child.desc">{{ child.desc }}</v>
                                            </v>

                                            <m :select="businessScopeMp[child.type]"></m>
                                        </v>
                                    </block>
                                </block>

                                <v @tap.native="Be($event, { type: item.type })" class="cu-" :data-type="item.type" v-else>
                                    <v class="select-type-left">
                                        <v class="cvb">{{ item.name }}</v>
                                    </v>
                                    <m :select="businessScopeMp[item.type]"></m>
                                </v>
                            </block>
                        </block>
                        <block v-else>
                            <v @tap.native="Be($event, { type: item.type })" class="cu-" :data-type="item.type" v-for="(item, index) in selectBusinessList" :key="index">
                                <v class="select-type-left">
                                    <v class="cvb">{{ item.name }}</v>
                                </v>

                                <m :select="businessScopeMp[item.type]"></m>
                            </v>
                        </block>
                    </scroll-view>
                    <v class="jr">
                        <v @tap.native="Bk" class="btn">确认</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <c @close="Bc" :canBgClose="false" closeType="inner" v-if="showBusinessGuide">
                <v class="cuy">
                    <v class="cuz">经营范围选择说明</v>
                    <scroll-view scrollY class="cu0">
                        <v class="cu1">
                            <v class="cu2 cu3">
                                <v class="cu4">证照上的范围</v>
                                <v class="cu4">快团团上可勾选范围</v>
                            </v>
                            <v class="cu2">
                                <v class="cu4">
                                    仅有
                                    <text class="cu5">【预包装食品】</text>
                                </v>
                                <v class="cu4">2选1 < v class="cu6">*预包装食品(含冷藏冷冻食品)</v>
                                <v class="cu6">*预包装食品(不含冷藏冷冻食品)</v>
                            </v>
                        </v>
                        <v class="cu2">
                            <v class="cu4">
                                仅有
                                <text class="cu5">【散装食品】</text>
                            </v>
                            <v class="cu4">3选1 < v class="cu6">*散装食品(含冷藏冷冻食品)</v>
                            <v class="cu6">*散装食品(不含冷藏冷冻食品)</v>
                            <v class="cu6">*散装食品(不含散装熟食)</v>
                        </v>

                        <v class="cu2">
                            <v class="cu4">
                                仅有
                                <text class="cu5">【预包装食品+散装食品】</text>
                            </v>
                            <v class="cu4">
                                预包装食品（2选1）：
                                <v class="cu6">· 预包装食品(含冷藏冷冻食品)</v>
                                <v class="cu6">· 预包装食品(不含冷藏冷冻食品)</v>
                                散装食品（3选1）：
                                <v class="cu6">· 散装食品(含冷藏冷冻食品)</v>
                                <v class="cu6">· 散装食品(不含冷藏冷冻食品)</v>
                                <v class="cu6">· 散装食品(不含散装熟食)</v>
                            </v>
                        </v>
                        <v class="cu2">
                            <v class="cu4">散装食品(含散装熟食)</v>
                            <v class="cu4 cu7">证照范围必须明确标注，才可勾选</v>
                        </v>
                        <v class="cu2">
                            <v class="cu4">多个范围</v>
                            <v class="cu4">证照范围有什么勾什么</v>
                        </v>

                        <v class="cu8">特殊食品（保健食品、特医食品、婴幼儿配方乳粉等）：证照含预包装食品或明确标注特殊食品，即可勾选</v>
                    </scroll-view>
                </v>
            </c>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var s = require('../../../@babel/runtime/w');
var o = require('../../../c');
var i = require('../../c');
var r = require('../../$/hs');
var t = {
    food: 1,
    publish: 2,
    agricultural: 3,
    virtual: 4
};
var a = {
    justifyContent: 'space-between',
    paddingLeft: 32
};
(0, o.f_)({
    pageProperties: i.A,
    behaviors: [o.s, o.a],
    initProperties: {
        brandEditType: ''
    },
    data: {
        brandUid: void 0,
        TAB_TYPE: t,
        BRAND_TYPE: i.B,
        BRAND_DATA_MAP: i.b,
        FOOD_BUSINESS_MAP: i.F,
        tabType: t.food,
        brandSn: '',
        brandType: null,
        brandCertificate: [],
        expireAtType: i.E.short,
        expireAt: 0,
        expireAtStr: '',
        ALCOHOL_PRODUCT_COMMITMENT_TYPE: i.c,
        alcoholProductCommitmentType: null,
        foodSafetyManagerName: '',
        foodSafetyManagerCommitment: false,
        brandSecondProof: '',
        brandSecondProofImages: [],
        brandSecondProofVideos: [],
        showOperatePanel: false,
        operateList: [s(s({}, i.b[i.B.foodBusiness]), a), s(s({}, i.b[i.B.foodProduction]), a), s(s({}, i.b[i.B.foodSales]), a), s(s({}, i.b[i.B.licenseGroupType]), a)],
        agricultural: [s(s({}, i.b[i.B.pesticideProductionLicense]), a)],
        virtual: [s(s({}, i.b[i.B.highRiskSports]), a), s(s({}, i.b[i.B.privateSchool]), a), s(s({}, i.b[i.B.entertainmentVenue]), a), s(s({}, i.b[i.B.fireSafety]), a)],
        selectFoodCategoryList: i.d,
        selectBusinessList: [],
        businessGroupList: [],
        businessGroupMp: {},
        businessGroupExpanded: {},
        businessScrollIntoView: '',
        showBusinessGuide: false,
        EXPIRE_TYPE: i.E,
        showBusinessPanel: false,
        showCategoryPanel: false,
        foodCategoryCode: [],
        businessScopeCode: [],
        foodCategoryMp: {},
        businessScopeMp: {},
        provinceOperateList: r.R.map((e) =>
            s(
                {
                    title: e.regionName,
                    key: String(e.regionId)
                },
                a
            )
        ),
        registerProvinceId: null,
        registerProvinceName: '',
        showSelectProvincePanel: false,
        disabledMap: {}
    },
    methods: {
        onSignIn() {
            var { brand_edit_type: e, brand_uid: s } = this.$query;
            if (e) {
                this.brandEditType = e;
            }
            if (s) {
                this.s({
                    brandUid: Number(s)
                });
            } else {
                this.A5();
            }
            this.A6();
        },
        A5: (0, o._)(function () {
            var e;
            var that = this;
            return (0, o.f)(
                that
                    .$baseRequest({
                        url: '/api/activity/permit_licence/uploaded_type_list',
                        $c: true,
                        data: {}
                    })
                    .catch(o.e),
                function (o) {
                    var r = null === (e = null == o ? void 0 : o.result) || void 0 === e ? void 0 : e.typeList;
                    if (null == r ? void 0 : r.length) {
                        var t = r.reduce(
                            (e, s) => (
                                (e[s] = {
                                    disable: true,
                                    disableClickMsg: '证件已添加，请在列表页中直接编辑修改'
                                }),
                                e
                            ),
                            {}
                        );
                        var a = that.operateList.map((e) => {
                            var o;
                            return s(
                                s({}, e),
                                {},
                                {
                                    disable: !!(null === (o = t[e.key]) || void 0 === o ? void 0 : o.disable)
                                }
                            );
                        });
                        var n = that.virtual.map((e) => {
                            var o;
                            return s(
                                s({}, e),
                                {},
                                {
                                    disable: !!(null === (o = t[e.key]) || void 0 === o ? void 0 : o.disable)
                                }
                            );
                        });
                        that.s({
                            operateList: a,
                            virtual: n,
                            disabledMap: t
                        });
                    }
                }
            );
        }),
        A6: (0, o._)(function () {
            var that = this;
            var s = that.brandUid;
            if (s) {
                return (0, o.f)(
                    that
                        .$baseRequest({
                            url: '/api/activity/permit_licence/detail',
                            $c: true,
                            data: {
                                brand_uid: s
                            }
                        })
                        .catch(o.e),
                    function (s) {
                        if (null == s ? void 0 : s.result) {
                            var {
                                brandType: a,
                                brandSn: n,
                                brandCertificate: d,
                                expireAt: l,
                                brandSecondProof: u,
                                expireAtType: p,
                                registerProvinceId: c,
                                alcoholProductCommitmentType: b,
                                foodSafetyManagerName: h,
                                foodSafetyManagerCommitment: f,
                                brandSecondProofImages: y = [],
                                brandSecondProofVideos: g = []
                            } = s.result;
                            var { foodCategoryCode: m = [], businessScopeCode: v = [] } = s.result;
                            m = m.filter((e) => Object.values(i.h).includes(e));
                            if (a === i.B.foodBusiness) {
                                v = v.filter((e) => Object.values(i.F).includes(e));
                            }
                            var S = m
                                .map((e) => {
                                    var s;
                                    return null === (s = i.d.find((s) => s.type === e)) || void 0 === s ? void 0 : s.name;
                                })
                                .filter(Boolean)
                                .join('，');
                            var B = (v || []).reduce((e, s) => ((e[s] = true), e), {});
                            var P = '';
                            a === i.B.foodSales
                                ? (P = i.i
                                      .filter((e) => B[e.type])
                                      .map((e) => e.name)
                                      .join('，'))
                                : a === i.B.smallWordShop
                                ? (P = i.j
                                      .filter((e) => B[e.type])
                                      .map((e) => e.name)
                                      .join('，'))
                                : a === i.B.foodBusiness &&
                                  (P = i.k
                                      .filter((e) => B[e.type])
                                      .map((e) => e.name)
                                      .join('，'));
                            var C = r.R.find((e) => e.regionId === c) || {};
                            that.s({
                                brandType: a,
                                brandSn: n,
                                brandSecondProof: u,
                                brandCertificate: (d || []).map((e) => ({
                                    url: (0, o.$)(e)
                                })),
                                brandSecondProofImages: y.map((e) => ({
                                    url: (0, o.$)(e)
                                })),
                                brandSecondProofVideos: (g || []).map((e) => ({
                                    videoUrl: e.url,
                                    cover: e.coverUrl
                                })),
                                expireAtType: p,
                                foodCategoryCode: m,
                                businessScopeCode: v,
                                expireAt: p === i.E.short ? l : null,
                                expireAtStr: p === i.E.short ? o.N.time(l / 1000, 'YYYY-MM-dd') : '',
                                tabType:
                                    a === i.B.pesticideProductionLicense
                                        ? t.agricultural
                                        : a === i.B.publish
                                        ? t.publish
                                        : [i.B.highRiskSports, i.B.privateSchool, i.B.entertainmentVenue, i.B.fireSafety].includes(a)
                                        ? t.virtual
                                        : t.food,
                                selectBusinessStr: P,
                                selectCategoryStr: S,
                                businessScopeMp: B,
                                registerProvinceId: c,
                                registerProvinceName: C.regionName || '',
                                foodSafetyManagerCommitment: f,
                                foodSafetyManagerName: h,
                                alcoholProductCommitmentType: b
                            });
                        }
                    }
                );
            }
        }),
        handleTabChange(e) {
            var { value: s, type: r } = (0, o.g)(e);
            var { disabledMap: t } = this;
            var a = s ? t[s] : {};
            var { disable: n, disableClickMsg: d } = a || {};
            n
                ? this.$showToast({
                      title: d
                  })
                : this.s({
                      brandType: s || null,
                      tabType: r,
                      expireAtType: i.E.short
                  });
        },
        changeEndDate(e) {
            var { value: s } = (0, o.g)(e);
            var i = (0, o.gD)((0, o.bW)(s));
            this.s({
                expireAt: i,
                expireAtStr: o.N.time(i / 1000, 'YYYY-MM-dd')
            });
        },
        handleChange(s) {
            var { path: i, value: r } = (0, o.g)(s);
            this.s(e({}, i, r));
        },
        AM(s) {
            var { galleryUrl: i, path: r } = (0, o.g)(s);
            this.s(e({}, r, i));
        },
        A7(e) {
            var { url: s, localCover: i, tmpFilePath: r } = (0, o.g)(e);
            this.s({
                brandSecondProofVideos: [
                    {
                        videoUrl: s,
                        cover: i,
                        tmpFilePath: r
                    }
                ]
            });
        },
        A8() {
            this.s({
                brandSecondProofVideos: []
            });
        },
        handleSubmit() {
            var e;
            var {
                brandUid: s,
                brandType: r,
                brandSn: t,
                brandSecondProof: a,
                brandCertificate: n,
                brandSecondProofImages: d,
                brandSecondProofVideos: l,
                expireAt: u,
                expireAtType: p,
                foodCategoryCode: c,
                businessScopeCode: b,
                registerProvinceId: h,
                foodSafetyManagerCommitment: f,
                foodSafetyManagerName: y,
                businessScopeMp: g,
                alcoholProductCommitmentType: m
            } = this;
            var v = new o.bN();
            v.add('required', r, '请选择许可类型');
            v.add('required', n.length, '请上传' + (null === (e = i.b[r]) || void 0 === e ? void 0 : e.title));
            [i.B.publish, i.B.foodBusiness, i.B.foodProduction].includes(r)
                ? v.add('required', t, '请输入许可证编号')
                : r === i.B.foodSales
                ? v.add('required', t, '请输入备案材料编号')
                : r === i.B.smallWordShop && v.add('required', t, '请输入证照编号');
            if (p === i.E.short) {
                v.add('required', u, '请选择有效期截止时间');
            }
            if (r === i.B.foodProduction) {
                v.add('required', null == c ? void 0 : c.length, '请选择食品类别');
            }
            if (r === i.B.smallWordShop) {
                v.add('required', h, '请选择选择注册省份');
            }
            if ([i.B.foodBusiness, i.B.foodSales, i.B.smallWordShop].includes(r)) {
                v.add('required', null == b ? void 0 : b.length, '请选择经营范围');
            }
            if (r === i.B.foodBusiness && g[i.F.liquor]) {
                v.add('strictRequired', m, '请勾选酒类制品承诺书');
            }
            if ([i.B.foodBusiness, i.B.foodSales, i.B.smallWordShop, i.B.foodProduction].includes(r)) {
                v.add('required', y, '请输入食品安全管理员姓名');
                v.add('required', f, '请勾选我方承诺');
            }
            var S = v.validate();
            if (S) {
                this.$showToast({
                    title: S
                });
            } else {
                var B = {
                    brandType: r,
                    expireAt: u,
                    expireAtType: p,
                    brandUid: s,
                    brandCertificate: n.map((e) => e.url)
                };
                var P = (l || []).map((e) => ({
                    url: e.videoUrl,
                    coverUrl: e.cover
                }));
                r === i.B.publish
                    ? Object.assign(B, {
                          brandSecondProof: a,
                          brandSn: t,
                          brandSecondProofImages: d.map((e) => e.url),
                          brandSecondProofVideos: P
                      })
                    : r === i.B.foodBusiness
                    ? (Object.assign(B, {
                          businessScopeCode: b,
                          brandSn: t
                      }),
                      g[i.F.liquor] &&
                          Object.assign(B, {
                              alcoholProductCommitmentType: m
                          }))
                    : r === i.B.foodProduction
                    ? Object.assign(B, {
                          foodCategoryCode: c,
                          brandSn: t
                      })
                    : r === i.B.foodSales
                    ? Object.assign(B, {
                          businessScopeCode: b,
                          brandSn: t
                      })
                    : r === i.B.smallWordShop
                    ? Object.assign(B, {
                          registerProvinceId: h,
                          businessScopeCode: b,
                          brandSn: t
                      })
                    : r === i.B.pesticideProductionLicense &&
                      Object.assign(B, {
                          brandSecondProof: a,
                          brandSecondProofImages: d.map((e) => e.url),
                          brandSecondProofVideos: P
                      });
                if ([i.B.foodBusiness, i.B.foodSales, i.B.smallWordShop, i.B.foodProduction].includes(r)) {
                    Object.assign(B, {
                        foodSafetyManagerCommitment: f,
                        foodSafetyManagerName: y,
                        brandSecondProof: a,
                        brandSecondProofImages: d.map((e) => e.url),
                        brandSecondProofVideos: P
                    });
                }
                var C = '/api/activity/permit_licence/upload';
                if (s) {
                    this.brandEditType === i.e.edit
                        ? (C = '/api/activity/permit_licence/edit')
                        : (this.brandEditType !== i.e.change && this.brandEditType !== i.e.update) || (C = '/api/activity/permit_licence/change');
                }
                this.$baseRequest({
                    url: C,
                    convertToCamel: true,
                    convertRequestToSnake: true,
                    noErrorToast: true,
                    data: B
                })
                    .then(
                        (0, o._)(function () {
                            return (0, o.f)(
                                (0, o.aj)({
                                    title: '提交成功'
                                }),
                                function () {
                                    (0, o.dy)();
                                }
                            );
                        })
                    )
                    .catch((e) => {
                        var { errorCode: s, errorMsg: i } = e;
                        800007 === s
                            ? this.$showModal({
                                  content: '当前为个人实名，请至钱包更换为个体户/企业再提交',
                                  cancelText: '取消',
                                  confirmText: '去变更主体'
                              }).then((e) => {
                                  if (null == e ? void 0 : e.confirm) {
                                      (0, o.O)({
                                          url: o.L.finance,
                                          params: {
                                              show_auth_modal: 1
                                          }
                                      });
                                  }
                              })
                            : this.$showToast({
                                  title: i || '请稍后重试～'
                              });
                    });
            }
        },
        AS() {
            var e;
            var { brandType: s } = this;
            var o = null === (e = i.b[s]) || void 0 === e ? void 0 : e.example;
            if (o) {
                uni.previewImage({
                    current: o,
                    urls: [o]
                });
            }
        },
        A9() {
            this.s({
                showOperatePanel: false
            });
        },
        onChooseChange(e) {
            var { value: s } = (0, o.g)(e);
            this.s({
                brandType: Number(s),
                selectBusinessStr: '',
                businessScopeCode: [],
                businessScopeMp: {},
                expireAtType: i.E.short
            });
        },
        A_(e) {
            var { option: s } = (0, o.g)(e);
            var { key: i, title: r } = s || {};
            this.s({
                registerProvinceId: Number(i),
                registerProvinceName: r
            });
        },
        Ba() {
            var { foodCategoryCode: e } = this;
            var s = (e || []).reduce((e, s) => ((e[s] = true), e), {});
            this.s({
                showCategoryPanel: true,
                foodCategoryMp: s
            });
        },
        handleChangeCategory(e) {
            var { type: s } = (0, o.g)(e);
            var { foodCategoryMp: i } = this;
            i[s] = !i[s];
            this.s({
                foodCategoryMp: i
            });
        },
        yY() {
            var { foodCategoryMp: e, selectFoodCategoryList: s } = this;
            var o = Object.keys(e)
                .filter((s) => e[s])
                .map(Number);
            if (null == o ? void 0 : o.length) {
                var i = s
                    .filter((s) => e[s.type])
                    .map((e) => e.name)
                    .join('，');
                this.s({
                    showCategoryPanel: false,
                    foodCategoryCode: o,
                    selectCategoryStr: i
                });
            } else {
                this.$showToast({
                    title: '选择食品类别'
                });
            }
        },
        Bb() {
            this.s({
                showBusinessGuide: true
            });
        },
        Bc() {
            this.s({
                showBusinessGuide: false
            });
        },
        Bd() {
            var { brandType: e, businessScopeMp: s } = this;
            if (e === i.B.foodBusiness) {
                var o = {};
                var r = {};
                i.f.forEach((e) => {
                    if (e.children) {
                        var t = e.children.some((e) => s[e.type]);
                        o[e.key] = t;
                        r[e.key] = t || e.key === i.g.specialFood;
                    }
                });
                return void this.s({
                    showBusinessPanel: true,
                    selectBusinessList: [],
                    businessGroupList: i.f,
                    businessGroupMp: o,
                    businessGroupExpanded: r,
                    businessScrollIntoView: '',
                    showBusinessGuide: true
                });
            }
            this.s({
                showBusinessPanel: true,
                selectBusinessList: e ? i.S[e] : []
            });
        },
        Be(e) {
            var { type: s } = (0, o.g)(e);
            var { businessScopeMp: i } = this;
            i[s] = !i[s];
            this.s({
                businessScopeMp: i
            });
        },
        Bf: (e, s) => ((null == e ? void 0 : e.children) || []).filter((e) => s[e.type]),
        Bg(e) {
            var s = i.f;
            var o = s.find((e) => e.key === i.g.bulkFood);
            var r = s.find((e) => e.key === i.g.packagedFood);
            var t = s.find((e) => e.key === i.g.specialFood);
            return this.Bf(o, e).length > 0 && this.Bf(t, e).length > 0 && 0 === this.Bf(r, e).length;
        },
        Bh(i) {
            var { key: r } = (0, o.g)(i);
            var { businessGroupMp: t, businessGroupExpanded: a, businessGroupList: n, businessScopeMp: d } = this;
            var l = n.find((e) => e.key === r) || {};
            var u = !t[r];
            var p = s({}, d);
            u ||
                (l.children || []).forEach((e) => {
                    delete p[e.type];
                });
            this.s({
                businessGroupMp: s(s({}, t), {}, e({}, r, u)),
                businessGroupExpanded: s(s({}, a), {}, e({}, r, u)),
                businessScopeMp: p
            });
        },
        Bi(e) {
            var { key: r, type: t, extra: a } = (0, o.g)(e);
            var { businessGroupMp: n, businessGroupExpanded: d, businessGroupList: l, businessScopeMp: u } = this;
            var p = l.find((e) => e.key === r) || {};
            var c = !u[t];
            var b = s({}, u);
            var h = s({}, n);
            var f = s({}, d);
            c
                ? (a ||
                      r === i.g.specialFood ||
                      (p.children || []).forEach((e) => {
                          e.extra || e.type === t || delete b[e.type];
                      }),
                  (b[t] = true),
                  (h[r] = true),
                  (f[r] = true))
                : (delete b[t], this.Bf(p, b).length || (h[r] = false));
            this.s({
                businessScopeMp: b,
                businessGroupMp: h,
                businessGroupExpanded: f
            });
        },
        Bj() {
            var { businessScopeMp: o, businessGroupMp: i, businessGroupExpanded: r, businessGroupList: t } = this;
            var a = t || [];
            for (var n of a) {
                if (n.children && i[n.key] && !this.Bf(n, o).length) {
                    this.s({
                        businessGroupExpanded: s(s({}, r), {}, e({}, n.key, true)),
                        businessScrollIntoView: 'business-group-' + n.key
                    });
                    return void this.$showToast({
                        title: '请勾选' + n.name + '的具体范围'
                    });
                }
            }
            if (this.Bg(o)) {
                this.$showToast({
                    title: '需先勾选预包装（若有资质），散装食品与特殊食品才可同选'
                });
            } else {
                var d = Object.keys(o)
                    .filter((e) => o[e])
                    .map(Number);
                if (null == d ? void 0 : d.length) {
                    var l = a
                        .reduce(
                            (e, s) => (
                                s.children
                                    ? s.children.forEach((s) => {
                                          if (o[s.type]) {
                                              e.push(s.name);
                                          }
                                      })
                                    : o[s.type] && e.push(s.name),
                                e
                            ),
                            []
                        )
                        .join('，');
                    this.s({
                        showBusinessPanel: false,
                        businessScopeCode: d,
                        selectBusinessStr: l
                    });
                } else {
                    this.$showToast({
                        title: '选择经营范围'
                    });
                }
            }
        },
        Bk() {
            var { brandType: e } = this;
            if (e !== i.B.foodBusiness) {
                var { businessScopeMp: s, selectBusinessList: o } = this;
                var r = Object.keys(s)
                    .filter((e) => s[e])
                    .map(Number);
                if (null == r ? void 0 : r.length) {
                    var t = o
                        .filter((e) => s[e.type])
                        .map((e) => e.name)
                        .join('，');
                    this.s({
                        showBusinessPanel: false,
                        businessScopeCode: r,
                        selectBusinessStr: t
                    });
                } else {
                    this.$showToast({
                        title: '选择经营范围'
                    });
                }
            } else {
                this.Bj();
            }
        }
    }
});
</script>
<style>
.b0m {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 16rpx 24rpx;
}
.b0m .cqr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/53837c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    margin-left: 8rpx;
    width: 38rpx;
}
.bfj {
    background: #fff;
}
.bfj .h5 {
    height: 1138rpx;
    width: 100%;
}
.bfj .aga {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.bfj .aga.cuj {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
}
.bfj .aga.cuj .t {
    width: 220rpx;
}
.bfj .aga.cuk {
    align-items: flex-start;
    display: flex;
    padding: 28rpx 32rpx;
}
.bfj .aga.cuk .t {
    white-space: pre-wrap;
    width: 220rpx;
}
.bfj .aga.cuk .cul,
.bfj .aga.cuk .cum {
    align-items: center;
    display: flex;
}
.bfj .aga.cuk .cum {
    margin-right: 40rpx;
}
.bfj .aga.cuk .cum text {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.bfj .aga.cuk .cun {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 12rpx;
}
.bfj .aga.cuk .cuo {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
    width: 468rpx;
}
.bfj .aga.cuk .cup {
    align-items: flex-start;
    display: flex;
}
.bfj .aga.cuk .cup:first-child {
    margin-bottom: 24rpx;
}
.bfj .aga.cuk .cup text {
    color: #58595b;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-left: 16rpx;
}
.bfj .aga.cuk .ckq {
    width: 466rpx;
}
.bfj .aga.cuk .ckq .a_e {
    height: 42rpx;
}
.bfj .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    line-height: 42rpx;
}
.bfj .t text {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 26rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.bfj .t .a42 {
    color: var(--theme-color-green, #07c160);
    flex-shrink: 0;
    font-size: 24rpx;
    margin-left: 16rpx;
}
.bfj .t .cuq {
    color: #ff6722;
}
.bfj .tab-wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 24rpx;
    margin-top: 24rpx;
}
.bfj .tab-wrap .a1f {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    width: calc(50% - 14rpx);
}
.bfj .tab-wrap .a1f.ab {
    background: rgba(0, 0, 0, 0.03);
    color: rgba(0, 0, 0, 0.24);
}
.bfj .tab-wrap .a1f.a0l {
    background: rgba(7, 193, 96, 0.08);
    border: 1px solid #07c160;
    color: #07c160;
    font-weight: 700;
    position: relative;
}
.bfj .tab-wrap .a1f.a0l::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/023b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 32rpx;
    position: absolute;
    right: -2rpx;
    top: -2rpx;
    width: 32rpx;
}
.bfj .e9 {
    margin-top: 24rpx;
}
.bfj .c {
    color: #9c9c9c;
    font-size: 30rpx;
}
.bfj .a_e {
    color: #58595b;
    font-size: 30rpx;
    height: 80rpx;
    line-height: 1;
    width: 400rpx;
}
.bfj .cur {
    flex-grow: 1;
}
.bfj .crj {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.bfj .crj .cus {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    width: 418rpx;
}
.bfj .crj .crk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9566.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.bfj .cut {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 24rpx;
    padding: 16rpx 24rpx;
    width: 100%;
}
.bfj .cut .cuu {
    color: #58595b;
    font-size: 30rpx;
    height: 168rpx;
    line-height: 42rpx;
    width: 100%;
}
.bfj .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 16rpx;
}
.bfj .cuv {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    box-sizing: border-box;
    color: #58595b;
    font-size: 30rpx;
    height: 66rpx;
    line-height: 1;
    padding-left: 16rpx;
    width: 100%;
}
.bfj .cuv,
.bfj .cuw {
    display: flex;
    margin-top: 24rpx;
}
.bfj .cuw {
    align-items: flex-start;
    gap: 24rpx;
}
.bfj .cuw .cux {
    height: 116rpx;
    width: 116rpx;
}
.cuy {
    background: #fff;
    border-radius: 16rpx;
    padding-top: 40rpx;
    width: 622rpx;
}
.cuy .cuz {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 44rpx;
    padding: 0 96rpx;
    text-align: center;
}
.cuy .cu0 {
    margin-top: 24rpx;
    max-height: 60vh;
}
.cuy .cu1 {
    border: 1rpx solid rgba(0, 0, 0, 0.08);
    border-radius: 8rpx;
    margin: 0 24rpx;
    overflow: hidden;
}
.cuy .cu1 .cu2 {
    display: flex;
}
.cuy .cu1 .cu2:not(:first-child) {
    border-top: 1rpx solid rgba(0, 0, 0, 0.08);
}
.cuy .cu1 .cu2.cu3 {
    background: rgba(7, 193, 96, 0.08);
}
.cuy .cu1 .cu2.cu3 .cu4 {
    font-weight: 700;
}
.cuy .cu1 .cu2 .cu4 {
    box-sizing: border-box;
    color: #151516;
    font-size: 24rpx;
    line-height: 36rpx;
    padding: 20rpx 16rpx;
}
.cuy .cu1 .cu2 .cu4:first-child {
    border-right: 1rpx solid rgba(0, 0, 0, 0.08);
    flex-shrink: 0;
    width: 38%;
}
.cuy .cu1 .cu2 .cu4:last-child {
    flex-grow: 1;
}
.cuy .cu1 .cu2 .cu5 {
    font-weight: 700;
}
.cuy .cu1 .cu2 .cu6 {
    margin-top: 2rpx;
}
.cuy .cu1 .cu2 .cu7 {
    color: #ff6722;
}
.cuy .cu8 {
    color: #9c9c9c;
    font-size: 22rpx;
    line-height: 34rpx;
    margin: 24rpx 40rpx 32rpx;
}
.jr {
    padding: 24rpx;
    width: 100%;
}
.jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 100%;
}
.cu9 {
    background: #fff;
}
.cu9 .cu_ {
    max-height: 920rpx;
    width: 100%;
}
.cu9 .cu- {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.cu9 .cu-.cva {
    background: rgba(0, 0, 0, 0.015);
    padding: 24rpx 32rpx 24rpx 56rpx;
}
.cu9 .cu-.cva .cvb,
.cu9 .cu-.cva .cvc {
    width: 560rpx;
}
.cu9 .cu-.cva .cvb {
    font-weight: 400;
}
.cu9 .cvb {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    width: 620rpx;
}
.cu9 .cvc {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 18rpx;
    width: 620rpx;
}
</style>
