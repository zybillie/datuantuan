Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.c = exports.b = void 0;
var t = require('@ktt/titan-cli');
var e = require('../../c');
t.Titan.usePlugin(t.Api);
t.Titan.usePlugin(t.Multicast);
t.Titan.usePlugin(t.Unicast);
var { SOCKET_URL: s } = e.aC;
var i = (t, e) => 'message_' + e + t;
class o {
    constructor(t) {
        this.defaultBizType = t.defaultBizType;
        this.appId = t.appId;
        this.rooms = {};
        this.socket = null;
    }
    onMulticast(t, e) {
        if (this.socket) {
            this.socket.on(i(t.groupId, t.bizType || this.defaultBizType), e);
        }
    }
    offMulticast(t, e) {
        if (this.socket) {
            this.socket.removeListener(i(t.groupId, t.bizType || this.defaultBizType), e);
        }
    }
    onUnicast(t) {
        if (this.socket) {
            this.socket.on('message', t);
        }
    }
    offUnicast(t) {
        if (this.socket) {
            this.socket.removeListener('message', t);
        }
    }
    request(t) {
        this.socket || this.initSocket();
        return this.socket.api(t);
    }
    initSocket(i, o) {
        if (!this.socket) {
            var { access_token: c = '', uid: r = '' } = this.getUserInfo();
            var p = {
                projectName: e.ij,
                uid: r,
                accesstoken: c,
                url: s,
                appId: this.appId,
                maxReconnectTimes: 100,
                isWxApp: true,
                cancelLog: true
            };
            if (i && o) {
                p.groupId = i;
                p.bizType = o;
            }
            this.socket = new t.Titan(p);
            this.socket.connect();
        }
    }
    unbindRoom(t, e) {
        e = e || this.defaultBizType;
        var s = this.rooms[t + e];
        if (this.socket && s) {
            this.socket.unbindGroup(s);
            delete this.rooms[t + e];
        }
    }
    getUserInfo() {
        try {
            return (1 === this.appId && (0, e.c7)()) || {};
        } catch (t) {
            console.log('CatchClause', t);
            console.log('CatchClause', t);
            return {};
        }
    }
    bindRoom(t, e) {
        e = e || this.defaultBizType;
        if (t && !this.rooms[t + e]) {
            var s = false;
            this.socket || (this.initSocket(t, e), (s = true));
            if (this.socket) {
                this.rooms[t + e] = {
                    bizType: e,
                    groupId: t
                };
                if (!s) {
                    this.socket.bindGroup({
                        bizType: e,
                        groupId: t
                    });
                }
            }
        }
    }
}
exports.c = new o({
    defaultBizType: 10013,
    appId: 1
});
exports.b = new o({
    defaultBizType: 20004,
    appId: 2
});
