(() => {
  const card = document.getElementById('card');
  document.head.insertAdjacentHTML('beforeend', `<style>
.ff-btn{position:absolute;top:10px;right:14px;z-index:6;background:none;border:0;color:var(--accent);font:700 16px monospace;cursor:pointer;padding:4px}
body:not(.touch) .ff-btn{cursor:none}
.ff{position:absolute;inset:0;display:none;align-items:center;justify-content:center;gap:34px;padding:26px;overflow:auto}
.ff>img{width:220px;height:220px;flex:none;border-radius:16px;object-fit:cover;filter:grayscale(.35) sepia(.2);box-shadow:0 0 25px rgba(212,175,55,.35)}
.ff h2{font-size:28px;font-style:italic;font-weight:600;padding-bottom:6px;margin-bottom:10px;border-bottom:1px solid rgba(212,175,55,.45)}
.ff dl{display:grid;grid-template-columns:auto auto;gap:5px 18px;font-size:19px}
.ff dt{color:var(--accent);font-style:italic}
.card.ff-on .ff{display:flex}
.card.ff-on>.head,.card.ff-on>hr,.card.ff-on>.foot{visibility:hidden}
@media(max-width:560px){.ff{flex-direction:column;gap:14px;padding:40px 16px 16px}.ff>img{width:140px;height:140px}.ff dl{font-size:15px}}
</style>`);

  const rows = [
    ['os', 'CachyOS (BTW)'], ['kernel', 'Linux 7.3.8'], ['wm', 'Hyprland'],
    ['shell', 'Fish'], ['terminal', 'Kitty'],
    ['cpu', 'Ryzen 5 PRO 5675U'], ['gpu', 'AMD Barcelo']
  ];

  card.insertAdjacentHTML('beforeend', `
<button class="ff-btn" aria-label="fastfetch">&gt;_</button>
<div class="ff">
  <img src="fastfetch.png" alt="">
  <div>
    <h2>n4po@n4cashyos</h2>
    <dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
  </div>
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
})();
