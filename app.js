(function () {
  var S = window.SCHOOL, $ = function (s) { return document.querySelector(s); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var r = document.documentElement.style, c = S.colors;
  r.setProperty('--p', c.primary); r.setProperty('--a', c.accent); r.setProperty('--paper', c.paper); r.setProperty('--ink', c.ink);

  var page = document.body.dataset.page, links = [['index.html', 'Home'], ['fees.html', 'Fees'], ['pay.html', 'Pay & submit proof']];
  $('#site-header').innerHTML = '<div class="side-top"><a class="brand" href="index.html">' + (S.logo ? '<img src="' + esc(S.logo) + '" alt="" width="64" height="64">' : '') + '<span>' + esc(S.name) + '</span></a>' +
    '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="side-nav">Menu</button></div>' +
    '<nav id="side-nav" aria-label="Main">' + links.map(function (l) { return '<a href="' + l[0] + '"' + (l[0] === page ? ' aria-current="page"' : '') + '>' + l[1] + '</a>'; }).join('') + '</nav>' +
    '<div class="side-contact"><a href="tel:' + esc(S.phone.replace(/[^+\d]/g, '')) + '">' + esc(S.phone) + '</a><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a>' + (S.whatsapp ? '<a class="btn alt" href="https://wa.me/' + esc(S.whatsapp) + '">WhatsApp us</a>' : '') + '</div>';
  var mb = $('.menu-btn'), sn = $('#side-nav');
  mb.addEventListener('click', function () { var o = sn.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  $('#site-footer').innerHTML = '<div class="foot-contact"><h2>Contact us</h2><p><strong>Address:</strong> ' + esc(S.address) + '</p><p><strong>Phone:</strong> <a href="tel:' + esc(S.phone.replace(/[^+\d]/g, '')) + '">' + esc(S.phone) + '</a></p><p><strong>Email:</strong> <a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a></p><p><strong>Office hours:</strong> ' + esc(S.officeHours) + '</p>' + (S.whatsapp ? '<p><a class="btn alt" href="https://wa.me/' + esc(S.whatsapp) + '">Chat on WhatsApp</a></p>' : '') + '</div><p class="copy">&copy; ' + new Date().getFullYear() + ' ' + esc(S.name) + '</p>';

  var home = $('#home');
  if (home) {
    $('#motto').textContent = S.motto + ' ' + S.about;
    if (!S.announcements || !S.announcements.length) { var ns = $('#newsSection'); if (ns) ns.remove(); } else $('#news').innerHTML = S.announcements.map(function (a) { return '<article class="box"><h3>' + esc(a.title) + '</h3><small>' + esc(a.date) + '</small><p>' + esc(a.body) + '</p></article>'; }).join('');
    $('#levels').innerHTML = S.levels.map(function (l) { return '<div class="box"><h3>' + esc(l.name) + '</h3><p>' + esc(l.detail) + '</p></div>'; }).join('');
  }
  var fees = $('#fees');
  if (fees) {
    $('#term').textContent = S.term; $('#cur').textContent = S.currency;
    var sel = $('#feeClass'), sch = S.feeSchedule || [];
    sel.innerHTML = sch.map(function (k, i) { return '<option value="' + i + '">' + esc(k.class) + '</option>'; }).join('');
    var money = function (n) { return typeof n === 'number' ? n.toLocaleString('en-NG') : esc(n); };
    var draw = function () {
      var k = sch[sel.value]; if (!k) return;
      $('#feeCap').textContent = k.class + ' fees';
      fees.innerHTML = k.items.map(function (f) { return '<tr><td>' + esc(f.item) + '</td><td>' + money(f.amount) + '</td><td>' + esc(f.note) + '</td></tr>'; }).join('');
      var nums = k.items.every(function (f) { return typeof f.amount === 'number'; });
      $('#feeTotal').textContent = k.total != null ? k.total.toLocaleString('en-NG') : nums ? k.items.reduce(function (s, f) { return s + f.amount; }, 0).toLocaleString('en-NG') : '-';
    };
    sel.addEventListener('change', draw); draw();
  }
  var form = $('#proof-form');
  if (!form) return;
  var P = S.payment;
  var drawSteps = function (l) {
    var list = l === 'ha' && P.instructionsHa ? P.instructionsHa : P.instructions, st = $('#steps');
    st.lang = l === 'ha' ? 'ha' : 'en';
    st.innerHTML = list.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('');
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === l); });
  };
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { drawSteps(b.dataset.l); }); });
  drawSteps('en');
  $('#bank').innerHTML = P.accountGroups.map(function (g) { return '<h3>' + esc(g.title) + '</h3><p>' + g.lines.map(esc).join('<br>') + '</p>'; }).join('');
  if (P.onlineUrl) $('#online').innerHTML = '<p>Or pay online through ' + esc(P.onlineProvider) + '. Card details are entered only on the provider\'s page, never on this site.</p><p><a class="btn alt" rel="noopener" href="' + esc(P.onlineUrl) + '">Pay online</a></p>';
  $('#item').innerHTML = S.payFor.map(function (f) { return '<option>' + esc(f) + '</option>'; }).join('');
  $('#currency').innerHTML = S.currencies.map(function (c) { return '<option value="' + esc(c.symbol) + '"' + (c.symbol === S.currency ? ' selected' : '') + '>' + esc(c.label) + '</option>'; }).join('');

  var msg = $('#msg');
  var show = function (html, cls) { msg.className = cls; msg.innerHTML = html; msg.focus(); };

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.website.value) return;                       // bot trap
    var tx = form.txref.value.trim();
    var ref = 'FG-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.random().toString(16).slice(2, 8).toUpperCase();
    var d = new FormData(form); d.delete('website'); d.append('reference', ref); d.append('_subject', 'Payment proof ' + ref + ': ' + form.student.value + ' (' + form.klass.value + ')');
    if (S.formAccessKey) d.append('access_key', S.formAccessKey);
    var text = 'Payment proof ' + ref + '\nChild: ' + form.student.value + '\nClass: ' + form.klass.value + '\nParent: ' + form.parent.value + '\nFor: ' + form.item.value + '\nAmount: ' + form.currency.value + ' ' + form.amount.value + '\nDate paid: ' + form.paidOn.value + '\nTransaction ref: ' + (tx || 'none');
    var wa = S.whatsapp ? '<p><a class="btn alt" href="https://wa.me/' + esc(S.whatsapp) + '?text=' + encodeURIComponent(text) + '">Also send on WhatsApp</a></p>' : '';
    var waRcpt = S.whatsapp ? '<p><a class="btn alt" href="https://wa.me/' + esc(S.whatsapp) + '?text=' + encodeURIComponent('Receipt for payment ' + ref + '\nChild: ' + form.student.value + '\nClass: ' + form.klass.value + '\n(I am attaching my receipt photo)') + '">Send receipt photo on WhatsApp</a></p>' : '<p>Please send your receipt photo to the school.</p>';
    if (!S.formEndpoint) return show('This form is not connected yet. Please send your proof by WhatsApp instead.' + wa, 'err');
    var b = form.querySelector('button'); b.disabled = true; b.textContent = 'Sending...';
    fetch(S.formEndpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } }).then(function (res) {
      if (!res.ok) return res.json().catch(function () { return {}; }).then(function (j) { var m = (j.errors && j.errors.map(function (e) { return e.message; }).join('; ')) || j.error || ''; var e = new Error(m || ('status ' + res.status)); e.detail = (m ? m + ' ' : '') + '(code ' + res.status + ')'; throw e; });
      form.reset(); form.hidden = true;
      show('<h2>Details received. One more step</h2><p>Your reference number:</p><p class="ref">' + ref + '</p><p><strong>Now send a photo of your receipt to the school on WhatsApp</strong> and quote this number. Your payment will not be reviewed until the school receives the receipt, and it is not confirmed until the school tells you.</p>' + waRcpt, 'ok');
    }).catch(function (err) {
      show('Sorry, it could not be sent. Check your connection and try again, or send it by WhatsApp.' + (err && err.detail ? '<br><small>Reason from the form service: ' + esc(err.detail) + '</small>' : '') + wa, 'err');
    }).then(function () { b.disabled = false; b.textContent = 'Submit proof for review'; });
  });
})();
