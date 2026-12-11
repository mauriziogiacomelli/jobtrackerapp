/*
 * Natale (fino al 25/12/2026 compreso): luci, palline appese e neve sul giro guidato, con la promo dei 5 giorni di prova.
 * Le stesse decorazioni dell'app (src/app/natale-fondo.component.ts); la data e' la stessa di core/promo.ts.
 */
(function () {
  if (new Date() > new Date(2026, 11, 25, 23, 59, 59)) return;
  var css = '' +
    '.nat{position:fixed;inset:0;z-index:50;overflow:hidden;pointer-events:none}' +
    '.nat .luci{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-between;padding:0 6px;height:22px;border-top:2px solid #3b4252;border-radius:0 0 50% 50%/0 0 14px 14px}' +
    '.nat .luce{width:8px;height:12px;margin-top:2px;border-radius:50% 50% 55% 55%;background:var(--c);box-shadow:0 0 8px 2px var(--c);animation:nat-l 1.6s ease-in-out infinite}' +
    '.nat .pal{position:absolute;top:22px;width:22px;height:22px;margin-top:var(--lungo);border-radius:50%;background:radial-gradient(circle at 32% 30%,#fff 0 8%,var(--c) 28%,color-mix(in srgb,var(--c) 55%,#000) 100%);box-shadow:0 2px 6px rgba(0,0,0,.45);animation:nat-d 3.4s ease-in-out infinite;transform-origin:50% calc(-1*var(--lungo))}' +
    '.nat .pal::before{content:"";position:absolute;left:50%;bottom:100%;width:1px;height:var(--lungo);background:rgba(255,255,255,.35)}' +
    '.nat .pal::after{content:"";position:absolute;left:50%;top:-4px;width:8px;height:5px;margin-left:-4px;border-radius:2px;background:#c9b27a}' +
    '.nat .fio{position:absolute;top:-24px;color:rgba(255,255,255,.85);animation:nat-c linear infinite}' +
    '.nat-promo{position:fixed;left:50%;bottom:calc(64px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:51;max-width:calc(100vw - 24px);padding:8px 14px;border:1px solid #e0525e;border-radius:12px;background:linear-gradient(120deg,rgba(34,139,84,.9),rgba(184,50,63,.9));color:#fff;font:500 .85rem/1.35 Roboto,sans-serif;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.4)}' +
    '.banner-demo .nat-promo{position:static;transform:none;flex:1 0 100%;max-width:none;margin:2px 0 0;box-shadow:none}' +
    '.banner-demo .nat-promo{position:relative;left:auto;bottom:auto}' +
    '.nat-promo .pp{position:absolute;top:100%;margin-top:7px;width:15px;height:15px;border-radius:50%;background:radial-gradient(circle at 32% 30%,#fff 0 8%,var(--c) 28%,color-mix(in srgb,var(--c) 55%,#000) 100%);box-shadow:0 2px 5px rgba(0,0,0,.45);animation:nat-d 3.4s ease-in-out infinite;transform-origin:50% -7px}' +
    '.nat-promo .pp::before{content:"";position:absolute;left:50%;bottom:100%;width:1px;height:7px;background:rgba(255,255,255,.4)}' +
    '@keyframes nat-l{50%{opacity:.35;box-shadow:0 0 3px 0 var(--c)}}' +
    '@keyframes nat-d{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}' +
    '@keyframes nat-c{to{transform:translateY(110vh) translateX(24px) rotate(180deg)}}' +
    '@media (prefers-reduced-motion:reduce){.nat .luce,.nat .pal{animation:none}.nat .fio{display:none}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
  var colori = ['#e0525e', '#f2c14e', '#2fa66a', '#4ea8e8'];
  var h = '<div class="luci">';
  for (var i = 0; i < 24; i++) h += '<span class="luce" style="--c:' + colori[i % 4] + ';animation-delay:' + ((i % 5) * 0.3) + 's"></span>';
  // nel giro guidato niente palline appese: coprivano le scritte (restano le luci e la neve)
  h += '</div>';
  for (var f = 0; f < 26; f++) h += '<span class="fio" style="left:' + ((f * 37) % 100) + '%;animation-duration:' + (9 + (f % 7)) + 's;animation-delay:-' + ((f * 1.7) % 12) + 's;font-size:' + (10 + (f % 4) * 4) + 'px">❄</span>';
  var box = document.createElement('div');
  box.className = 'nat';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = h;
  document.body.appendChild(box);
  var p = document.createElement('div');
  p.className = 'nat-promo';
  p.innerHTML = '<strong>Promo di Natale, fino al 25/12:</strong> 5 giorni di prova invece di 3, con il CV su misura incluso' +
    '<span class="pp" style="left:14%;--c:#e0525e"></span><span class="pp" style="left:38%;--c:#f2c14e"></span><span class="pp" style="left:62%;--c:#2fa66a"></span><span class="pp" style="left:84%;--c:#4ea8e8"></span>';
  // la promo sta nella fascia in alto («Giro guidato...»): in basso copriva i pulsanti del fumetto
  var fascia = document.querySelector('.banner-demo');
  (fascia || document.body).appendChild(p);
})();
