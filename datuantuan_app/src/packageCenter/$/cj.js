Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.c = void 0;
exports.c = {
    data: {
        showConfirmRedPacketModal: false
    },
    cancelPacketModal() {
        this.setData({
            showConfirmRedPacketModal: false
        });
    },
    openPacketModal() {
        this.setData({
            showConfirmRedPacketModal: true
        });
    }
};
