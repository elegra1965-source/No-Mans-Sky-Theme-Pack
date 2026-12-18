/* Companion of the Day (2026-12). One rare Xenodex pet per day, the same for everyone (UTC day).
   Pet list and photos: Xenodex (xenodexnomanssky.fun) by Belchior and the NMS Coordinate Exchange community, used with permission.
   Pictures are our own cleaned copies in assets/pets/{id}.webp, so the wallpaper canvas can use them. Nothing is stored on the device. */
(function () {
  'use strict';
  var T = function (s, v) { return window.NMS_T ? NMS_T(s, v) : s; };
  var GAL = ["Euclid","Hilbert Dimension","Calypso","Hesperius Dimension","Hyades","Ickjamatew","Budullangr","Kikolgallr","Eltiensleen","Eissentam","Elkupalos","Aptarkaba","Ontiniangp","Odiwagiri","Ogtialabi","Muhacksonto","Hitonskyer","Rerasmutul","Isdoraijung","Doctinawyra","Loychazinq","Zukasizawa","Ekwathore","Yeberhahne","Twerbetek","Sivarates","Eajerandal","Aldukesci","Wotyarogii","Sudzerbal","Maupenzhay","Sugueziume","Brogoweldian","Ehbogdenbu","Ijsenufryos","Nipikulha","Autsurabin","Lusontrygiamh","Rewmanawa","Ethiophodhe","Urastrykle","Xobeurindj","Oniijialdu","Wucetosucc","Ebyeloof","Odyavanta","Milekistri","Waferganh","Agnusopwit","Teyaypilny","Zalienkosm","Ladgudiraf","Mushonponte","Amsentisz","Fladiselm","Laanawemb","Ilkerloor","Davanossi","Ploehrliou","Corpinyaya","Leckandmeram","Quulngais","Nokokipsechl","Rinblodesa","Loydporpen","Ibtrevskip","Elkowaldb","Heholhofsko","Yebrilowisod","Husalvangewi","Ovna'uesed","Bahibusey","Nuybeliaure","Doshawchuc","Ruckinarkh","Thorettac","Nuponoparau","Moglaschil","Uiweupose","Nasmilete","Ekdaluskin","Hakapanasy","Dimonimba","Cajaccari","Olonerovo","Umlanswick","Henayliszm","Utzenmate","Umirpaiya","Paholiang","Iaereznika","Yudukagath","Boealalosnj","Yaevarcko","Coellosipp","Wayndohalou","Smoduraykl","Apmaneessu","Hicanpaav","Akvasanta","Tuychelisaor","Rivskimbe","Daksanquix","Kissonlin","Aediabiel","Ulosaginyik","Roclaytonycar","Kichiaroa","Irceauffey","Nudquathsenfe","Getaizakaal","Hansolmien","Bloytisagra","Ladsenlay","Luyugoslasr","Ubredhatk","Cidoniana","Jasinessa","Torweierf","Saffneckm","Thnistner","Dotusingg","Luleukous","Jelmandan","Otimanaso","Enjaxusanto","Sezviktorew","Zikehpm","Bephembah","Broomerrai","Meximicka","Venessika","Gaiteseling","Zosakasiro","Drajayanes","Ooibekuar","Urckiansi","Dozivadido","Emiekereks","Meykinunukur","Kimycuristh","Roansfien","Isgarmeso","Daitibeli","Gucuttarik","Enlaythie","Drewweste","Akbulkabi","Homskiw","Zavainlani","Jewijkmas","Itlhotagra","Podalicess","Hiviusauer","Halsebenk","Puikitoac","Gaybakuaria","Grbodubhe","Rycempler","Indjalala","Fontenikk","Pasycihelwhee","Ikbaksmit","Telicianses","Oyleyzhan","Uagerosat","Impoxectin","Twoodmand","Hilfsesorbs","Ezdaranit","Wiensanshe","Ewheelonc","Litzmantufa","Emarmatosi","Mufimbomacvi","Wongquarum","Hapirajua","Igbinduina","Wepaitvas","Sthatigudi","Yekathsebehn","Ebedeagurst","Nolisonia","Ulexovitab","Iodhinxois","Irroswitzs","Bifredait","Beiraghedwe","Yeonatlak","Cugnatachh","Nozoryenki","Ebralduri","Evcickcandj","Ziybosswin","Heperclait","Sugiuniam","Aaseertush","Uglyestemaa","Horeroedsh","Drundemiso","Ityanianat","Purneyrine","Dokiessmat","Nupiacheh","Dihewsonj","Rudrailhik","Tweretnort","Snatreetze","Iwundaracos","Digarlewena","Erquagsta","Logovoloin","Boyaghosganh","Kuolungau","Pehneldept","Yevettiiqidcon","Sahliacabru","Noggalterpor","Chmageaki","Veticueca","Vittesbursul","Nootanore","Innebdjerah","Kisvarcini","Cuzcogipper","Pamanhermonsu","Brotoghek","Mibittara","Huruahili","Raldwicarn","Ezdartlic","Badesclema","Isenkeyan","Iadoitesu","Yagrovoisi","Ewcomechio","Inunnunnoda","Dischiutun","Yuwarugha","Ialmendra","Reponudrle","Rinjanagrbo","Zeziceloh","Oeileutasc","Zicniijinis","Dugnowarilda","Neuxoisan","Ilmenhorn","Rukwatsuku","Nepitzaspru","Chcehoemig","Haffneyrin","Uliciawai","Tuhgrespod","Iousongola","Odyalutai"];
  var V = '20261216', REF = 'ref=nmshub-map';
  var D = null, loading = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function load() {
    if (D) return Promise.resolve(D);
    if (loading) return loading;
    loading = fetch('assets/pets/pets.json?v=' + V).then(function (r) { return r.json(); }).then(function (j) {
      D = j.p.map(function (r) {
        return { id: r[0], name: r[1], type: r[2], hex: String(r[3]).toUpperCase(), g: r[4], gname: GAL[r[4]] || 'Euclid',
          photo: 'assets/pets/' + r[0] + '.webp', robo: r[2] === 'Mechanical' };
      });
      return D;
    }).catch(function () { loading = null; return null; });
    return loading;
  }
  /* same pet for everyone: pets in a fixed shuffled order, one per UTC day */
  function pick(list, day) {
    if (!list || !list.length) return null;
    var o = list.slice().sort(function (a, b) { return ((a.id * 2654435761) >>> 0) - ((b.id * 2654435761) >>> 0); });
    if (day == null) day = Math.floor(Date.now() / 86400000);
    return o[day % o.length];
  }
  function today() { return load().then(function (l) { return pick(l); }); }

  function links(p) {
    return {
      dial: 'https://nomansskyhub.app/?g=' + (p.g + 1) + '&a=' + p.hex + '#dialer',
      map: 'https://map.nomansskyhub.app/?arrival=1&addr=' + p.hex + '&galaxy=' + p.g + '&enter=1',
      card: 'https://xenodexnomanssky.fun/?tab=pets&id=' + p.id + '&' + REF
    };
  }
  function feed(p) { return p.robo ? { n: 'Ion Battery', img: 'assets/pets/bait-ion.png' } : { n: 'Creature Pellets', img: 'assets/pets/bait-pellets.png' }; }

  function visor(p, big) {
    return '<div class="visor in"><div class="ph" style="background-image:url(' + p.photo + ')"></div><div class="sw"></div><i class="br a"></i><i class="br b"></i><i class="br c"></i><i class="br d"></i>' +
      '<div class="tag"><i></i>' + esc(T(big ? 'Analysis visor' : 'Scan')) + '</div>' +
      '<div class="rd"><div class="nm" translate="no">' + esc(p.name) + '</div><div class="ch"><u class="g" translate="no">SSS</u><u>' + esc(T(p.type)) + '</u></div></div></div>';
  }

  /* tile for the widget grid */
  function tile(el) {
    if (!el) return;
    el.className = 'pt pt-fill tl';
    today().then(function (p) { if (p) el.innerHTML = visor(p, false); });
  }

  /* NMS alien text that switches to English and back (about 6s alien, 3s English "· DECODED", glitch on each switch) */
  function alienLine(el, text) {
    var alien = true, tok = el._tok = {};
    (function show() {
      if (el._tok !== tok || !document.body.contains(el)) return;
      el.className = 'line glitch' + (alien ? ' alien' : '');
      el.textContent = text;
      if (!alien) { var d = document.createElement('span'); d.className = 'dec'; d.textContent = '· DECODED'; el.appendChild(d); }
      setTimeout(function () { alien = !alien; show(); }, alien ? 6000 : 3000);
    })();
  }

  /* full widget */
  function full(el) {
    if (!el) return;
    el.className = 'pt';
    el.innerHTML = '<div class="msg" style="font-size:.85rem;color:rgba(207,224,240,.6);margin:10px 6px">' + esc(T('Scanning for today’s companion…')) + '</div>';
    today().then(function (p) {
      if (!p) { el.innerHTML = '<div class="msg" style="font-size:.85rem;color:rgba(207,224,240,.6);margin:10px 6px">' + esc(T('Couldn’t load today’s companion. Check your connection and reopen.')) + '</div>'; return; }
      var L = links(p), f = feed(p);
      el.innerHTML =
        '<div class="mini ptbig"><div class="pt-fill" id="ptv"></div></div>' +
        '<div class="line alien" id="ptal" translate="no"></div>' +
        '<div class="cells"><div class="cell wide"><i>' + esc(T('Bring to tame')) + '</i><div class="bait"><img src="' + f.img + '" alt="' + esc(T(f.n)) + '" width="56" height="56"><div><b>' + esc(T(f.n)) + '</b>' +
        '<small>' + esc(T(p.robo ? 'A robotic creature. Feed it Ion Batteries to calm it, then adopt.' : 'Feed it to calm it, then adopt.')) + '</small></div></div>' +
        '<small style="margin-top:8px">' + esc(T('Aggressive? Drop the bait on the ground first, it calms them. Then feed and adopt.')) + '</small></div>' +
        '<div class="cell"><i>' + esc(T('Galaxy')) + '</i><b translate="no">' + esc(p.gname) + ' · ' + (p.g + 1) + '</b></div>' +
        '<div class="cell"><i>' + esc(T('Xenodex ID')) + '</i><b translate="no">#' + p.id + '</b></div></div>' +
        '<div class="pgl" translate="no">' + p.hex.split('').map(function (c, k) { return '<img src="assets/studio/glyphs/g-' + c + '.png" alt="' + esc(T('Portal glyph')) + ' ' + c + '" style="animation-delay:' + (k * 60) + 'ms">'; }).join('') + '</div>' +
        '<div class="hex" translate="no">' + p.hex + '</div>' +
        '<div class="btns"><a class="pbtn" target="_blank" rel="noopener" href="' + L.dial + '">' + esc(T('Dial on Hub')) + '</a><a class="pbtn gold" target="_blank" rel="noopener" href="' + L.map + '">' + esc(T('Show on map')) + '</a></div>' +
        '<div class="cred">' + esc(T('Pet data and photo:')) + ' <a target="_blank" rel="noopener" href="' + L.card + '">Xenodex ↗</a>, ' + esc(T('by Belchior, built from the NMS Coordinate Exchange community. Same pet for everyone today. Links open in a new tab.')) + '</div>';
      document.getElementById('ptv').innerHTML = visor(p, true);
      alienLine(document.getElementById('ptal'), 'COMPANION LOCATED');
    });
  }

  /* wallpaper (1080 x 1920), drawn on the device */
  function loadImg(src) { return new Promise(function (r) { var m = new Image(); m.onload = function () { r(m); }; m.onerror = function () { r(null); }; m.src = src; }); }
  async function wallpaper(cv, name, p) {
    if (!p) p = await today(); if (!p) return null;
    var W = 1080, H = 1920; cv.width = W; cv.height = H; var x = cv.getContext('2d');
    try { await document.fonts.load('700 40px Orbitron'); await document.fonts.load('500 26px Rajdhani'); } catch (e) {}
    var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1620'); g.addColorStop(1, '#04080d'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(0,229,255,.07)'; x.lineWidth = 2; var k;
    for (k = 0; k < W; k += 90) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k, H); x.stroke(); }
    for (k = 0; k < H; k += 90) { x.beginPath(); x.moveTo(0, k); x.lineTo(W, k); x.stroke(); }
    function sp(t, cx, y, ls) { x.save(); x.textAlign = 'left'; var w = 0, i; for (i = 0; i < t.length; i++) w += x.measureText(t[i]).width + ls; w -= ls; var px = cx - w / 2; for (i = 0; i < t.length; i++) { x.fillText(t[i], px, y); px += x.measureText(t[i]).width + ls; } x.restore(); }
    x.fillStyle = '#e6a817'; x.font = '500 30px Orbitron,sans-serif'; sp('COMPANION OF THE DAY', W / 2, 170, 10);
    if ((name || '').trim()) { x.fillStyle = '#cfe0f0'; x.font = '500 36px Orbitron,sans-serif'; sp(('TRAVELLER ' + name.trim()).toUpperCase(), W / 2, 240, 6); }
    var im = await loadImg(p.photo), fx = 90, fy = 330, fw = 900, fh = 640;
    x.save(); x.beginPath(); x.rect(fx, fy, fw, fh); x.clip();
    if (im) { var s = Math.max(fw / im.width, fh / im.height), dw = im.width * s, dh = im.height * s; x.drawImage(im, fx + (fw - dw) / 2, fy + (fh - dh) / 2, dw, dh); }
    var lg = x.createLinearGradient(0, fy + fh * .55, 0, fy + fh); lg.addColorStop(0, 'rgba(2,8,14,0)'); lg.addColorStop(1, 'rgba(2,8,14,.9)'); x.fillStyle = lg; x.fillRect(fx, fy, fw, fh);
    x.fillStyle = 'rgba(0,229,255,.06)'; for (k = fy; k < fy + fh; k += 6) x.fillRect(fx, k, fw, 2); x.restore();
    x.strokeStyle = '#00e5ff'; x.lineWidth = 5; var L = 70;
    [[fx, fy, 1, 1], [fx + fw, fy, -1, 1], [fx, fy + fh, 1, -1], [fx + fw, fy + fh, -1, -1]].forEach(function (c) { x.beginPath(); x.moveTo(c[0], c[1] + L * c[3]); x.lineTo(c[0], c[1]); x.lineTo(c[0] + L * c[2], c[1]); x.stroke(); });
    x.fillStyle = '#fff'; x.font = '700 54px Orbitron,sans-serif'; sp(p.name.toUpperCase(), W / 2, fy + fh - 110, 6);
    x.font = '500 30px Orbitron,sans-serif';
    var a = 'SSS', b = p.type.toUpperCase(), wa = x.measureText(a).width + 70, wb = x.measureText(b).width + 70, gap = 24, sx = W / 2 - (wa + wb + gap) / 2, cy = fy + fh - 80;
    [[a, sx, wa, '#e6a817'], [b, sx + wa + gap, wb, '#00e5ff']].forEach(function (c) {
      x.strokeStyle = c[3]; x.lineWidth = 3; x.fillStyle = c[3] === '#e6a817' ? 'rgba(230,168,23,.15)' : 'rgba(0,229,255,.12)';
      x.fillRect(c[1], cy, c[2], 56); x.strokeRect(c[1], cy, c[2], 56); x.fillStyle = c[3]; x.textAlign = 'center'; x.fillText(c[0], c[1] + c[2] / 2, cy + 39);
    });
    x.textAlign = 'left';
    x.fillStyle = '#e6a817'; x.font = '500 28px Orbitron,sans-serif'; sp('BRING TO TAME', W / 2, 1075, 8);
    x.fillStyle = '#eaf4ff'; x.font = '700 40px Orbitron,sans-serif'; sp(feed(p).n.toUpperCase(), W / 2, 1135, 6);
    x.fillStyle = '#cfe0f0'; x.font = '500 30px Orbitron,sans-serif'; sp(p.gname.toUpperCase() + ' · GALAXY ' + (p.g + 1), W / 2, 1215, 5);
    var gs = await Promise.all(p.hex.split('').map(function (c) { return loadImg('assets/studio/glyphs/g-' + c + '.png'); })), gw = 110, gp = 24, tot = 6 * gw + 5 * gp, gx = (W - tot) / 2;
    x.save(); try { x.filter = 'brightness(1.5)'; } catch (e) {}
    gs.forEach(function (m, n) { if (!m) return; var r = Math.floor(n / 6), c = n % 6; x.drawImage(m, gx + c * (gw + gp), 1280 + r * (gw + gp), gw, gw); }); x.restore();
    x.fillStyle = '#eaf4ff'; x.font = '500 52px Orbitron,sans-serif'; sp(p.hex, W / 2, 1280 + 2 * (gw + gp) + 60, 12);
    x.fillStyle = 'rgba(207,224,240,.6)'; x.font = '500 26px Rajdhani,sans-serif'; sp('PET DATA AND PHOTO: XENODEX · nomansskyhub.app', W / 2, H - 110, 3);
    return p;
  }

  /* re-draw in the new language when the visitor switches */
  document.addEventListener('nms-lang', function () {
    var f = document.getElementById('ptw'); if (f && f.firstChild) full(f);
    var t = document.getElementById('wm-pet'); if (t && t.firstChild) tile(t);
  });
  window.NMSPet = { load: load, pick: pick, today: today, links: links, feed: feed, tile: tile, full: full, wallpaper: wallpaper };
})();
