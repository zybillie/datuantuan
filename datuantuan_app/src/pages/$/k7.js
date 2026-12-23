Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = function (t) {
    if (void 0 === t) {
        t = '';
    }
    for (var [e, s, p] = [[], [], t.length], [r, l] = [0, 0], n = 0; n < p; n++) {
        if ('#' === t[n]) {
            if (e[r]) {
                e[r++][1] = n;
            } else {
                e[r] = [n];
            }
        }
    }
    e.length
        ? (e.forEach((e) => {
              var [r, n] = e;
              n
                  ? (r > l &&
                        s.push({
                            type: 'text',
                            text: t.slice(l, r)
                        }),
                    s.push({
                        name: 'span',
                        attrs: {
                            style: 'font-weight: bold;'
                        },
                        children: [
                            {
                                type: 'text',
                                text: t.slice(r + 1, n)
                            }
                        ]
                    }),
                    (l = n + 1))
                  : (s.push({
                        type: 'text',
                        text: t.slice(l, p)
                    }),
                    (l = p - 1));
          }),
          l < p - 1 &&
              s.push({
                  type: 'text',
                  text: t.slice(l, p)
              }))
        : s.push({
              type: 'text',
              text: t
          });
    return [
        {
            name: 'span',
            attrs: {
                style: 'white-space: pre-wrap'
            },
            children: s
        }
    ];
};
