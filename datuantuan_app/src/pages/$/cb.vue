<template>
    <view>
        <v class="uq">
            <v
                @transitionend.native="parseEventDynamicCode($event, index === 1 ? 'nV' : '')"
                :class="
                    'ur ' +
                    (item.firstHidden ? 'uv' : '') +
                    ' ' +
                    (item.fadeIn ? 'us' : '') +
                    ' ' +
                    (item.moveRight ? 'ut' : '') +
                    ' ' +
                    (item.fadeOut ? 'uu' : '') +
                    ' avatar-wrap-class'
                "
                :data-idx="index"
                :style="item.style + '; width: ' + width + 'px; height: ' + width + 'px'"
                v-for="(item, index) in avatars"
                :key="index"
            >
                <g externalClass="h" :src="item.url"></g>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../e/bz/d';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var o = require('../../c');
var i = [
    'https://promotion.pddpic.com/promo/ktt/wx/2541.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/2f41.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/c935.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/04ae.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/4e77.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/e15a.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/064a.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/b848.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/8748.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/261c.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/1039.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/4626.png.slim.png'
];
var a = {};
function p(t) {
    var { avatarPool: o = i, maxLoopNum: p, cacheKey: r = '' } = t;
    if (r && a[r]) {
        return a[r];
    }
    var n = (function (t) {
        for (var o, i, a = t.length; 0 !== a; ) {
            i = Math.floor(Math.random() * a);
            o = t[(a -= 1)];
            t[a] = t[i];
            t[i] = o;
        }
        return t;
    })(o).slice(0, p);
    if (r) {
        a[r] = n;
    }
    return n;
}
(0, o.p)({
    externalClasses: ['avatar-wrap-class'],
    p: {
        showAnimation: [2, true],
        collectionActivityNo: [0, ''],
        width: [1, 30],
        avatarPool: [4, i],
        maxLoopNums: [1, 0]
    },
    d: {
        avatars: []
    },
    timer: null,
    randomAvatarList: [],
    lifetimes: {
        created() {
            this.randomAvatarList = [];
        },
        attached() {
            this.nT();
        },
        detached() {
            if (this.timer) {
                clearTimeout(this.timer);
            }
        }
    },
    m: {
        nT() {
            var { collectionActivityNo: t, avatarPool: o, maxLoopNums: a } = this;
            var r = o ? o.filter((t) => !!t) : [];
            var n = Math.min(Math.floor(r.length / 2), 4) || 4;
            this.randomAvatarList = p({
                avatarPool: r.length > 0 ? r : i,
                maxLoopNum: a,
                cacheKey: t
            });
            var s = this.randomAvatarList.slice(0, n).map((t, o) => ({
                url: t,
                style: this.nU(o),
                firstHidden: !o
            }));
            this.s(
                {
                    avatars: s
                },
                () => {
                    if (this.showAnimation) {
                        setTimeout(() => {
                            this.showAnimation();
                        }, 600);
                    }
                }
            );
        },
        nU(t) {
            return 'margin-left: -' + this.width / 2 + 'px;z-index:' + (t > 0 ? -t : t);
        },
        showAnimation() {
            var { avatars: t } = this;
            var o = t.length;
            t.forEach((t, i) => {
                if (0 === i) {
                    t.firstHidden = false;
                    t.fadeIn = true;
                }
                t.moveRight = true;
                if (i === o - 1) {
                    t.fadeOut = true;
                }
            });
            this.s({
                avatars: t
            });
        },
        nV() {
            var { avatars: o } = this;
            var i = o.map((t) => t.url);
            var a = this.randomAvatarList.filter((t) => !i.includes(t));
            var p = o.pop();
            var r = {
                url: a.length > 0 ? a[0] : p.url,
                style: ''
            };
            o.unshift(r);
            var n = o.map((o, i) =>
                t(
                    t({}, o),
                    {},
                    {
                        style: this.nU(i),
                        firstHidden: !i,
                        moveRight: false,
                        fadeOut: false
                    }
                )
            );
            this.s(
                {
                    avatars: n
                },
                () => {
                    this.timer = setTimeout(() => {
                        this.showAnimation();
                        this.timer = null;
                    }, 1200);
                }
            );
        }
    }
});
</script>
<style>
.uq {
    font-size: 0;
    z-index: 0;
}
.uq,
.ur {
    position: relative;
}
.ur {
    border: 1px solid hsla(0, 0%, 100%, 0.5);
    border-radius: 50%;
    overflow: hidden;
    transform: scale(1) translateX(0);
    will-change: opacity, transform;
}
.ur,
.ur .h {
    display: inline-block;
}
.ur .h {
    height: 100%;
    width: 100%;
}
.ur.us {
    opacity: 1;
}
.ur.ut {
    transform: scale(1) translateX(50%);
    transition: all 0.6s ease-in-out;
}
.ur.uu,
.ur.uv {
    opacity: 0;
}
.ur.uv {
    transform: scale(0) translateX(50%);
}
</style>
