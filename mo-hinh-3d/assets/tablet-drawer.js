/*
 * Ngăn kéo bảng điều khiển cho máy tính bảng để ngang (iPad landscape).
 * Mặc định khung 3D phủ hết bề ngang; bảng điều khiển (main > aside) thành ngăn kéo
 * trượt ra từ cạnh phải, bật/tắt bằng tay cầm ở mép phải hoặc phím Esc.
 * Desktop, điện thoại và iPad dọc giữ nguyên bố cục cũ.
 * Thêm ?drawer=1 vào URL để xem thử trên máy tính.
 * Dùng chung cho mọi mô hình: <script src="./assets/tablet-drawer.js?v=..." defer></script>
 */
(function () {
  var QUERY = '(orientation: landscape) and (pointer: coarse) and (min-width: 900px) and (min-height: 480px)';
  var WIDTH = 'min(400px, 42vw)';

  function init() {
    var main = document.querySelector('body > main');
    if (!main) return;
    var stage = main.querySelector(':scope > section');
    var panel = main.querySelector(':scope > aside');
    if (!stage || !panel) return;
    if (document.getElementById('tdToggle')) return;

    var root = document.documentElement;
    if (!panel.id) panel.id = 'tdPanel';
    stage.setAttribute('data-td-stage', '');
    panel.setAttribute('data-td-panel', '');

    var style = document.createElement('style');
    style.id = 'tdStyle';
    style.textContent = [
      '#tdToggle { display: none; }',
      'html.td-on body > main { flex-direction: row !important; position: relative !important; overflow: hidden !important; }',
      'html.td-on [data-td-stage] { flex: 1 1 100% !important; width: 100% !important; max-width: 100% !important; height: 100% !important; min-width: 0 !important; min-height: 0 !important; }',
      'html.td-on [data-td-panel] { position: absolute !important; top: 0 !important; right: 0 !important; bottom: 0 !important; left: auto !important;',
      '  width: ' + WIDTH + ' !important; max-width: none !important; height: auto !important; flex: none !important; margin: 0 !important; z-index: 70 !important;',
      '  overflow-y: auto !important; overflow-x: hidden !important; -webkit-overflow-scrolling: touch;',
      '  background: rgba(4, 14, 30, 0.97) !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important;',
      '  border: 0 !important; border-left: 1px solid rgba(56, 189, 248, 0.35) !important; box-shadow: -14px 0 32px rgba(0, 0, 0, 0.5);',
      '  transform: translateX(100%); visibility: hidden; }',
      'html.td-on.td-open [data-td-panel] { transform: none; visibility: visible; }',
      /* Chỉ trượt khi người dùng bấm; lúc tải trang/xoay máy thì đổi ngay, tránh kẹt nửa chừng khi Three.js đang khởi tạo. */
      'html.td-on.td-anim [data-td-panel] { transition: transform .28s ease, visibility 0s linear .28s; }',
      'html.td-on.td-anim.td-open [data-td-panel] { transition: transform .28s ease, visibility 0s; }',
      'html.td-on #tdToggle { display: flex; position: absolute; top: 50%; right: 0; z-index: 80; transform: translateY(-50%);',
      '  flex-direction: column; align-items: center; gap: 8px; width: 40px; padding: 14px 0; border-radius: 12px 0 0 12px;',
      '  background: rgba(8, 47, 73, 0.92); color: #e0f2fe; border: 1px solid rgba(56, 189, 248, 0.6); border-right: 0;',
      '  box-shadow: -4px 0 16px rgba(0, 0, 0, 0.4); font: 700 12px/1 system-ui, -apple-system, sans-serif; letter-spacing: .04em;',
      '  cursor: pointer; -webkit-tap-highlight-color: transparent; }',
      'html.td-anim #tdToggle { transition: right .28s ease, background-color .15s; }',
      'html.td-on.td-open #tdToggle { right: ' + WIDTH + '; }',
      '#tdToggle:active { background: rgba(14, 116, 144, 0.95); }',
      '#tdToggle .td-ico { font-size: 16px; line-height: 1; }',
      'html.td-anim #tdToggle .td-ico { transition: transform .28s ease; }',
      'html.td-open #tdToggle .td-ico { transform: rotate(180deg); }',
      '#tdToggle .td-txt { writing-mode: vertical-rl; transform: rotate(180deg); white-space: nowrap; }',
    ].join('\n');
    document.head.appendChild(style);

    var btn = document.createElement('button');
    btn.id = 'tdToggle';
    btn.type = 'button';
    btn.setAttribute('aria-controls', panel.id);
    btn.innerHTML = '<span class="td-ico" aria-hidden="true">‹</span><span class="td-txt"></span>';
    main.appendChild(btn);
    var txt = btn.querySelector('.td-txt');

    function setOpen(open) {
      root.classList.toggle('td-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Đóng bảng điều khiển' : 'Mở bảng điều khiển');
      txt.textContent = open ? 'Đóng' : 'Bảng điều khiển';
    }

    function notifyResize() {
      // Khung 3D vừa đổi cỡ: báo cho Three.js tính lại camera/renderer.
      setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 0);
      setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 60);
    }

    var forced = /(?:^|[?&])drawer=1(?:&|$)/.test(window.location.search);
    var mql = window.matchMedia ? window.matchMedia(QUERY) : null;
    var active = null;

    function apply() {
      var on = forced || Boolean(mql && mql.matches);
      if (on === active) return;
      active = on;
      root.classList.remove('td-anim');
      root.classList.toggle('td-on', on);
      setOpen(false);
      notifyResize();
    }

    function isOpen() {
      return btn.getAttribute('aria-expanded') === 'true';
    }
    btn.addEventListener('click', function () {
      root.classList.add('td-anim');
      setOpen(!isOpen());
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) setOpen(false);
    });
    if (mql) {
      if (mql.addEventListener) mql.addEventListener('change', apply);
      else if (mql.addListener) mql.addListener(apply);
    }
    apply();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
