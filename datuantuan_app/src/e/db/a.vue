<template>
    <view>
        <c2
            @close="closeProfileDialog"
            @fail="profileFail"
            @success="profileSuccess"
            :isModal="profileDialogIsModal"
            :scene="profileScene"
            :text="profileText"
            :title="profileTitle"
            v-if="showProfilePickDlg"
        ></c2>
    </view>
</template>

<style></style>
