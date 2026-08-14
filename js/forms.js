/* ============================================================
   Forms — quote (validation + success swap), track (lookup),
   contact (basic validation)
   ============================================================ */
(function () {
  'use strict'

  /* ---------- Shared field helpers ---------- */
  function field(container, name) {
    return container.querySelector('[name="' + name + '"]')
  }
  function setError(fieldEl, message) {
    var wrap = fieldEl.closest('.field')
    if (!wrap) return
    var err = wrap.querySelector('.err')
    wrap.classList.toggle('has-error', Boolean(message))
    if (err) err.textContent = message || ''
  }
  function validateField(fieldEl, check) {
    var msg = check(fieldEl)
    setError(fieldEl, msg)
    return !msg
  }

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  var required = function (fieldEl) {
    return fieldEl.value.trim() ? '' : 'This field is required.'
  }
  var phone = function (fieldEl) {
    var v = fieldEl.value.trim().replace(/[^\d]/g, '')
    if (!v) return 'This field is required.'
    if (v.length < 10) return 'Enter a valid 10-digit phone number.'
    return ''
  }
  var email = function (fieldEl) {
    var v = fieldEl.value.trim()
    if (!v) return 'This field is required.'
    if (!emailRe.test(v)) return 'Enter a valid email address.'
    return ''
  }

  function liveValidate(form, checks) {
    Object.keys(checks).forEach(function (name) {
      var el = field(form, name)
      if (!el) return
      el.addEventListener('blur', function () { validateField(el, checks[name]) })
      el.addEventListener('input', function () {
        if (el.closest('.field').classList.contains('has-error')) validateField(el, checks[name])
      })
    })
  }

  function shake(form) {
    form.classList.remove('shake')
    void form.offsetWidth
    form.classList.add('shake')
  }

  /* ---------- Quote form ---------- */
  var quoteForm = document.getElementById('quoteForm')
  if (quoteForm) {
    var quoteChecks = {
      pickup: required,
      delivery: required,
      'freight-type': required,
      weight: function (el) {
        var v = el.value.trim()
        if (!v) return 'This field is required.'
        if (Number(v) <= 0) return 'Enter a weight greater than 0.'
        return ''
      },
      name: required,
      phone: phone,
      email: email
    }
    liveValidate(quoteForm, quoteChecks)

    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault()
      var ok = true
      Object.keys(quoteChecks).forEach(function (name) {
        var el = field(quoteForm, name)
        if (el && !validateField(el, quoteChecks[name])) ok = false
      })
      if (!ok) { shake(quoteForm); return }

      var btn = quoteForm.querySelector('button[type="submit"]')
      btn.classList.add('is-loading')
      btn.disabled = true

      // POST placeholder — swap `url` for a real CRM/webhook endpoint.
      var payload = {}
      quoteForm.querySelectorAll('[name]').forEach(function (el) {
        payload[el.name] = el.value
      })

      var finish = function () {
        btn.classList.remove('is-loading')
        quoteForm.querySelector('.form-fields').style.display = 'none'
        var success = quoteForm.querySelector('.form-success')
        success.classList.add('show')
        success.setAttribute('aria-hidden', 'false')
      }

      var url = quoteForm.getAttribute('data-endpoint')
      if (url) {
        fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }).then(finish).catch(function () {
          setTimeout(finish, 600) // still show success locally if endpoint is down
        })
      } else {
        setTimeout(finish, 1100)
      }
    })
  }

  /* ---------- Contact form ---------- */
  var contactForm = document.getElementById('contactForm')
  if (contactForm) {
    var contactChecks = { name: required, email: email, 'subject': required, message: required }
    liveValidate(contactForm, contactChecks)
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault()
      var ok = true
      Object.keys(contactChecks).forEach(function (name) {
        var el = field(contactForm, name)
        if (el && !validateField(el, contactChecks[name])) ok = false
      })
      if (!ok) { shake(contactForm); return }
      var btn = contactForm.querySelector('button[type="submit"]')
      btn.classList.add('is-loading')
      btn.disabled = true
      setTimeout(function () {
        btn.classList.remove('is-loading')
        contactForm.querySelector('.form-fields').style.display = 'none'
        var success = contactForm.querySelector('.form-success')
        success.classList.add('show')
        success.setAttribute('aria-hidden', 'false')
      }, 900)
    })
  }

  /* ---------- Track form ---------- */
  var trackForm = document.getElementById('trackForm')
  if (trackForm) {
    var trackInput = field(trackForm, 'manifest')
    var result = document.getElementById('trackResult')
    var empty = document.getElementById('trackEmpty')

    trackForm.addEventListener('submit', function (e) {
      e.preventDefault()
      var v = trackInput.value.trim()
      if (!v) { setError(trackInput, 'Enter a load / manifest number.'); return }
      setError(trackInput, '')
      var btn = trackForm.querySelector('button[type="submit"]')
      btn.classList.add('is-loading')
      btn.disabled = true

      setTimeout(function () {
        btn.classList.remove('is-loading')
        btn.disabled = false
        if (result) result.classList.remove('show')
        if (empty) empty.classList.remove('show')
        if (result && /^aaa-\d{4,}/i.test(v)) {
          result.classList.add('show')
        } else if (empty) {
          empty.classList.add('show')
        }
      }, 900)
    })
  }
})()
