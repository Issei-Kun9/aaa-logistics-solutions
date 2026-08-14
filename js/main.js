/* ============================================================
   AAA LOGISTICS SOLUTIONS — shared behaviours
   Header, drawer, reveals, counters, carousel, accordions, scrollspy
   ============================================================ */
(function () {
  'use strict'

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var header = document.getElementById('siteHeader')
  var body = document.body

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year')
  if (yearEl) yearEl.textContent = String(new Date().getFullYear())

  /* ---------- Header scroll state ---------- */
  function onScroll() {
    if (window.scrollY > 80) {
      header.classList.add('is-scrolled')
      body.classList.add('is-scrolled')
    } else {
      header.classList.remove('is-scrolled')
      body.classList.remove('is-scrolled')
    }
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  /* ---------- Mobile drawer ---------- */
  var toggle = document.getElementById('navToggle')
  var drawer = document.getElementById('mobileDrawer')
  if (toggle && drawer) {
    toggle.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open')
      toggle.setAttribute('aria-expanded', String(open))
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
      body.style.overflow = open ? 'hidden' : ''
      var links = drawer.querySelectorAll('nav a')
      for (var i = 0; i < links.length; i++) {
        links[i].style.transitionDelay = open ? 40 * i + 'ms' : '0ms'
      }
    })
    drawer.querySelectorAll('nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('is-open')
        toggle.setAttribute('aria-expanded', 'false')
        body.style.overflow = ''
      })
    })
  }

  /* ---------- Current nav highlight ---------- */
  var navLinks = document.querySelectorAll('.site-nav a')
  if (navLinks.length) {
    var here = window.location.pathname.split('/').pop() || 'index.html'
    navLinks.forEach(function (a) {
      var target = a.getAttribute('href')
      if (target === here || (here === '' && target === 'index.html')) {
        a.classList.add('is-current')
      }
    })
  }

  /* ---------- Scroll reveals ---------- */
  var revealEls = document.querySelectorAll('.reveal')
  if (revealEls.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          io.unobserve(entry.target)
        }
      })
    }, { threshold: 0.15 })
    revealEls.forEach(function (el) { io.observe(el) })
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible') })
  }

  /* ---------- Stat counters ---------- */
  var counters = document.querySelectorAll('[data-count]')
  if (counters.length && 'IntersectionObserver' in window && !reduced) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return
        cio.unobserve(entry.target)
        var el = entry.target
        var target = parseFloat(el.getAttribute('data-count'))
        var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10)
        var duration = 1200
        var start = null
        function fmt(v) { return v.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',') }
        function step(ts) {
          if (!start) start = ts
          var p = Math.min((ts - start) / duration, 1)
          var eased = 1 - Math.pow(1 - p, 4)
          el.textContent = fmt(target * eased)
          if (p < 1) requestAnimationFrame(step)
          else el.textContent = fmt(target)
        }
        requestAnimationFrame(step)
      })
    }, { threshold: 0.4 })
    counters.forEach(function (c) { cio.observe(c) })
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute('data-final') || c.getAttribute('data-count') })
  }

  /* ---------- Timeline draw ---------- */
  var timeline = document.querySelector('.timeline')
  if (timeline && 'IntersectionObserver' in window) {
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          timeline.classList.add('is-drawn')
          tio.unobserve(timeline)
        }
      })
    }, { threshold: 0.3 })
    tio.observe(timeline)
  } else if (timeline) {
    timeline.classList.add('is-drawn')
  }

  /* ---------- Manifest card "live" trigger ---------- */
  var manifests = document.querySelectorAll('.manifest-card[data-live]')
  if (manifests.length && 'IntersectionObserver' in window) {
    var mio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-live')
          mio.unobserve(entry.target)
        }
      })
    }, { threshold: 0.3 })
    manifests.forEach(function (m) { mio.observe(m) })
  } else {
    manifests.forEach(function (m) { m.classList.add('is-live') })
  }

  /* ---------- Industry chips (single-open accordion) ---------- */
  var chips = document.querySelectorAll('.chip')
  chips.forEach(function (chip) {
    chip.setAttribute('role', 'button')
    chip.setAttribute('tabindex', '0')
    chip.setAttribute('aria-expanded', 'false')
    chip.addEventListener('click', function () {
      var open = chip.classList.contains('is-open')
      chips.forEach(function (c) { c.classList.remove('is-open'); c.setAttribute('aria-expanded', 'false') })
      if (!open) { chip.classList.add('is-open'); chip.setAttribute('aria-expanded', 'true') }
    })
    chip.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chip.click() }
    })
  })

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item')
      var panel = item.querySelector('.faq-a')
      var open = item.classList.contains('is-open')
      item.classList.toggle('is-open')
      panel.style.maxHeight = open ? '0px' : panel.scrollHeight + 'px'
      btn.setAttribute('aria-expanded', String(!open))
    })
  })

  /* ---------- Testimonial carousel ---------- */
  var carousel = document.getElementById('tstCarousel')
  if (carousel) {
    var track = carousel.querySelector('.tst-track')
    var slides = carousel.querySelectorAll('.tst-slide')
    var dotsWrap = carousel.querySelector('.tst-dots')
    var prev = carousel.querySelector('[data-tst="prev"]')
    var next = carousel.querySelector('[data-tst="next"]')
    var index = 0
    var timer = null

    slides.forEach(function (_, i) {
      var dot = document.createElement('button')
      dot.className = 'tst-dot' + (i === 0 ? ' is-active' : '')
      dot.setAttribute('aria-label', 'Testimonial ' + (i + 1))
      dot.addEventListener('click', function () { go(i) })
      dotsWrap.appendChild(dot)
    })
    var dots = dotsWrap.querySelectorAll('.tst-dot')

    function go(i) {
      index = (i + slides.length) % slides.length
      track.style.transform = 'translateX(-' + index * 100 + '%)'
      dots.forEach(function (d, j) { d.classList.toggle('is-active', j === index) })
    }
    function play() { if (!reduced) timer = setInterval(function () { go(index + 1) }, 6000) }
    function stop() { if (timer) clearInterval(timer) }

    prev.addEventListener('click', function () { stop(); go(index - 1); play() })
    next.addEventListener('click', function () { stop(); go(index + 1); play() })
    carousel.addEventListener('mouseenter', stop)
    carousel.addEventListener('mouseleave', play)
    play()
  }

  /* ---------- Services scrollspy ---------- */
  var spyLinks = document.querySelectorAll('.services-subnav a')
  var spySections = []
  spyLinks.forEach(function (a) {
    var id = a.getAttribute('href').replace('#', '')
    var sec = document.getElementById(id)
    if (sec) spySections.push({ link: a, sec: sec })
  })
  if (spySections.length && 'IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          spyLinks.forEach(function (l) { l.classList.remove('is-active') })
          var found = spySections.find(function (s) { return s.sec === entry.target })
          if (found) found.link.classList.add('is-active')
        }
      })
    }, { rootMargin: '-40% 0px -55% 0px' })
    spySections.forEach(function (s) { sio.observe(s.sec) })
  }
})()
