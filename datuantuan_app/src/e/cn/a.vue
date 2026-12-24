<template><view></view></template>

<script>
import a from '../bv/e';
(0, require('../../c').p)({
    p: {
        depsAry: [
            4,
            [],
            function (e) {
                try {
                    var { keyIdxJSON: t } = this;
                    var r = JSON.parse(t);
                    var c = Object.keys(r).reduce((t, c) => ((t[c] = e[r[c]]), t), {});
                    this.t('emitter', c);
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                }
            }
        ],
        keyIdxJSON: [0, '{"value":0}']
    }
});
</script>
<style></style>
