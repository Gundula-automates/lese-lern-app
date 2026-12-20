const { chromium } = require('playwright');
const path = require('path');
// Regressionstest der Spracherkennungs-Wertung: echte Verhörer aus den Diagnose-Protokollen der iPad-Tests
// (v1.4–v1.8), durch den echten Ablauf der App geschickt. Aufruf: node tests/erkennung.test.js (benötigt Playwright)
const FAELLE = [
  // [Wort, Schritt (0 = erste Silbe, 1 = zusammen, 'w' = ohne Silbenhilfe), gehört, erwartet]
  ['Mi','w','Nie',false], ['Mi','w','Wie',false], ['Mi','w','Mi',true], ['Do','w','Do',true], ['Do','w','Dose',true],
  ['der','w','Der',true], ['Dose','w','Dose',true],
  ['Eimer','w','Eimer',true], ['Eimer',0,'Hi',true], ['Eimer',0,'Ei',true], ['Ei','w','Hi',true], ['Ei','w','Ei',true],
  ['Seemann',1,'Mann',true], ['Seemann',0,'See',true], ['Rosa',1,'Rosa',true], ['Rosa',0,'Hallo',false], ['Rosa',0,'Rose',true],
  ['Tasse',1,'Passe',false], ['Tasse',0,'Das',true],
  ['Ritter',0,'Red',false], ['Ritter',0,'Rede',false], ['Ernte',1,'Ende',false], ['Ernte',0,'In',false],
  ['raten',1,'Raten',true], ['raten',0,'Na',false], ['Tinte',1,'Test',false], ['Tinte',0,'Tief',false], ['Tinte',0,'Tin',true],
  ['unter',1,'Unter',true], ['unter',0,'Und',true],
  ['Torte',1,'Tochter',false], ['Torte',0,'Tor',true], ['Torte',1,'Torte',true], ['Toni',1,'Toni',true], ['Anna',1,'Anna',true],
  ['Timo',1,'Timo',true], ['eine',1,'Nein',false], ['eine',0,'Hi',true], ['eine',1,'eine',true], ['Udo',1,'Udo',true], ['Udo',1,'Ute',false],
  ['Tomate',2,'te',true], ['Tomate',1,'Toma',true],
  // v1.7-Test
  ['Torte',1,'Tore',false], ['Torte',0,'1000',false], ['Toni',1,'Toni',true], ['Sei','w','C',false], ['Sei','w','CD',false], ['Sei','w','Sei',true],
  // v1.8-Test: gleich klingende Schreibung
  ['Matte',1,'Mathe',true], ['Matte',1,'Mathe Mathe',true], ['Matte',1,'Warte',false], ['Matte',0,'Matze',true], ['Ratte',1,'Ratte',true],
];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1180, height: 820 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => {
    window.__recs = [];
    class F { constructor(){ __recs.push(this);} start(){ setTimeout(()=>this.onstart&&this.onstart(),5);} abort(){ setTimeout(()=>this.onend&&this.onend(),5);} }
    window.webkitSpeechRecognition = F; window.SpeechRecognition = F;
    window.__say = (alts, fin) => { const r = __recs[__recs.length-1]; const res=alts.map(t=>({transcript:t})); res.isFinal=!!fin; r.onresult({resultIndex:0, results:[res]}); };
  });
  await p.goto('file://' + path.resolve(__dirname, '../index.html')); await p.click('#datenschutzOk');
  await p.click('#wahlVorlesen'); await p.waitForFunction(() => window.aktuelleUebung || (typeof aktuelleUebung !== 'undefined' && aktuelleUebung), null, { timeout: 5000 });
  let fehler = 0;
  for (const [wort, schritt, gehoert, erwartet] of FAELLE) {
    const res = await p.evaluate(async ([wort, schritt, gehoert]) => {
      const e = EINTRAEGE.find(x => x.wort === wort); if (!e) return 'fehlt';
      stand.stufe = schritt === 'w' ? 1 : 2;
      aktuelleUebung.gesperrt = false; aktuelleUebung.ladung = (aktuelleUebung.ladung||0)+1;
      ladeVorlesen(e);
      const u = aktuelleUebung;
      if (schritt !== 'w' && !u.hilfe) return 'keine Hilfe';
      if (schritt !== 'w') for (let i = 0; i < schritt; i++) { u.silbe = i + 1; }
      await new Promise(r => setTimeout(r, 30));
      const vorher = { silbe: u.silbe, gesperrt: u.gesperrt };
      __say([gehoert], true);
      return (u.gesperrt && !vorher.gesperrt) || u.silbe !== vorher.silbe;
    }, [wort, schritt, gehoert]);
    const ok = res === erwartet;
    if (!ok) fehler++;
    console.log((ok ? 'ok  ' : 'FEHL') + `  ${wort} [${schritt}] gehört „${gehoert}“ → ${res} (soll ${erwartet})`);
    await p.evaluate(()=>{ clearTimeout(aktuelleUebung.timer); });
  }
  console.log('Fehler:', fehler, 'von', FAELLE.length, errs.length ? errs : '');
  process.exitCode = fehler || errs.length ? 1 : 0;
  await b.close();
})();
