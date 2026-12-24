<template>
    <view>
        <u @onConfirmCommonToast="handleConfirm" @close="eM" :invitor="beAdminNoticeDialog.invitor" v-if="beAdminNoticeDialog.visible"></u>
        <aa @close="hideAuthPhoneDialog" @success="hideAuthPhoneDialog" :isHelpSell="false" :showAuthPhoneInfo="showAuthPhoneInfo" v-if="showAuthPhoneDialog"></aa>
        <w @close="eN" @onConfirmCommonToast="handleConfirm" :content="riskToastDialog.content" :title="riskToastDialog.title" v-if="riskToastDialog.visible"></w>
        <ad @onConfirmCommonToast="handleConfirm" @close="eV" :bizToastData="bizToastData" v-if="subKttServiceGuideTst"></ad>
        <x
            isCreateChain
            @close="hideSubsideyStrategyDialog"
            @create="eO"
            @onConfirmCommonToast="handleConfirm"
            :subsidyInfo="subsideyStrategyDialog.info"
            v-if="subsideyStrategyDialog.visible"
        ></x>
        <z @close="hideInviteDialog" @invite="eQ" @onConfirmCommonToast="handleConfirm" :canShare="false" v-if="inviteDialog.visible"></z>
        <y
            @close="eP($event, { dialogName: 'feeBackDialog' })"
            @onConfirmCommonToast="handleConfirm($event, { dialogName: 'feeBackDialog' })"
            data-dialog-name="feeBackDialog"
            :info="feeBackDialog.info"
            tip="可在个人中心-余额-资产明细中查看"
            title="月份手续费补贴已到账"
            v-if="feeBackDialog.visible"
        ></y>
        <y
            @close="eP($event, { dialogName: 'newFeeBackDialog' })"
            @onConfirmCommonToast="handleConfirm($event, { dialogName: 'newFeeBackDialog' })"
            data-dialog-name="newFeeBackDialog"
            :info="newFeeBackDialog.info"
            tip="可在个人中心-余额-资产明细中查看"
            :title="'月份' + (newFeeBackDialog.online ? '线上团购' : '线下收款') + '手续费补贴已到账'"
            v-if="newFeeBackDialog.visible"
        ></y>
        <am @close="eR" @onConfirmCommonToast="handleConfirm" :info="inviteAmountArriveDialog.info" v-if="inviteAmountArriveDialog.visible"></am>
        <_ @close="hideInvitePanel" @onConfirmCommonToast="handleConfirm" :pullNewDataDialog="pullNewDataDialog" v-if="pullNewDataDialog.visible"></_>
        <ae
            :activityToastId="activityToastId"
            @close="eS"
            @onConfirmCommonToast="handleConfirm"
            @onTapCommonToast="mQ"
            :bizToastName="bizToastName"
            :forwardUrl="forwardUrl"
            :imageUrl="imageUrl"
            :isPressScan="isPressScan"
            :pureImage="pureImage"
            :showClose="showClose"
            :showDownload="showDownload"
            :type="type"
            v-if="bigImgTemplateDialog.visible"
        ></ae>
        <ay
            @close="eT"
            @onConfirmCommonToast="handleConfirm"
            :isPressScan="isPressScan"
            :qrCodeContainer="qrCodeContainer"
            :qrCodeUrl="qrCodeUrl"
            :showClose="showClose"
            v-if="qrCodeConnectDialog.visible"
        ></ay>
        <af @close="eU" @onConfirmCommonToast="handleConfirm" :order="bizToastData" v-if="toPayNoticeDialog"></af>
        <ag
            @close="eU"
            @onConfirmCommonToast="handleConfirm"
            :isLocalLife="appointmentTimeOrderSurvey"
            :orderData="bizToastData"
            v-if="receiveGoodsDialog || appointmentTimeOrderSurvey"
        ></ag>
        <a6 @close="eU" @onConfirmCommonToast="handleConfirm" :orderData="bizToastData" v-if="shijuanbaoReceiveDialog"></a6>
        <ah @close="eU" @onConfirmCommonToast="handleConfirm" v-if="openHelpSellDialog"></ah>
        <ai @close="eU" @onConfirmCommonToast="handleConfirm" v-if="recoHelpSellDialog"></ai>
        <aj @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" :userNo="organizer.userNo" v-if="beHelpSellDialog"></aj>
        <ak
            @close="eU"
            @onConfirmCommonToast="handleConfirm"
            @onUseCoupon="mS"
            :bizToastData="bizToastData"
            :isExpiredCoupon="expiredCouponToast"
            :isPenaltyCoupon="penaltyCouponToast"
            v-if="groupDetailCouponToast || expiredCouponToast || penaltyCouponToast"
        ></ak>
        <al @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="latestBindUserToast"></al>
        <ac @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="lhbSimulateToast"></ac>
        <ab @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="lhbAwardToast"></ab>
        <ao @close="eU" @receiveSuccess="mR" @success="handleConfirm" :bizToastData="bizToastData" :organizer="organizer" v-if="globalFirstDiscountToast"></ao>
        <ap @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="newResourceBrandToast"></ap>
        <ar @close="eU" @onConfirmCommonToast="handleConfirm" v-if="multiAuthorizedErp"></ar>
        <aq @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="official_goods_new_user_tst"></aq>
        <av @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="unshippedStarOrderToast"></av>
        <aw @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="supplyTrainSubscribeClassToast"></aw>
        <au @close="eU" @onConfirmCommonToast="handleConfirm" :extendNum="bizToastData" v-if="delayOfflineStarActTst"></au>
        <as @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="applyToStarActGenericTstWkd"></as>
        <at @close="eU" @onConfirmCommonToast="handleConfirm" v-if="kttStarCaptSignProtocolTst"></at>
        <ax @close="eY" @onConfirmCommonToast="handleConfirm" :type="riskCaptainDialog.riskTextType" v-if="riskCaptainDialog.visible"></ax>
        <az @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" :pageSn="pageSn" v-if="invalidCaptVisitToast"></az>
        <a0 @close="eU" @go2Edit="go2EditActivity" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="rescGoodsChangeTst"></a0>
        <a1 @close="Z" @success="_" :checkItems="needCheckItems" scene="forceWarning" :showClose="false" v-if="showAuthSignProtocol"></a1>
        <a4 @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="supplyRepuRiskAlarmTst"></a4>
        <a2 @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="liveShowStartRemindToast"></a2>
        <a3 @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="subscribeLiveShowToast"></a3>
        <a5 @close="eU" @onConfirmCommonToast="handleConfirm" v-if="paidHasRewardToast"></a5>
        <a7 @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="queryGuideSubscribeToast"></a7>
        <a8 @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="annualRewardBonus"></a8>
        <a9 @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="annualStageRewardNotice"></a9>
        <a_ @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="annualStageRewardTip"></a_>
        <ba @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="annualFinalBonus"></ba>
        <bb @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="annualFinalReward"></bb>
        <bc @close="eU" @onConfirmCommonToast="handleConfirm" v-if="shippingTutorialTipTst"></bc>
        <bd @close="eZ" @onConfirmCommonToast="handleConfirm" :contentUrl="qrCodeUrl" :frontFixedParam="frontFixedParam" v-if="staticDynamicModalData.visible"></bd>
        <be @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="supplySubsidyWaitReceiveToast"></be>
        <bf @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="queryUserPrizeToast"></bf>
        <bg @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="queryCredibleAuthToast"></bg>
        <bh @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="newUserGuide4TaskProgressToast"></bh>
        <bi @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="unpaidOrderToast"></bi>
        <bj @onConfirmCommonToast="mO" :mustDisplayToastList="multiAggregatorData.mustDisplayToastList" v-if="multiAggregatorData.visible"></bj>
        <bk @close="e0" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" :bizToastName="bizToastName" v-if="captainEntityChange.visible"></bk>
        <bl @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="helpSellMigrationCaptainToast"></bl>
        <bm @close="eU" @onConfirmCommonToast="handleConfirm" :bizToastData="bizToastData" v-if="supplyReopenResourceToast"></bm>
        <an id="_wxModal"></an>
    </view>
