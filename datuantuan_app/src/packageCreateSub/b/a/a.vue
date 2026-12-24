<template>
    <view>
        <c @close="setDataBooleanChange" closeType="inner" data-path="showAdminIntroPopup" v-if="showAdminIntroPopup">
            <v class="ed_">
                <e useNew log="5597219">
                    <v class="t">管理员不支持去小程序编辑</v>
                    <v class="ed-">
                        <v class="dh3">管理员如何编辑团长相册素材库?</v>
                        <v class="cr-">
                            <a src="wx/adf0" vClass="hu"></a>
                            <v>团长在【快团团App】将你设置为子账号</v>
                        </v>
                        <v class="cr-">
                            <a src="wx/5a4b" vClass="hu"></a>
                            <v>用你的账号登录【快团团App】并切换为子账号模式</v>
                        </v>
                        <v class="cr-">
                            <a src="wx/7b5a" vClass="hu"></a>
                            <v>你就可以使用【快团团App】编辑团长的相册素材了</v>
                        </v>
                    </v>
                    <v @tap.native="setDataBooleanChange" class="a37" data-log="5597219" data-path="showAdminIntroPopup">知道了</v>
                </e>
            </v>
        </c>
    </view>
</template>

<style></style>
