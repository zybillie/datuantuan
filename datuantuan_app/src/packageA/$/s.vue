<template>
    <view>
        <d2
            @close="handleOperatePanelClose"
            @onValueChange="handleOperateChange"
            :data-type="operatePanelType"
            :disableScroll="operatePanelDisableScroll"
            :itemsClass="'__' + itemsClass"
            :operatePanelTheme="operatePanelTheme"
            :options="operatePanelOptions"
            :show="showOperatePanel"
            :showCancel="operatePanelShowCancel"
            :showGrayBottomLine="!!operatePanelTitle"
            :showSelectIcon="operatePanelSelectIcon"
            :title="operatePanelTitle"
            :value="operatePanelValue"
        ></d2>
    </view>
</template>

<style></style>
