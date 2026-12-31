// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: '11,106 km.\nSo I built this.', hookTop: 120, bg: '#04030c', split: .64, ready: w => !!w.site,
  music: { root: 52, scale: 'minor', chords: [0, 5, 2, 6], bpm: 72, lead: 'piano', seed: 8, pad: .8 }, siteSound: .7,
  async play(r) {
    const s = r.win.site; s.again(); r.run("document.getElementById('km').style.opacity = 0");
    r.code('distance.js', `// two planets that cannot sleep\nconst me  = new Planet("Lahore");\nconst you = new Planet("Toronto");\n\nlet distance = 11106; // km`, 3);
    await r.wait(2.6); r.hideHook(.6); r.tween(1, k => { r.win.document.getElementById('km').style.opacity = k; }); await r.wait(1.1);
    r.code('send.js', `// every message pulls us closer\nfunction send(words) {\n  words.crossTheDark(me, you);\n  distance -= words.weight;\n}\n\nsend("I miss you");`, 2.6);
    await r.tap(216, r.H * .5); await r.wait(2.5); await r.tap(230, r.H * .52); await r.wait(2.2);
    r.code('send.js', `for (const language of world) {\n  send(language.say("I miss you"));\n}`, 1.8);
    for (let i = 0; i < (r.short ? 5 : 10); i++) { s.send(); await r.wait(r.short ? .75 : 1.35); }
    r.code('home.js', `// and one day\nwhile (distance > 0) {\n  me.moveCloser(you);\n  you.moveCloser(me);\n}\nreturn home;`, 2.2); await r.wait(r.short ? 1.6 : 2);
    r.mark('finale'); s.goHome(); r.full(1.5); await r.wait(r.short ? 7 : 8.5);
    await r.note('Noor,', 'It was never really the distance.<br>It was the evenings.', 'Yours, Sam', r.short ? 2.8 : 3.6); await r.fade(.5);
  }
};
