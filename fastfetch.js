(() => {
  const card = document.getElementById('card');
  document.head.insertAdjacentHTML('beforeend', `
<link rel="stylesheet" href="https://www.nerdfonts.com/assets/css/webfont.css">
<style>
.ff-btn{position:absolute;top:10px;right:14px;z-index:6;background:none;border:0;color:var(--accent);font:700 16px monospace;cursor:pointer;padding:4px}
body:not(.touch) .ff-btn{cursor:none}
.ff{position:absolute;inset:0;display:none;flex-direction:column;justify-content:center;gap:10px;padding:26px;overflow:auto;border-radius:20px;background:rgba(18,10,13,.82);text-align:left;text-shadow:none;color:#c9c9cf;font-size:14px}
.ff,.ff *:not(.nf){font-family:'JetBrains Mono','Fira Code',ui-monospace,monospace}
.ff-body{display:flex;gap:28px;align-items:flex-start}
.ff-body>img{width:min(300px,42%);aspect-ratio:1;object-fit:cover}
.ff p{line-height:20px;white-space:nowrap}
.ff .nf{display:inline-block;width:3ch}
.ff b{color:#a9b1c2}
.ff-colors{display:flex;align-items:flex-end;margin-top:20px}
.ff-colors i{width:27px;height:36px}
.card.ff-on .ff{display:flex}
.card.ff-on>.head,.card.ff-on>hr,.card.ff-on>.foot{visibility:hidden}
@media(max-width:560px){.ff{padding:44px 14px 14px;font-size:11px;justify-content:flex-start}.ff-body{flex-direction:column;align-items:center;gap:12px}.ff-body>img{width:160px}}
</style>`);

  const rows = [
    ['nf-fa-linux', 'CachyOS-(BTW)'], ['nf-fa-gear', 'linux 7.3.8-1-cachyos'],
    ['nf-fa-clock_o', '<span id="ff-up">8</span> mins'], ['nf-fa-terminal', 'Fish Shell'],
    ['nf-fa-window_maximize', 'Hyprland'], ['nf-cod-terminal', 'Kitty Terminal'],
    ['nf-fa-folder', 'Yazi file manager'], ['nf-oct-cpu', 'AMD Ryzen 5 PRO 5675U (12) @ 4.39 GHz'],
    ['nf-md-expansion_card', 'AMD Barcelo [Integrated]'], ['nf-md-memory', '4.12 GiB / 14.93 GiB (<b>28%</b>)']
  ];
  const colors = ['#848284','#e2a09a','#a5b0c0','#abb0b9','#a7b1c2','#adb0bc','#cfc8cb'];

  card.insertAdjacentHTML('beforeend', `
<button class="ff-btn" aria-label="fastfetch">&gt;_</button>
<div class="ff">
  <p><span class="nf nf-fa-folder"></span>~&gt; fastfetch</p>
  <div class="ff-body">
    <img src="fastfetch.png" alt="">
    <div>
      <p><b>n4po@n4cashyos</b></p><p>--------------</p>
      ${rows.map(([i, t]) => `<p><span class="nf ${i}"></span> ${t}</p>`).join('')}
      <div class="ff-colors">${colors.map((c, n) => `<i style="background:${c}${n ? '' : ';height:18px'}"></i>`).join('')}</div>
    </div>
  </div>
  <p><span class="nf nf-fa-folder"></span>~&gt; ▏</p>
</div>`);

  let busy = false;
  function flip() {
    if (busy || !document.getElementById('start').classList.contains('out')) return;
    busy = true;
    card.animate([{ transform:'rotateY(0)' }, { transform:'rotateY(90deg)' }], 200).onfinish = () => {
      card.classList.toggle('ff-on');
      card.animate([{ transform:'rotateY(-90deg)' }, { transform:'rotateY(0)' }], 200).onfinish = () => busy = false;
    };
  }
  card.querySelector('.ff-btn').addEventListener('click', flip);
  addEventListener('keydown', e => { if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey) flip(); });

  const t0 = Date.now();
  setInterval(() => document.getElementById('ff-up').textContent = 8 + Math.floor((Date.now() - t0) / 60000), 10000);
})();
