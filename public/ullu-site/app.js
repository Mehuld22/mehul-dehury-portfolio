/* Premium Ullu, the working prototype: links, the bag, product options, checkout, sign in and the quiz.
   Everything is kept in this browser (localStorage); nothing is sent anywhere and nothing can be bought. */
(function () {
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index'
  const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem('ullu:' + k)) ?? d } catch { return d } },
    set: (k, v) => localStorage.setItem('ullu:' + k, JSON.stringify(v)),
  }

  /* ---------- the catalogue (figures from the 2026 screens) ---------- */
  const P = {
    relief: { name: 'CBD Relief Oil', img: 'p-relief.jpg', oil: true, needs: ['sleep', 'pain & recovery'], thcFree: false,
      sizes: [['10 ml · 250 mg', 599], ['30 ml · 500 mg', 1499], ['30 ml · 1000 mg', 2399]], def: 1 },
    everyday: { name: 'Everyday Oil', img: 'p-everyday.jpg', oil: true, needs: ['stress & mood', 'first-timer friendly'], thcFree: true,
      sizes: [['30 ml · 250 mg', 999]], def: 0 },
    choc: { name: 'CBD Chocolate', img: 'p-choc.jpg', spec: '70% cacao · 10 mg per square', price: 449, needs: ['stress & mood', 'first-timer friendly'], thcFree: true },
    cupcake: { name: 'CBD Cupcakes', img: 'p-cupcake.jpg', spec: 'Box of 2 · 15 mg each', price: 599, needs: ['first-timer friendly'], thcFree: true },
    caps: { name: 'CBD Capsules', img: 'p-caps.jpg', spec: '30 capsules · 25 mg', price: 1199, needs: ['pain & recovery'], thcFree: false },
    calm: { name: 'Calm Chocolate', img: 'p-calm.jpg', spec: 'Milk · 5 mg per square', price: 549, needs: ['sleep', 'stress & mood', 'first-timer friendly'], thcFree: true },
  }

  /* ---------- age gate: once per browser ---------- */
  if (page !== 'agegate' && !store.get('18', false)) {
    location.replace('agegate.html?next=' + encodeURIComponent(page + '.html' + location.search))
    return
  }

  /* ---------- the bag ---------- */
  const bag = () => store.get('bag', [])
  const saveBag = (b) => { store.set('bag', b); badge() }
  const lineKey = (l) => [l.id, l.size ?? '', l.sub ? 's' : ''].join('|')
  function add(id, opts = {}) {
    const p = P[id]
    const size = p.oil ? opts.size ?? p.def : null
    const unit = p.oil ? p.sizes[size][1] : p.price
    const line = { id, size, sub: !!opts.sub, qty: opts.qty || 1, unit }
    const b = bag()
    const same = b.find((l) => lineKey(l) === lineKey(line))
    if (same) same.qty += line.qty
    else b.push(line)
    saveBag(b)
    toast(`${p.name} added to your bag`)
  }
  const linePrice = (l) => l.unit * l.qty * (l.sub ? 0.9 : 1)
  function totals(b = bag()) {
    const sub = b.reduce((t, l) => t + l.unit * l.qty, 0)
    const save = b.reduce((t, l) => t + (l.sub ? l.unit * l.qty * 0.1 : 0), 0)
    const del = sub - save >= 999 || !b.length ? 0 : 99
    const total = sub - save + del
    return { sub, save, del, total, gst: total - total / 1.18, n: b.reduce((t, l) => t + l.qty, 0) }
  }
  const lineSpec = (l) => {
    const p = P[l.id]
    return (p.oil ? p.sizes[l.size][0] : p.spec) + (l.sub ? ' · subscription' : '')
  }
  function badge() { $$('.bag i').forEach((i) => (i.textContent = totals().n)) }

  function toast(msg) {
    let t = $('#ullu-toast')
    if (!t) {
      t = document.createElement('div')
      t.id = 'ullu-toast'
      t.style.cssText = 'position:fixed;left:50%;bottom:32px;transform:translate(-50%,20px);opacity:0;transition:.35s;z-index:99;background:var(--ink);color:#fff;border-radius:999px;padding:14px 14px 14px 22px;font-size:14px;display:flex;gap:18px;align-items:center;box-shadow:0 18px 40px rgba(0,0,0,.25)'
      document.body.appendChild(t)
    }
    t.innerHTML = `<span>${msg}</span><a href="cart.html" style="background:#fff;color:var(--ink);border-radius:999px;padding:8px 14px;font-size:12.5px;text-decoration:none">View bag →</a>`
    requestAnimationFrame(() => { t.style.opacity = 1; t.style.transform = 'translate(-50%,0)' })
    clearTimeout(t._h)
    t._h = setTimeout(() => { t.style.opacity = 0; t.style.transform = 'translate(-50%,20px)' }, 2600)
  }

  /* ---------- links: anything whose words say where it goes ---------- */
  const go = (el, href) => {
    el.style.cursor = 'pointer'
    el.addEventListener('click', (e) => { e.preventDefault(); location.href = href })
  }
  const text = (el) => el.textContent.replace(/\s+/g, ' ').trim().toLowerCase()
  const routes = [
    [/^the range$|shop the range|see all 46|browse bestsellers|keep shopping|see the range|^oils & drops$|^edibles$|^tablets$|^topicals$|^hemp foods$/, 'shop.html'],
    [/60-second quiz|^dosage guide$/, 'quiz.html'],
    [/^hemp 101$|read hemp 101/, 'learn.html'],
    [/^is it legal\?|^faq$/, 'legal.html'],
    [/^our story$/, 'about.html'],
    [/^lab reports$/, 'product.html#lab'],
    [/^track order$|^view order$/, 'confirmed.html'],
    [/^sign out$/, 'index.html'],
  ]
  $$('a, .btn, .chip, .u, .nav a').forEach((el) => {
    if (el.id || el.closest('#chips, #qopts, #sizes, #qty, #vars')) return
    const t = text(el)
    for (const [re, href] of routes) if (re.test(t)) { go(el, href); break }
  })
  // footer columns: each line is its own link
  $$('.foot .cols div').forEach((col) => {
    if (!col.querySelector('b')) return
    col.innerHTML = col.innerHTML.replace(/(<\/b>|<br>)([^<]+)/g, (m, a, w) => `${a}<a class="fl">${w}</a>`)
  })
  $$('.foot .fl').forEach((a) => {
    a.style.cssText = 'color:inherit;cursor:pointer;text-decoration:none'
    const t = text(a)
    for (const [re, href] of routes) if (re.test(t)) { go(a, href); return }
    go(a, t.includes('shipping') || t.includes('returns') || t.includes('contact') ? 'legal.html' : 'learn.html')
  })
  $$('.brand').forEach((b) => go(b, 'index.html'))
  $$('.bag').forEach((b) => go(b, 'cart.html'))
  $$('.nav .dot').forEach((d) => { d.title = 'Your account'; go(d, store.get('user', false) ? 'account.html' : 'signin.html') })
  badge()

  /* ---------- product tiles ---------- */
  $$('.tile').forEach((t) => {
    const id = t.dataset.p
    const p = P[id]
    if (!p) return
    t.style.cursor = 'pointer'
    const img = $('.tile-img', t)
    const btn = document.createElement('span')
    btn.textContent = p.oil ? 'View oil →' : '+ Add to bag'
    btn.style.cssText = 'position:absolute;right:14px;bottom:14px;background:var(--ink);color:#fff;border-radius:999px;padding:10px 16px;font-size:12.5px;opacity:0;transform:translateY(6px);transition:.25s'
    img.appendChild(btn)
    const ph = $('img', img)
    ph.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1)'
    t.addEventListener('mouseenter', () => { btn.style.opacity = 1; btn.style.transform = 'none'; ph.style.transform = 'scale(1.04)' })
    t.addEventListener('mouseleave', () => { btn.style.opacity = 0; btn.style.transform = 'translateY(6px)'; ph.style.transform = '' })
    t.addEventListener('click', () => (p.oil ? (location.href = 'product.html?p=' + id) : add(id)))
  })
  $$('[data-need]').forEach((c) => {
    const need = c.dataset.need.replace('&amp;', '&')
    const map = { sleep: 'sleep', stress: 'stress & mood', pain: 'pain & recovery', fitness: 'fitness & nutrition' }
    go(c, 'shop.html?need=' + encodeURIComponent(map[need] || need))
  })

  /* ---------- shop filters ---------- */
  if ($('#chips')) {
    const chips = $$('#chips .chip')
    const empty = document.createElement('p')
    empty.className = 'mute'
    empty.style.cssText = 'display:none;margin-top:48px;font-size:15px'
    empty.innerHTML = 'Nothing in this view yet — hemp seed foods are on their way. <a class="u" style="color:var(--ink);cursor:pointer">Show everything</a>'
    $('#grid').after(empty)
    const apply = (f) => {
      chips.forEach((c) => c.classList.toggle('on', text(c) === f))
      let shown = 0
      $$('#grid .tile').forEach((t) => {
        const p = P[t.dataset.p]
        const ok = f === 'all' || (f === 'thc-free' ? p.thcFree : p.needs.includes(f))
        t.style.display = ok ? '' : 'none'
        shown += ok
      })
      empty.style.display = shown ? 'none' : 'block'
      const note = [...$$('main p')].find((x) => /showing \d+ of/i.test(x.textContent))
      if (note) note.firstChild.textContent = `Showing ${shown} of 46 \u00a0 `
    }
    chips.forEach((c) => { c.style.cursor = 'pointer'; c.addEventListener('click', () => apply(text(c))) })
    $('a', empty).addEventListener('click', () => apply('all'))
    const need = new URLSearchParams(location.search).get('need')
    if (need) apply(need)
  }

  /* ---------- product page ---------- */
  if (page === 'product') {
    const id = new URLSearchParams(location.search).get('p') === 'everyday' ? 'everyday' : 'relief'
    const p = P[id]
    let size = p.def, sub = true, qty = 1
    if (id === 'everyday') {
      document.title = 'Everyday Oil — Premium Ullu'
      $('#pgiant').innerHTML = 'Everyday <em>oil</em>'
      $('#pgiant').style.fontSize = '200px'
      $('#pbadge').textContent = 'New'
      $('#pnum').textContent = '02'
      $('#pkick').textContent = 'Broad spectrum · THC-free'
      $('#pname').textContent = 'Everyday Oil'
      $('#prate').textContent = '4.5'
      $('#previews').textContent = '· 206 reviews'
      $('#pdesc').textContent = 'A broad-spectrum oil: 250 mg of CBD in 30 ml, with no THC at all.'
      $('#sizes').innerHTML = '<span class="on">30 ml · 250 mg</span>'
      $('#lab').style.display = 'none'
      $('#nname').innerHTML = 'Relief <em>oil</em>'
      $('#nspec').innerHTML = 'Full spectrum · 500 mg · 30 ml · THC &lt; 0.3% &nbsp;—&nbsp; ₹1,499'
      $('#nlink').textContent = 'See Relief Oil →'
    }
    go($('#nlink'), 'product.html?p=' + (id === 'relief' ? 'everyday' : 'relief'))
    $$('#vars [data-var]').forEach((v) => {
      const k = v.dataset.var
      const on = k === id
      v.style.fontWeight = on ? '600' : ''
      v.style.color = on ? 'var(--ink)' : 'var(--mute)'
      v.firstElementChild.style.outline = on ? '1.5px solid var(--ink)' : 'none'
      v.addEventListener('click', () => (k === 'capsules' ? add('caps') : (location.href = 'product.html?p=' + k)))
    })
    const radio = $('#subbox span')
    const draw = () => {
      const unit = p.sizes[size][1]
      const each = unit * (sub ? 0.9 : 1)
      $$('#sizes span').forEach((s, i) => s.classList.toggle('on', i === size))
      $('#subprice').textContent = inr(unit * 0.9)
      radio.firstElementChild.style.opacity = sub ? 1 : 0
      $('#subbox').style.background = sub ? '#e7ede8' : 'transparent'
      $('#subbox').style.borderColor = sub ? 'var(--forest)' : 'var(--line)'
      $$('#qty span')[1].textContent = qty
      $('#addprice').textContent = inr(each * qty)
    }
    $$('#sizes span').forEach((s, i) => { s.style.cursor = 'pointer'; s.addEventListener('click', () => { size = i; draw() }) })
    $('#subbox').addEventListener('click', () => { sub = !sub; draw() })
    const [minus, , plus] = $$('#qty span')
    minus.style.cursor = plus.style.cursor = 'pointer'
    minus.addEventListener('click', () => { qty = Math.max(1, qty - 1); draw() })
    plus.addEventListener('click', () => { qty = Math.min(9, qty + 1); draw() })
    $('#add').style.cursor = 'pointer'
    $('#add').addEventListener('click', () => {
      add(id, { size, sub, qty })
      const t = $('#ptilt')
      t.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-26px)' }, { transform: 'translateY(0)' }], { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' })
    })
    // drag (or just move) to tilt
    const stage = $('#ptilt').parentElement
    stage.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
      $('#ptilt').style.transform = `perspective(900px) rotateY(${x * 22}deg) rotateX(${-y * 14}deg)`
    })
    stage.addEventListener('mouseleave', () => ($('#ptilt').style.transform = ''))
    draw()
  }

  /* ---------- bag page ---------- */
  function rowHTML(l, i) {
    const p = P[l.id]
    return `<div class="rule" style="display:grid;grid-template-columns:96px 1fr auto auto;gap:22px;align-items:center;padding:22px 0">
<img src="img/${p.img}" style="width:96px;height:66px;object-fit:cover;border-radius:4px"><div><p class="serif" style="font-size:26px">${p.name}</p><p class="mute" style="font-size:13px;margin-top:4px">${lineSpec(l)}</p>${p.oil ? `<span class="chip" data-sub="${i}" style="margin-top:10px;height:28px;font-size:11.5px;cursor:pointer;${l.sub ? 'background:var(--ink);color:#fff;border-color:var(--ink)' : ''}">↻ Subscribe &amp; save 10% · every 30 days</span>` : ''}</div>
<div class="seg"><span data-dec="${i}" style="cursor:pointer;padding:10px 14px">−</span><span style="padding:10px 14px">${l.qty}</span><span data-inc="${i}" style="cursor:pointer;padding:10px 14px">+</span></div>
<div style="text-align:right;min-width:110px"><p class="serif" style="font-size:24px">${inr(linePrice(l))}</p><p class="u mute" data-rm="${i}" style="font-size:12px;margin-top:6px;cursor:pointer">Remove</p></div></div>`
  }
  if (page === 'cart') {
    const draw = () => {
      const b = bag()
      if (!b.length) return location.replace('empty.html')
      const t = totals(b)
      $('#rows').innerHTML = b.map(rowHTML).join('') + '<div class="rule"></div>'
      $('#count').textContent = `${t.n} item${t.n === 1 ? '' : 's'}`
      $('#sub').textContent = inr(t.sub)
      $('#save').textContent = t.save ? '− ' + inr(t.save) : '—'
      $('#del').textContent = t.del ? inr(t.del) : 'Free'
      $('#gst').textContent = inr(t.gst)
      $('#total').textContent = inr(t.total)
      const left = 999 - (t.sub - t.save)
      $('#freemsg').innerHTML = left > 0 ? `You’re <b style="font-weight:600">${inr(left)}</b> away from free delivery.` : 'You’ve unlocked <b style="font-weight:600">free delivery</b>. Every pack ships in plain packaging.'
      $('#bar').style.right = Math.max(0, Math.min(100, (left / 999) * 100)) + '%'
      $$('[data-inc]').forEach((x) => x.addEventListener('click', () => { const b = bag(); b[x.dataset.inc].qty = Math.min(9, b[x.dataset.inc].qty + 1); saveBag(b); draw() }))
      $$('[data-dec]').forEach((x) => x.addEventListener('click', () => { const b = bag(); const l = b[x.dataset.dec]; l.qty > 1 ? l.qty-- : b.splice(x.dataset.dec, 1); saveBag(b); draw() }))
      $$('[data-rm]').forEach((x) => x.addEventListener('click', () => { const b = bag(); b.splice(x.dataset.rm, 1); saveBag(b); draw() }))
      $$('[data-sub]').forEach((x) => x.addEventListener('click', () => { const b = bag(); b[x.dataset.sub].sub = !b[x.dataset.sub].sub; saveBag(b); draw() }))
    }
    // the 18+ box has to be ticked before checkout
    const box = [...$$('main p')].find((p) => /confirm i am 18/i.test(p.textContent))
    let ok = true
    const tick = box.firstElementChild
    box.style.cursor = 'pointer'
    box.addEventListener('click', () => {
      ok = !ok
      tick.style.background = ok ? 'var(--forest)' : 'transparent'
      tick.style.border = ok ? '0' : '1.5px solid var(--ink)'
      tick.textContent = ok ? '✓' : ''
      $('#go').style.opacity = ok ? 1 : 0.4
    })
    $('#go').style.cursor = 'pointer'
    $('#go').addEventListener('click', () => (ok ? (location.href = 'checkout.html') : toast('Please confirm you’re 18 or older')))
    draw()
  }

  /* ---------- checkout ---------- */
  function itemsHTML(b, withPrice) {
    return b.map((l) => {
      const p = P[l.id]
      return `<div class="${withPrice ? '' : 'rule'}" style="display:grid;grid-template-columns:64px 1fr auto;gap:16px;align-items:center;${withPrice ? 'margin-top:18px' : 'padding:14px 0'}"><img src="img/${p.img}" style="width:64px;height:46px;object-fit:cover;border-radius:3px"><span style="font-size:14px"><b style="font-weight:600">${p.name}</b><br><span class="mute">${l.qty} × ${lineSpec(l)}</span></span>${withPrice ? `<span style="font-size:14px">${inr(linePrice(l))}</span>` : '<span class="u" style="font-size:12px">COA</span>'}</div>`
    }).join('')
  }
  if (page === 'checkout') {
    const b = bag()
    if (!b.length) return location.replace('empty.html')
    const t = totals(b)
    $('#items').innerHTML = itemsHTML(b, true)
    $('#sub').textContent = inr(t.sub)
    $('#save').textContent = t.save ? '− ' + inr(t.save) : '—'
    $('#del').textContent = t.del ? inr(t.del) : 'Free'
    $('#total').textContent = inr(t.total)
    $('#pay').textContent = 'Pay ' + inr(t.total)
    // payment options: the open card moves to whichever row is picked
    const upi = $('#pay').closest('div[style*="border:1.5px solid var(--forest)"]')
    const rows = $$('main .rule').filter((r) => /credit or debit|netbanking|cash on delivery/i.test(r.textContent))
    rows.forEach((r) => {
      r.style.cursor = 'pointer'
      r.addEventListener('click', () => {
        rows.forEach((x) => { x.firstElementChild.style.background = ''; x.firstElementChild.style.borderColor = 'var(--line)' })
        r.firstElementChild.style.background = 'var(--forest)'
        r.firstElementChild.style.borderColor = 'var(--forest)'
        upi.style.opacity = 0.5
        const cod = /cash/i.test(r.textContent)
        $('#pay').textContent = cod ? 'Place order · ' + inr(t.total + 49) : 'Pay ' + inr(t.total)
        upi.querySelector('span[style*="flex:1"]').innerHTML = cod ? 'Pay the courier in cash or UPI when it arrives' : 'Card and netbanking open the secure gateway (not in this prototype)'
      })
    })
    upi.style.cursor = 'pointer'
    upi.addEventListener('click', (e) => { if (e.target.id !== 'pay') { upi.style.opacity = 1; rows.forEach((x) => { x.firstElementChild.style.background = ''; x.firstElementChild.style.borderColor = 'var(--line)' }) } })
    $('#pay').style.cursor = 'pointer'
    $('#pay').addEventListener('click', (e) => {
      e.stopPropagation()
      store.set('order', { no: 'UL-' + (48000 + Math.floor(Math.random() * 999)), items: b, total: t.total })
      saveBag([])
      location.href = 'confirmed.html'
    })
  }

  /* ---------- order confirmed ---------- */
  if (page === 'confirmed') {
    const o = store.get('order', null)
    if (o) {
      $('#ono').textContent = '#' + o.no
      $('#items').innerHTML = itemsHTML(o.items, false)
    }
    const rem = [...$$('.btn')].find((x) => /dose reminders/i.test(x.textContent))
    if (rem) { rem.style.cursor = 'pointer'; rem.addEventListener('click', () => { rem.textContent = '✓ Reminders on · day 1, 4 and 7'; }) }
  }

  /* ---------- empty bag: make sure it really is empty ---------- */
  if (page === 'empty' && bag().length) location.replace('cart.html')

  /* ---------- sign in / account ---------- */
  if (page === 'signin') {
    const enter = () => { store.set('user', true); location.href = 'account.html' }
    $('#verify').style.cursor = 'pointer'
    $('#verify').addEventListener('click', enter)
    const g = [...$$('.btn')].find((x) => /google/i.test(x.textContent))
    if (g) { g.style.cursor = 'pointer'; g.addEventListener('click', enter) }
  }
  if (page === 'account') {
    $$('p').filter((p) => /^sign out$/i.test(text(p))).forEach((p) => { p.addEventListener('click', () => store.set('user', false)); go(p, 'index.html') })
    $$('.btn').forEach((x) => {
      const t = text(x)
      if (t === 'track') go(x, 'confirmed.html')
      if (t.includes('reorder')) { x.style.cursor = 'pointer'; x.addEventListener('click', () => add('relief', { size: 1, sub: true })) }
      if (t === 'skip') { x.style.cursor = 'pointer'; x.addEventListener('click', () => { x.textContent = 'Skipped'; toast('Your 7 Jan refill is skipped — next one 6 Feb') }) }
    })
    $$('.chip').forEach((c) => {
      c.style.cursor = 'pointer'
      c.addEventListener('click', () => {
        $$('.chip').forEach((x) => x.classList.toggle('on', x === c))
        const f = text(c)
        $$('main .rule').filter((r) => /#UL-/.test(r.textContent)).forEach((r) => {
          const s = /in transit/i.test(r.textContent) ? 'in transit' : 'delivered'
          r.style.display = f === 'all' || f === s ? '' : 'none'
        })
      })
    })
  }

  /* ---------- age gate ---------- */
  if (page === 'agegate') {
    const next = new URLSearchParams(location.search).get('next') || 'index.html'
    const [no, yes] = $$('.btn')
    yes.style.cursor = no.style.cursor = 'pointer'
    yes.addEventListener('click', () => { store.set('18', true); location.href = next })
    no.addEventListener('click', () => { no.closest('div').nextElementSibling.textContent = 'Sorry — Premium Ullu is only for adults. Come back when you’re 18.' })
  }

  /* ---------- legal: questions open and close ---------- */
  $$('.faq').forEach((f) => {
    const head = f.firstElementChild
    head.style.cursor = 'pointer'
    head.addEventListener('click', () => {
      const open = f.classList.toggle('open')
      head.lastElementChild.textContent = open ? '−' : '+'
      f.querySelector('p').style.display = open ? '' : 'none'
    })
  })

  /* ---------- hemp 101: the chips jump to their section ---------- */
  if (page === 'learn') {
    const to = { 'one plant, two crops': 'side', 'side by side': 'side', 'myths, checked': 'myths', 'where to start': 'start' }
    $$('.chip').forEach((c) => { const id = to[text(c)]; if (id) { c.style.cursor = 'pointer'; c.addEventListener('click', () => document.getElementById(id).scrollIntoView({ behavior: 'smooth' })) } })
  }

  /* ---------- the 60-second quiz ---------- */
  if (page === 'quiz') {
    const Q = [
      ['What brings<br>you <em style="color:var(--forest)">here?</em>', [['Sleep', 'Falling or staying asleep'], ['Stress & mood', 'Everyday calm'], ['Pain & recovery', 'Joints and muscles'], ['Just curious', 'New to hemp and CBD']]],
      ['Have you tried<br><em style="color:var(--forest)">CBD before?</em>', [['Never', 'This would be my first time'], ['A few times', 'Still finding what works'], ['Regularly', 'I know my dose'], ['Not sure', 'Maybe, in something']]],
      ['How would you<br>like to <em style="color:var(--forest)">take it?</em>', [['Drops', 'Under the tongue'], ['Something to eat', 'Chocolate or a bake'], ['A capsule', 'Nothing to measure'], ['No preference', 'Whatever works best']]],
      ['Are you ever<br><em style="color:var(--forest)">drug-tested?</em>', [['Yes', 'At work or for sport'], ['No', 'Never'], ['Not sure', 'It could happen']]],
    ]
    const a = []
    const draw = (i) => {
      $('#qstep').textContent = `The 60-second quiz · question ${i + 1} of 4`
      $$('#qbar span').forEach((s, k) => (s.style.background = k <= i ? 'var(--forest)' : 'var(--line)'))
      $('#qtext').innerHTML = Q[i][0]
      $('#qopts').innerHTML = Q[i][1].map(([t, d]) => `<div class="card opt" style="padding:26px 24px;cursor:pointer;transition:.2s"><p class="serif" style="font-size:32px">${t}</p><p class="mute" style="font-size:13px;margin-top:6px">${d}</p></div>`).join('')
      $$('#qopts .opt').forEach((o, k) => {
        o.addEventListener('mouseenter', () => (o.style.borderColor = 'var(--ink)'))
        o.addEventListener('mouseleave', () => (o.style.borderColor = ''))
        o.addEventListener('click', () => { a[i] = k; i < 3 ? draw(i + 1) : result() })
      })
      $('#qnote').innerHTML = i ? '<a class="u" style="color:var(--ink);cursor:pointer" id="qback">← Back</a>' : 'Four questions, one recommendation, a starting dose. General guidance, not medical advice.'
      if (i) $('#qback').addEventListener('click', () => draw(i - 1))
    }
    const result = () => {
      const [need, tried, form, tested] = a
      const thcFree = tested !== 1
      let id
      if (form === 1) id = need === 0 ? 'calm' : 'choc'
      else if (form === 2) id = thcFree ? 'everyday' : 'caps'
      else if (need === 2 && !thcFree) id = 'relief'
      else if (need === 0 && !thcFree) id = 'relief'
      else id = 'everyday'
      const p = P[id]
      const dose = p.oil ? (tried === 2 ? '7 drops' : '5 drops') : id === 'caps' ? '1 capsule' : id === 'cupcake' ? 'half a cupcake' : '1 square'
      const price = p.oil ? p.sizes[p.def][1] : p.price
      $$('#qbar span').forEach((s) => (s.style.background = 'var(--forest)'))
      $('#qstep').textContent = 'Your result'
      $('#qtext').innerHTML = `Start with<br><em style="color:var(--forest)">${p.name}.</em>`
      $('#qopts').style.display = 'block'
      $('#qopts').innerHTML = `<div class="card" style="display:grid;grid-template-columns:180px 1fr;gap:26px;padding:20px;align-items:center"><img src="img/${p.img}" style="width:180px;height:124px;object-fit:cover;border-radius:4px"><div><p class="caps mute">Your starting dose</p><p class="serif" style="font-size:44px;line-height:1;margin-top:8px">${dose} <em style="font-size:22px" class="mute">a day</em></p><p class="mute" style="font-size:13.5px;margin-top:8px">${p.oil ? 'Up by two drops every three days, until it works for you.' : 'Once a day, with food, for the first week.'}${thcFree ? ' THC-free, so safe if you’re tested.' : ''}</p></div></div>
<div style="display:flex;gap:10px;margin-top:16px"><a class="btn" id="qadd" style="flex:1;cursor:pointer">Add to bag <span>${inr(price)}</span></a>${p.oil ? `<a class="btn ghost" href="product.html?p=${id}" style="text-decoration:none">See the oil →</a>` : ''}</div>`
      $('#qadd').addEventListener('click', () => add(id))
      $('#qnote').innerHTML = '<a class="u" style="color:var(--ink);cursor:pointer" id="qagain">Take it again</a> &nbsp;·&nbsp; General guidance, not medical advice.'
      $('#qagain').addEventListener('click', () => { a.length = 0; $('#qopts').style.display = 'grid'; draw(0) })
    }
    draw(0)
  }
})()
