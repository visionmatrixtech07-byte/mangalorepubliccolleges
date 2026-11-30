/* Notification tab (home page). Edit the notices below; change NOTICE_VERSION when you add a new one so the tab blinks again. */
var NOTICE_VERSION = '2026-11-30';
var NOTICES = [
  { title: 'Admissions open for 2027–28', text: 'Science (PCMB, PCMC) and Commerce (CEBA, HEBA) with hostel facility.' },
  { title: 'Entrance exam for 10th Std students', text: 'Register now. Responses are recorded for admission, merit and scholarship.', action: 'Register now' },
  { title: 'Admission flyer 2027–28 (PDF)', text: 'Courses, facilities and hostel details in English and Kannada.', href: 'downloads/admission-flyer-2027-28.pdf', file: 'Mangalore-Public-PU-College-Admission-Flyer-2027-28.pdf', label: 'Download PDF' },
  { title: 'Faculty and programme flyer (PDF)', text: 'Our faculty, coaching, 4-T Programme and salient features.', href: 'downloads/faculty-and-programme-2027-28.pdf', file: 'Mangalore-Public-PU-College-Faculty-Programme-2027-28.pdf', label: 'Download PDF' },
  { title: 'Call or WhatsApp us', text: 'Call 91481 50388 · WhatsApp 78926 31849' }
];

(function () {
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var seenKey = 'noticeSeen', unseen = get(seenKey) !== NOTICE_VERSION;

  var tab = document.createElement('button');
  tab.type = 'button'; tab.className = 'nt-tab' + (unseen ? ' nt-blink' : '');
  tab.setAttribute('aria-expanded', 'false'); tab.setAttribute('aria-controls', 'nt-panel');
  tab.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 22a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22Zm7-6v-5a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1l-2-2Z"/></svg><span>Notifications</span>' + (unseen ? '<i class="nt-dot"></i>' : '');

  var panel = document.createElement('aside');
  panel.id = 'nt-panel'; panel.className = 'nt-panel'; panel.hidden = true;
  panel.setAttribute('aria-label', 'Notifications');
  var h = '<div class="nt-top"><b>Notifications</b><button type="button" class="nt-x" aria-label="Close">&times;</button></div><ul>';
  NOTICES.forEach(function (n, i) {
    h += '<li><b>' + n.title + '</b><span>' + n.text + '</span>' +
      (n.action ? '<button type="button" class="nt-act" data-i="' + i + '">' + n.action + '</button>' : '') +
      (n.href ? '<a class="nt-dl" href="' + n.href + '" download="' + n.file + '">' + n.label + '</a>' : '') + '</li>';
  });
  panel.innerHTML = h + '</ul>';

  function toggle(show) {
    panel.hidden = !show; tab.setAttribute('aria-expanded', String(show));
    if (show) { tab.classList.remove('nt-blink'); var d = tab.querySelector('.nt-dot'); if (d) d.remove(); put(seenKey, NOTICE_VERSION); }
  }
  tab.onclick = function () { toggle(panel.hidden); };
  panel.querySelector('.nt-x').onclick = function () { toggle(false); };
  panel.addEventListener('click', function (e) {
    if (e.target.classList.contains('nt-act')) { toggle(false); if (window.openEntrancePopup) window.openEntrancePopup(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) toggle(false); });

  function add() { document.body.appendChild(tab); document.body.appendChild(panel); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
