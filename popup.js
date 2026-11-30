/* Entrance-exam popup — Mangalore Public Pre University College
   TEST MODE: leads go to the test number below. Change ONLY this line when going live. */
var EXAM_WHATSAPP = '918310214992';

(function () {
  function get(s, k) { try { return s.getItem(k); } catch (e) { return null; } }
  function put(s, k, v) { try { s.setItem(k, v); } catch (e) {} }

  // remember where the visitor came from (?src=whatsapp / instagram / ...)
  var qs = new URLSearchParams(location.search), src = qs.get('src');
  if (src) put(sessionStorage, 'epSrc', src.replace(/[^a-z0-9_-]/gi, '').slice(0, 30));
  src = get(sessionStorage, 'epSrc') || 'website';

  var built = false, box, lastFocus;
  function build() {
    if (built) return; built = true;
    box = document.createElement('div');
    box.className = 'ep-wrap'; box.hidden = true;
    box.innerHTML =
      '<div class="ep-card" role="dialog" aria-modal="true" aria-labelledby="ep-t">' +
      '<button type="button" class="ep-x" aria-label="Close">&times;</button>' +
      '<div class="ep-head"><span class="ep-kicker">Admissions 2027–28</span>' +
      '<h2 id="ep-t">Entrance Exam for 10th Std Students</h2>' +
      '<p>Register for our entrance exam to join Mangalore Public Pre University College. Your details are recorded for admission, merit and scholarship consideration.</p></div>' +
      '<form class="ep-form" novalidate>' +
      '<label>Student name<input name="student" required maxlength="80" autocomplete="name"></label>' +
      '<label>Father or mother name<input name="parent" required maxlength="80"></label>' +
      '<label>Contact number<input name="phone" type="tel" inputmode="numeric" required maxlength="10" placeholder="10-digit mobile number" autocomplete="tel-national"></label>' +
      '<label>School currently studying (10th Std)<input name="school" required maxlength="120"></label>' +
      '<label>Board<select name="board" required><option value="">Select board</option><option>SSLC (Karnataka State)</option><option>CBSE</option><option>ICSE</option><option>Other</option></select></label>' +
      '<label>Location (city or area)<input name="loc" required maxlength="80"></label>' +
      '<label>Remarks (optional)<textarea name="remarks" rows="2" maxlength="300"></textarea></label>' +
      '<p class="ep-err" role="alert" hidden></p>' +
      '<button class="ep-go" type="submit">Register on WhatsApp</button>' +
      '<p class="ep-note">WhatsApp will open with your details filled in. Please press <b>Send</b> to complete your registration.</p>' +
      '</form>' +
      '<div class="ep-done" hidden><h3>One last step</h3><p>WhatsApp has opened with your details. Press <b>Send</b> there to complete registration. We will call you with the exam details.</p><button type="button" class="ep-go ep-close">Close</button></div>' +
      '</div>';
    document.body.appendChild(box);
    box.querySelector('.ep-x').onclick = close;
    box.querySelector('.ep-close').onclick = close;
    box.addEventListener('mousedown', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) { if (!box.hidden && e.key === 'Escape') close(); });
    box.querySelector('form').addEventListener('submit', submit);
  }

  function open() {
    build(); lastFocus = document.activeElement;
    box.hidden = false; document.documentElement.classList.add('ep-lock');
    var f = box.querySelector('input'); if (f) setTimeout(function () { f.focus(); }, 50);
  }
  function close() {
    if (!box) return; box.hidden = true; document.documentElement.classList.remove('ep-lock');
    if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {}
  }

  function submit(e) {
    e.preventDefault();
    var f = e.target, d = new FormData(f), err = box.querySelector('.ep-err');
    var v = function (k) { return String(d.get(k) || '').trim(); };
    var phone = v('phone').replace(/\D/g, '');
    var miss = ['student', 'parent', 'school', 'board', 'loc'].filter(function (k) { return !v(k); });
    if (miss.length) { err.textContent = 'Please fill all the required fields.'; err.hidden = false; return; }
    if (!/^[6-9][0-9]{9}$/.test(phone)) { err.textContent = 'Please enter a valid 10-digit mobile number.'; err.hidden = false; return; }
    err.hidden = true;
    var t = '*Entrance Exam Registration – 10th Std*\n' +
      'Student: ' + v('student') + '\nFather/Mother: ' + v('parent') + '\nContact: ' + phone +
      '\nSchool (10th Std): ' + v('school') + '\nBoard: ' + v('board') + '\nLocation: ' + v('loc') +
      '\nRemarks: ' + (v('remarks') || '-') + '\nSource: ' + src;

    // wa.me needs digits only, with country code (91 for India)
    var waNumber = String(EXAM_WHATSAPP).replace(/\D/g, '');
    if (waNumber.length === 10) waNumber = '91' + waNumber;
    var url = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(t);

    // open in a new tab; if the browser blocks it, go to WhatsApp in the same tab
    var w = null;
    try { w = window.open(url, '_blank'); } catch (x) {}
    put(localStorage, 'epSubmitted', '1');
    if (!w) { location.href = url; return; }
    f.hidden = true; box.querySelector('.ep-done').hidden = false;
  }

  window.openEntrancePopup = open;

  // "Register now" links (href ends with #register) always open the popup
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-register]');
    if (!a) return;
    var onHome = /(^|\/)(index\.html)?$/.test(location.pathname);
    if (onHome) { e.preventDefault(); open(); }
  });
  window.addEventListener('hashchange', function () { if (location.hash === '#register') open(); });

  // show on every new visit, but never again once submitted; closing it hides it for the rest of this visit
  function auto() {
    if (location.hash === '#register') { put(sessionStorage, 'epSeen', '1'); open(); return; }
    if (get(localStorage, 'epSubmitted') || get(sessionStorage, 'epSeen')) return;
    put(sessionStorage, 'epSeen', '1');
    setTimeout(open, 900);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
})();