</template>

<script>
import __wtu_imp_u from '../../mainAsy/a/m';
import __wtu_imp_w from '../../mainAsy/a/bc';
import x from '../../mainAsy/a/bi';
import __wtu_imp_y from '../../mainAsy/a/q';
import z from '../../mainAsy/a/s';
import __wtu_imp__ from '../../mainAsy/a/cq/a';
import aa from '../f/a';
import ab from '../../mainAsy/a/x';
import ac from '../../mainAsy/a/y';
import ad from '../../mainAsy/a/ch';
import ae from '../../mainAsy/a/c/a';
import af from '../../mainAsy/a/bl';
import ag from '../../mainAsy/a/9';
import ah from '../../mainAsy/a/5';
import ai from '../../mainAsy/a/ba';
import aj from '../../mainAsy/a/n';
import ak from '../../mainAsy/a/bo';
import al from '../../mainAsy/a/u';
import am from '../../mainAsy/a/r';
import an from '../../e/ep/b';
import ao from '../../mainAsy/a/bv';
import ap from '../../mainAsy/a/3';
import aq from '../../mainAsy/a/bp';
import ar from '../../mainAsy/a/o';
import as from '../../mainAsy/a/bg';
// import at from "../../mainAsy/a/bf"; // PS: 此组件与全局组件重名，已注释（可能误判，请开发者根据实际情况处理）。
import au from '../../mainAsy/a/p';
import av from '../../mainAsy/a/bq';
import aw from '../../mainAsy/a/bk';
import ax from '../../mainAsy/a/bb';
import ay from '../../mainAsy/a/7';
import az from '../../mainAsy/a/2';
import a0 from '../../mainAsy/a/bj';
import a1 from '../../mainAsy/a/d';
import a2 from '../../mainAsy/a/1';
import a3 from '../../mainAsy/a/z';
import a4 from '../../mainAsy/a/w';
import a5 from '../../mainAsy/a/4';
import a6 from '../../mainAsy/a/bd';
import a7 from '../../mainAsy/a/8';
import a8 from '../../mainAsy/a/h';
import a9 from '../../mainAsy/a/l';
import a_ from '../../mainAsy/a/k';
import ba from '../../mainAsy/a/i';
import bb from '../../mainAsy/a/j';
import bc from '../../mainAsy/a/6';
import bd from '../../mainAsy/a/bh';
import be from '../../mainAsy/a/c2/a';
import bf from '../../mainAsy/a/br';
import bg from '../../mainAsy/a/c3/a';
import bh from '../../mainAsy/a/ct/a';
import bi from '../../mainAsy/a/bm';
import bj from '../../mainAsy/a/cr/a';
import bk from '../../mainAsy/a/cz/a';
import bl from '../../mainAsy/a/co/a';
import bm from '../../mainAsy/a/c1/a';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var e = require('../../@babel/runtime/a');
var a = require('../../c');
require('../../n/bh/a');
var o = {
    url: '/api/ktt_gateway/user/query_common_toast',
    $c: true,
    $s: true,
    $e: true,
    noDataLog: true,
    logFilter: a.bZ
};
var i = {
    url: '/api/ktt_gateway/user/confirm_common_toast',
    $s: true,
    $e: true
};
var s = 'ABANDONED';
var n = {
    wait_pay_order_toast: 'toPayNoticeDialog',
    guide_open_help_sell_toast: 'openHelpSellDialog',
    guide_set_rec_comm_rate_toast: 'recoHelpSellDialog',
    usr_auth_wx_mobile_proxy_tst: '',
    be_help_sell_toast: 'beHelpSellDialog',
    group_detail_coupon_toast: '',
    expired_coupon_toast: '',
    penalty_coupon_toast: '',
    latest_bind_user_toast: '',
    new_owner_online_toast: s,
    rec_star_toast: s,
    assisted_success_toast: s,
    owner_fission_budget_toast: s,
    remind_bind_pop: s,
    bind_suc_pop: s,
    remind_redeem_pop: s,
    lhb_simulate_toast: '',
    lhb_award_toast: '',
    train_progress_toast: s,
    train_task_complete_toast: s,
    invite_score_toast: s,
    draw_assist_pop_up_toast: s,
    p_m_zero_stock_toast: s,
    share_marketing_coupon_toast: s,
    campaign_four_toast: s,
    final_rank_pop: s,
    oct_supply_chain_group_toast: s,
    province_qr_code_toast: s,
    province_20w_qr_code_toast: 'KTT_QR_MODAL',
    promotion_level_update_toast: s,
    promotion_first_order_toast: s,
    promotion_first_withdraw_toast: s,
    sub_ktt_service_guide_tst: '',
    promotion_owner_toast: s,
    trial_mission_toast: s,
    free_train_time_toast: s,
    free_train_advance_toast: s,
    global_first_discount_toast: '',
    receive_goods_toast: 'receiveGoodsDialog',
    virtual_goods_survey_toast: 'shijuanbaoReceiveDialog',
    query_campaign_five_toast: s,
    year_goods_lottery_toast: s,
    year_goods_no_order_toast: s,
    year_goods_order_again_toast: s,
    year_goods_red_envelope_toast: s,
    new_year_happy_pop_toast: s,
    junior_captain_push_actToast: '',
    supply_activity_change_toast: '',
    purchase_activity_change_toast: '',
    new_resource_brand_toast: '',
    query_leader_vip_toast: s,
    query_leader_thank_toast: s,
    ktt_supply_repu_lvl_change_tst: 'KTT_IMG_MODAL',
    ktt_star_capt_sign_protocol_tst: '',
    apply_to_star_act_generic_tst_wkd: '',
    delay_offline_star_act_tst: '',
    multi_authorized_erp: '',
    official_goods_new_user_tst: 'official_goods_new_user_tst',
    unshipped_star_order_toast: '',
    supply_train_subscribe_class_toast: '',
    invalid_capt_visit_toast: '',
    resc_goods_change_tst: '',
    season_gameplay_bonus_23_05: '',
    season_has_bonus_entrace_tst_2309: s,
    season_stage_unlock_reward_tst_2309: s,
    season_stage_reward_tst_2309: s,
    season_gameplay_remain_day_23_05: s,
    usr_sign_hsell_remind_tst: 'helpSellProtocol',
    usr_sign_hsell_remind_tst_hp: 'helpSellProtocol',
    season_game_final_bonus_entrace_23_08: s,
    season_game_final_reward_entrace_23_08: s,
    live_show_start_remind_toast: '',
    season_game_final_redpack_tst_zq_2310: s,
    season_game_final_bonus_tst_zq_2310: s,
    season_game_final_reward_tst_zq_2310: s,
    supply_repu_risk_alarm_tst: '',
    subscribe_live_show_toast: '',
    paid_has_reward_toast: '',
    query_guide_subscribe_toast: '',
    shipping_tutorial_tip_tst: '',
    season_stage_reward_tst_2507: 'annualStageRewardTip',
    season_game_has_unlock_stage_tst_2507: 'annualStageRewardNotice',
    season_game_has_bonus_entrace_tst_2507: 'annualRewardBonus',
    season_game_final_bonus_tst_2507: 'annualFinalBonus',
    season_game_final_reward_tst_2507: 'annualFinalReward',
    personal_advisor_qr_code_tst: 'KTT_IMG_MODAL',
    supplier_free_edit_toast: 'KTT_IMG_MODAL',
    query_points_permission_toast: 'KTT_IMG_MODAL',
    supplier_goods_modify_toast: 'KTT_IMG_MODAL',
    new_user_train_qr_code_tst: 'STATIC_DYNAMIC_MODAL',
    supply_subsidy_toast: 'KTT_IMG_MODAL',
    supply_subsidy_wait_un_lock_toast: 'KTT_IMG_MODAL',
    supply_subsidy_wait_receive_toast: '',
    has_mini_program_create_marketing_entrance: 'KTT_IMG_MODAL',
    ktt_new_user_guide_pkg: 'KTT_IMG_MODAL',
    has_assist_order_free_toast: 'KTT_IMG_MODAL',
    query_comments_no_use_owner_alarm_toast: 'KTT_IMG_MODAL',
    query_comments_owner_recall_toast: 'KTT_IMG_MODAL',
    query_user_prize_toast: '',
    query_new_user_guide_toast: 'KTT_IMG_MODAL',
    query_credible_auth_toast: '',
    has_acg_entrance: 'KTT_IMG_MODAL',
    new_user_guide_4_b_mission_accomplished_toast: 'KTT_IMG_MODAL',
    unpaid_order_toast: 'unpaidOrderToast',
    appointment_time_order_survey: '',
    new_user_guide_4_task_progress_toast: '',
    query_captain_qualification_toast: 'KTT_IMG_MODAL',
    query_jewelry_category_protocol_toast: 'KTT_IMG_MODAL',
    captain_certification_change_toast: '',
    multi_mall_upgrade_toast: '',
    captain_qualification_reject_toast: 'KTT_SHOW_MODAL',
    first_main_entity_change_audit_fail_toast: 'KTT_SHOW_MODAL',
    first_main_entity_change_audit_success_toast: 'KTT_SHOW_MODAL',
    complaint_increase_toast: '',
    ban_activity_captain_level2_toast: 'KTT_IMG_MODAL',
    ban_activity_captain_level3_toast: 'KTT_IMG_MODAL',
    help_sell_migration_captain_toast: '',
    supply_reopen_resource_toast: ''
};
var _ = {};
Object.keys(n).forEach((t) => {
    _[t] = n[t] ? n[t] : (0, a.b_)(t);
});
var r = (0, a.b$)({
    d: {
        beAdminNoticeDialog: {
            visible: false,
            invitor: ''
        }
    },
    m: {
        eM() {
            this.s({
                beAdminNoticeDialog: {
                    visible: false,
                    invitor: ''
                }
            });
        }
    }
});
var l = (0, a.b$)({
    d: {
        riskToastDialog: {
            visible: false,
            content: ''
        }
    },
    m: {
        eN() {
            this.s({
                riskToastDialog: {
                    visible: false,
                    content: ''
                }
            });
        }
    }
});
var c = (0, a.b$)({
    d: {
        subsideyStrategyDialog: {
            visible: false,
            info: {}
        }
    },
    m: {
        hideSubsideyStrategyDialog() {
            this.s({
                'subsideyStrategyDialog.visible': false
            });
        },
        eO(t) {
            var { redpacket: e } = (0, a.g)(t);
            if (e) {
                var { subsideyStrategyDialog: o } = this;
                a.J.cancel(191);
                a.J.trigger(191, {
                    totalBudgetAmountDesc: o.info.spendAmountDesc,
                    totalNum: o.info.packetNum,
                    eventNo: o.info.eventNo
                });
            }
            (0, a.O)({
                url: a.L.createChain
            });
            this.hideSubsideyStrategyDialog();
        }
    }
});
var u = (0, a.b$)({
    d: {
        feeBackDialog: {
            visible: false,
            info: {}
        },
        newFeeBackDialog: {
            visible: false,
            info: {}
        }
    },
    m: {
        eP(t) {
            var { dialogName: o } = (0, a.g)(t);
            this.s(
                e({}, o, {
                    visible: false,
                    info: {}
                })
            );
        }
    }
});
var m = (0, a.b$)({
    d: {
        inviteDialog: {
            visible: false
        }
    },
    m: {
        hideInviteDialog() {
            this.s({
                inviteDialog: {
                    visible: false
                }
            });
        },
        eQ() {
            (0, a.O)({
                url: a.L.inviteToMakeMoneyV3
            });
            this.hideInviteDialog();
        }
    }
});
var p = (0, a.b$)({
    d: {
        inviteAmountArriveDialog: {
            visible: false,
            info: {}
        }
    },
    m: {
        eR() {
            this.s({
                inviteAmountArriveDialog: {
                    visible: false,
                    info: {}
                }
            });
        }
    }
});
var d = (0, a.b$)({
    d: {
        pullNewDataDialog: {
            visible: false
        }
    },
    m: {
        hideInvitePanel() {
            this.s({
                pullNewDataDialog: {
                    visible: false
                }
            });
        }
    }
});
var f = (0, a.b$)({
    d: {
        bigImgTemplateDialog: {
            visible: false
        }
    },
    m: {
        eS() {
            this.s({
                bigImgTemplateDialog: {
                    visible: false
                }
            });
        }
    }
});
var g = (0, a.b$)({
    d: {
        qrCodeConnectDialog: {
            visible: false
        }
    },
    m: {
        eT() {
            this.s({
                qrCodeConnectDialog: {
                    visible: false
                }
            });
        }
    }
});
var b = (0, a.b$)({
    m: {
        eU() {
            var { bizToastName: t } = this;
            if (t in _) {
                this.s(e({}, _[t], false));
            }
        }
    }
});
var v = (0, a.b$)({
    m: {
        eV() {
            this.s({
                subKttServiceGuideTst: false
            });
        }
    }
});
var h = (0, a.b$)({
    m: {
        eW: (0, a._)(function () {
            return (0, a.f)(
                this.$showModal({
                    content: '实名变更已完成，请尽快提交下一步申请哦，过期需要重新申请',
                    confirmText: '立即申请',
                    showCancel: false
                }),
                function (t) {
                    if (t.confirm) {
                        (0, a.c0)({
                            scope: 2001
                        });
                    }
                }
            );
        }),
        eX: (0, a._)(function (t) {
            var { extMap: e } = t || {};
            var { changeType: o, tips: i } = e || {};
            var s = [2, 3, 4, 5, 6, 7, 8].includes(o);
            var n = [9, 10].includes(o);
            return (0, a.f)(
                this.$showModal({
                    content: (n ? '主体信息编辑' : '实名变更') + '失败，原因: ' + i.join('；'),
                    confirmText: '重新申请',
                    showCancel: false
                }),
                function (t) {
                    if (t.confirm) {
                        (0, a.O)(
                            s
                                ? {
                                      url: a.L.modifyRealName,
                                      params: {
                                          modify_type: o,
                                          is_from_forward: 1
                                      }
                                  }
                                : n
                                ? {
                                      url: a.L.editRealName
                                  }
                                : {
                                      url: a.L.finance
                                  }
                        );
                    }
                }
            );
        })
    }
});
var y = (0, a.b$)({
    d: {
        riskCaptainDialog: {
            visible: false,
            type: 0
        }
    },
    m: {
        eY() {
            this.s({
                riskCaptainDialog: {
                    visible: false
                }
            });
        }
    }
});
var T = (0, a.b$)({
    d: {
        staticDynamicModalData: {
            visible: false
        }
    },
    m: {
        eZ() {
            this.s({
                staticDynamicModalData: {
                    visible: false
                }
            });
        }
    }
});
var D = (0, a.b$)({
    d: {
        captainEntityChange: {
            visible: false
        }
    },
    m: {
        e0() {
            this.s({
                captainEntityChange: {
                    visible: false
                }
            });
        }
    }
});
var w = -1;
(0, a.p)({
    b: [r, a.c1, l, c, u, m, p, d, v, g, f, b, h, y, a.c2, T, D],
    p: {
        pageSn: [1, 0],
        organizer: [3, {}],
        activityNo: [0, ''],
        serverTime: [0, ''],
        kaInviteCode: [0, ''],
        checkCaptainSubscribe: [2, false]
    },
    commonToastResult: null,
    d: {
        showHelpSellModal: false,
        type: void 0,
        title: '',
        forwardUrl: '',
        activityToastId: '',
        bizToastName: '',
        bizExtraKey: '',
        mustDisplayType: void 0
    },
    cancelSignInListener: () => {},
    lifetimes: {
        attached() {
            this.mM = this.mM.bind(this);
            if (-1 !== w) {
                var t = Date.now() - w;
                if (t > 0 && t < 60000) {
                    return;
                }
            }
            w = Date.now();
            this.cancelSignInListener = a.J.listenOnce('signIn', this.mM.bind(this));
        },
        detached() {
            if (this.cancelSignInListener) {
                this.cancelSignInListener();
            }
        }
    },
    m: {
        mK() {
            w = -1;
        },
        _mL(t, e, a) {
            this.addTask(t, e, a, () => {
                if (-1 !== w) {
                    this.mK();
                }
            });
        },
        mM: (0, a._)(function () {
            var that = this;
            that.commonToastResult = null;
            var { pageSn: i, organizer: s, activityNo: n, kaInviteCode: _, checkCaptainSubscribe: r } = that;
            if (i) {
                var l = {
                    pageSn: i,
                    businessContext: {}
                };
                if (s && s.userNo) {
                    l.browsedUserNo = s.userNo;
                    l.businessContext.userNo = s.userNo;
                }
                if (n) {
                    l.businessContext.activityNo = n;
                }
                if (_) {
                    l.businessContext.inviteCode = _;
                }
                return (0, a.d)(
                    function () {
                        if (r) {
                            return (0, a.A)(a.F, function (t) {
                                var { startActivityAllAccept: e } = t;
                                l.businessContext.noSubscribeStartActivity = !e;
                            });
                        }
                    },
                    function () {
                        that.addTaskDependency(() =>
                            that
                                .$baseRequest(
                                    t(
                                        t({}, o),
                                        {},
                                        {
                                            data: l
                                        }
                                    )
                                )
                                .then(
                                    (0, a._)(function (t) {
                                        var o = (t && t.result) || {};
                                        that.commonToastResult = o;
                                        return (0, a.a8)(that.initStatus(o));
                                    })
                                )
                                .catch(() => {
                                    that.commonToastResult = null;
                                    that.mK();
                                })
                        );
                    }
                );
            }
        }),
        initStatus: (0, a._)(function (t) {
            var that = this;
            var { type: i, mustDisplayType: s, activityToastInfo: n = {}, commonToastInfo: r = {}, genericToastResult: l = {}, mustDisplayToastList: c } = t;
            var u = {};
            if (i) {
                u.type = i;
            }
            if (s) {
                u.mustDisplayType = s;
            }
            that.s(u);
            if (!(c && c.length > 0)) {
                return (0, a.G)(
                    (0, a.c3)(i, [
                        [
                            function () {
                                return 1;
                            },
                            function () {
                                var { commonToastBody: t } = r;
                                if (t && t.operatorName) {
                                    that._mL('facePopup', 10, () => {
                                        that.s({
                                            beAdminNoticeDialog: {
                                                visible: true,
                                                invitor: t.operatorName || ''
                                            }
                                        });
                                    });
                                }
                            }
                        ],
                        [
                            function () {
                                return 2;
                            },
                            function () {
                                var { content: t, title: e } = r;
                                if (t) {
                                    that._mL('facePopup', 10, () => {
                                        that.s({
                                            riskToastDialog: {
                                                visible: true,
                                                title: e,
                                                content: t
                                            }
                                        });
                                    });
                                }
                            }
                        ],
                        [
                            function () {
                                return 3;
                            },
                            function () {
                                var { commonToastBody: t } = r;
                                return (0, a.D)(function () {
                                    if (t && t.totalBudgetAmount) {
                                        return (0, a.a8)(that.mN());
                                    }
                                });
                            }
                        ],
                        [
                            function () {
                                return 5;
                            },
                            function () {
                                that._mL('facePopup', 10, () => {
                                    that.s({
                                        inviteDialog: {
                                            visible: true
                                        }
                                    });
                                });
                            }
                        ],
                        [
                            function () {
                                return 7;
                            },
                            function () {
                                var { commonToastBody: t } = r;
                                if (t && t.feeAmount && t.month) {
                                    that._mL('facePopup', 10, () => {
                                        that.s({
                                            feeBackDialog: {
                                                visible: true,
                                                info: t
                                            }
                                        });
                                    });
                                }
                            }
                        ],
                        [
                            function () {
                                return 8;
                            },
                            function () {
                                var { commonToastBody: t } = r;
                                if (t && t.feeAmount && t.month) {
                                    that._mL('facePopup', 10, () => {
                                        that.s({
                                            inviteAmountArriveDialog: {
                                                visible: true,
                                                info: t
                                            }
                                        });
                                    });
                                }
                            }
                        ],
                        [
                            function () {
                                return 6;
                            },
                            function () {
                                var { commonToastBody: t = {} } = r;
                                var e = (t.pullNewPopUpsInfo ? JSON.parse(t.pullNewPopUpsInfo) : {}) || {};
                                var { pullNewNum: a, totalSubsidyAmountDesc: i, detailList: s } = e;
                                if (a) {
                                    that._mL('facePopup', 10, () => {
                                        that.s({
                                            pullNewDataDialog: {
                                                visible: true,
                                                pullNewNum: a,
                                                totalSubsidyAmountDesc: i,
                                                detailList: s
                                            }
                                        });
                                    });
                                }
                            }
                        ],
                        [
                            function () {
                                return 11;
                            },
                            function () {
                                that._mL('facePopup', 10, () => {
                                    that.s({
                                        bigImgTemplateDialog: {
                                            visible: true
                                        },
                                        imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/ef2a.png.slim.png',
                                        forwardUrl: (0, a.c6)() + '/promotion_op.html?type=49&id=163316'
                                    });
                                });
                            }
                        ],
                        [
                            function () {
                                return 1000001;
                            },
                            function () {
                                that._mL('facePopup', 10, () => {
                                    var { imageUrl: t, jumpUrl: e, activityToastId: a, showDownload: i = false, showClose: s = true, isPressScan: _ = false } = n;
                                    that.s({
                                        bigImgTemplateDialog: {
                                            visible: true
                                        },
                                        imageUrl: t,
                                        forwardUrl: e,
                                        activityToastId: a,
                                        showDownload: i,
                                        showClose: s,
                                        isPressScan: _
                                    });
                                });
                            }
                        ],
                        [
                            function () {
                                return 2000001;
                            },
                            function () {
                                var { toastName: t, data: i = {}, extraKey: s, frontFixedParam: n } = l;
                                if (t in _) {
                                    var r = _[t];
                                    switch (r) {
                                        case 'ABANDONED':
                                            that.s({
                                                bizToastName: t,
                                                bizExtraKey: s
                                            });
                                            that.handleConfirm();
                                            that.$error({
                                                name: 'abandoned toast',
                                                msg: 'bizToastName: ' + t + '; bizExtraKey: ' + s
                                            });
                                            break;
                                        case 'KTT_SHOW_MODAL':
                                            var { btnText: c, jumpUrl: u = '', content: m, title: p } = i;
                                            that._mL('facePopup', 10, () => {
                                                that.s({
                                                    bizToastName: t,
                                                    bizExtraKey: s
                                                });
                                                that.$showModal({
                                                    title: p,
                                                    content: m,
                                                    showCancel: false,
                                                    confirmText: c
                                                }).then((t) => {
                                                    if ((null == t ? void 0 : t.confirm) && u) {
                                                        (0, a.O)({
                                                            url: u
                                                        });
                                                    }
                                                });
                                                that.handleConfirm();
                                            });
                                            break;
                                        case 'KTT_IMG_MODAL':
                                            var { toastImg: d, jumpUrl: f } = i;
                                            that._mL('facePopup', 10, () => {
                                                that.s({
                                                    bigImgTemplateDialog: {
                                                        visible: true
                                                    },
                                                    imageUrl: d,
                                                    forwardUrl: f,
                                                    showClose: true,
                                                    bizToastName: t,
                                                    bizExtraKey: s,
                                                    isPressScan: !f,
                                                    pureImage: true
                                                });
                                            });
                                            break;
                                        case 'KTT_QR_MODAL':
                                            var g = i.qrCodeUrl || '';
                                            that._mL('facePopup', 10, () => {
                                                that.s({
                                                    qrCodeConnectDialog: {
                                                        visible: true
                                                    },
                                                    qrCodeUrl: g,
                                                    showClose: true,
                                                    bizToastName: t,
                                                    bizExtraKey: s,
                                                    isPressScan: !!g,
                                                    qrCodeContainer: !!g
                                                });
                                            });
                                            break;
                                        case 'helpSellProtocol':
                                            that._mL('facePopup', 10, () => {
                                                that.s({
                                                    bizToastName: t,
                                                    bizExtraKey: s
                                                });
                                                that.signHelpSellProtocol();
                                                that.handleConfirm();
                                            });
                                            break;
                                        case 'usrAuthWxMobileProxyTst':
                                            that._mL('facePopup', 10, () => {
                                                that.s({
                                                    bizToastName: t,
                                                    bizExtraKey: s
                                                });
                                                1 === i.opType
                                                    ? (that.showAuthPhoneDialog(), that.handleConfirm())
                                                    : 2 === i.opType && (that.showAuthPhoneWarning(that.$getCurrentUserNo()), that.handleConfirm());
                                            });
                                            break;
                                        case 'STATIC_DYNAMIC_MODAL':
                                            var { qrCodeUrl: b } = i;
                                            that._mL('facePopup', 10, () => {
                                                that.s({
                                                    staticDynamicModalData: {
                                                        visible: true
                                                    },
                                                    frontFixedParam: n,
                                                    qrCodeUrl: b,
                                                    showClose: true,
                                                    bizToastName: t,
                                                    bizExtraKey: s
                                                });
                                            });
                                            break;
                                        case 'multiMallUpgradeToast':
                                        case 'captainCertificationChangeToast':
                                        case 'complaintIncreaseToast':
                                            that._mL('facePopup', 10, () => {
                                                that.s({
                                                    captainEntityChange: {
                                                        visible: true
                                                    },
                                                    bizToastData: i,
                                                    bizToastName: r,
                                                    bizExtraKey: s
                                                });
                                            });
                                            break;
                                        default:
                                            that._mL('facePopup', 10, () => {
                                                that.s(e(e(e(e({}, r, true), 'bizToastData', i), 'bizToastName', t), 'bizExtraKey', s));
                                            });
                                    }
                                }
                            }
                        ],
                        [
                            function () {
                                return 12;
                            }
                        ],
                        [
                            function () {
                                return 13;
                            }
                        ],
                        [
                            function () {
                                return 16;
                            },
                            function () {
                                var { commonToastBody: t } = r;
                                if (t && t.feeAmount && t.month) {
                                    that._mL('facePopup', 10, () => {
                                        that.s({
                                            newFeeBackDialog: {
                                                visible: true,
                                                online: 12 === i,
                                                info: t
                                            }
                                        });
                                    });
                                }
                            }
                        ],
                        [
                            function () {
                                return 14;
                            },
                            function () {
                                that._mL('facePopup', 10, () => {
                                    that.eW();
                                    that.handleConfirm();
                                });
                            }
                        ],
                        [
                            function () {
                                return 20;
                            },
                            function () {
                                var { commonToastBody: t } = r;
                                that._mL('facePopup', 10, () => {
                                    that.eX(t);
                                    that.handleConfirm();
                                });
                            }
                        ],
                        [
                            function () {
                                return 17;
                            },
                            function () {
                                var { riskTextType: t } = r.commonToastBody || {};
                                if (t) {
                                    that._mL('facePopup', 1, () => {
                                        that.s({
                                            riskCaptainDialog: {
                                                visible: true,
                                                riskTextType: t
                                            }
                                        });
                                    });
                                }
                            }
                        ],
                        [
                            function () {
                                return 19;
                            }
                        ],
                        [
                            function () {
                                return 21;
                            },
                            function () {
                                that._mL('facePopup', 10, () => {
                                    var { nickName: t = '' } = (0, a.c7)() || {};
                                    that.$showModal({
                                        title: '手续费调整通知',
                                        content:
                                            '尊敬的“' +
                                            t +
                                            '”团长：为竭力保证工具运行的稳定性，快团团技术成本日益高企，基于顺应社群团购环境变化等因素，综合考虑技术、人力等运营成本和同业资费水平，快团团将对部分维护成本较高的团长调整技术服务费，在0.6%的支付手续费的基础上，额外收取0.4%的技术服务费，即每笔订单共收取1%，最终以执行费率为准。调整时间将于收到该通知的' +
                                            (19 === i ? '次日' : '次月1日') +
                                            '开始，您可在账单查看原有及附加服务费两笔费用明细。快团团持续进行社群团购工具功能的升级迭代，为您提供更优质的私域运营服务品质。感谢您一直以来对快团团的支持、陪伴与信任！',
                                        confirmText: '知道了',
                                        showCancel: false
                                    });
                                    that.handleConfirm();
                                });
                            }
                        ],
                        [
                            void 0,
                            function () {
                                that.mK();
                            }
                        ]
                    ])
                );
            }
            that._mL('facePopup', 1, () => {
                that.s({
                    multiAggregatorData: {
                        visible: true,
                        mustDisplayToastList: c
                    }
                });
            });
        }),
        mN: function () {
            var that = this;
            return (0, a.A)(a.c4, function (e) {
                var { popUps: a, packetPopUpsVo: o } = e.result || {};
                if (a) {
                    that._mL('facePopup', 10, () => {
                        that.s({
                            subsideyStrategyDialog: {
                                visible: a,
                                info: o || {}
                            }
                        });
                    });
                }
            });
        },
        handleConfirm: (0, a._)(function () {
            var that = this;
            var { type: o, activityToastId: s, bizToastName: n, bizExtraKey: _ } = that;
            var r = {
                type: o
            };
            if (1000001 === o) {
                r.activityToastId = s;
            }
            if (2000001 === o) {
                r.toastName = n;
                r.extraKey = _;
            }
            return (0, a.f)(
                (0, a.b)(
                    t(
                        t({}, i),
                        {},
                        {
                            data: r
                        }
                    )
                ).catch(a.e),
                function () {
                    that.mK();
                }
            );
        }),
        mO: (0, a._)(function (e) {
            var that = this;
            var { mustDisplayType: s } = that;
            var { currentModalData: n, isEnd: _ } = (0, a.g)(e);
            var r = {
                mustDisplayType: s,
                activityToastId: n.activityToastId
            };
            return (0, a.f)(
                (0, a.b)(
                    t(
                        t({}, i),
                        {},
                        {
                            data: r
                        }
                    )
                ).catch(a.e),
                function () {
                    if (_) {
                        that.mK();
                        that.s({
                            multiAggregatorData: {}
                        });
                        (0, a.c5)(that.commonToastResult, 'mustDisplayToastList', null);
                        that.initStatus(that.commonToastResult);
                        that.aC('facePopup');
                    }
                }
            );
        }),
        mP: (0, a._)(function (t) {
            var that = this;
            return (0, a.f)(that.handleConfirm(), function () {
                var { queries: o } = (0, a.g)(t);
                that.t('onTapCommonToast', o);
            });
        }),
        mQ() {
            var { forwardUrl: t = '' } = this;
            var e = (0, a.bB)(t);
            this.t('onTapCommonToast', e);
        },
        toGoodsLocation() {
            this.eU();
            this.t('toGoodsLocation');
        },
        mR() {
            this.t('globalReceiveSuccess');
            this.eU();
        },
        mS() {
            this.eU();
            this.t('onUseCoupon');
        },
        go2EditActivity() {
            this.t('go2EditActivity');
        }
    }
});
</script>
<style></style>
