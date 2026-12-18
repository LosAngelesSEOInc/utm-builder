/*!
 * Free UTM Builder for Google Analytics 4 (GA4)
 * Published by Los Angeles SEO Inc (https://losangelesseoinc.com)
 * Live tool: https://losangelesseoinc.com/tools/utm-builder/
 * License: MIT
 *
 * Runs entirely in the browser: no server calls, no tracking. Recent links are saved in localStorage.
 */
(function() {
  'use strict';
  var root = document.getElementById('laseo-tool-utm');
  if (!root) return;
  var app = root.querySelector('.lt-app');

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs)
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] == null || attrs[k] === !1) continue;
        if (k === 'text') n.textContent = attrs[k];
        else if (k === 'class') n.className = attrs[k];
        else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), attrs[k]);
        else n.setAttribute(k, attrs[k] === !0 ? '' : attrs[k])
      }(kids || []).forEach(function(c) {
        if (c != null && c !== !1) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
      });
    return n
  }
  var PRESETS = [{
    label: 'Google Business Profile',
    v: {
      source: 'google',
      medium: 'organic',
      campaign: 'gbp-listing',
      content: 'website-button'
    },
    tip: 'Use this on the Website link in your Google Business Profile, so Google Maps visits show up as their own campaign in Google Analytics instead of blending into organic search.'
  }, {
    label: 'Facebook ad',
    v: {
      source: 'facebook',
      medium: 'paid_social',
      campaign: '',
      content: ''
    },
    tip: 'GA4 puts "paid_social" visits into its Paid Social channel.'
  }, {
    label: 'Instagram bio',
    v: {
      source: 'instagram',
      medium: 'social',
      campaign: 'bio-link',
      content: ''
    }
  }, {
    label: 'Email newsletter',
    v: {
      source: 'newsletter',
      medium: 'email',
      campaign: '',
      content: ''
    },
    tip: 'Use utm_content to tell apart links in the same email, such as "header-button" and "footer-link".'
  }, {
    label: 'Google Ads',
    v: {
      source: 'google',
      medium: 'cpc',
      campaign: '',
      content: ''
    },
    tip: 'If Google Ads auto-tagging (gclid) is on, you usually don\'t need UTM tags on Google Ads links. Auto-tagging gives GA4 more detail.'
  }, {
    label: 'Print / QR code',
    v: {
      source: 'flyer',
      medium: 'offline',
      campaign: '',
      content: 'qr-code'
    },
    tip: 'Put the tagged link in a QR code to see how many visits a flyer, sign or business card brings in. GA4 has no "offline" channel, so these visits appear under "Unassigned". Find them by campaign or source instead.'
  }, {
    label: 'LinkedIn post',
    v: {
      source: 'linkedin',
      medium: 'social',
      campaign: '',
      content: ''
    }
  }, {
    label: 'Text message',
    v: {
      source: 'sms',
      medium: 'sms',
      campaign: '',
      content: ''
    }
  }];
  var GA4_MEDIUM = /^(.*cp.*|ppc|retargeting|paid.*|e-?mail|social|social[-_ ]?network|social[-_ ]?media|sm|organic|referral|app|link|display|banner|expandable|interstitial|affiliate|video|audio|sms|push|mobile|notification)$/;
  var F = {};

  function field(key, label, hint, ph, span) {
    var id = 'lt-utm-' + key;
    var inp = el('input', {
      id: id,
      type: 'text',
      placeholder: ph || '',
      autocomplete: 'off',
      spellcheck: 'false'
    });
    inp.addEventListener('input', update);
    var hintEl = el('div', {
      class: 'lt-hint',
      text: hint || ''
    });
    F[key] = {
      input: inp,
      hint: hintEl,
      base: hint || ''
    };
    return el('div', {
      class: 'lt-field' + (span ? ' lt-span' : '')
    }, [el('label', {
      for: id
    }, label), inp, hintEl])
  }

  function lab(t, extra) {
    return [t, extra ? el('em', {
      text: ' ' + extra
    }) : null]
  }
  var lower = el('input', {
    type: 'checkbox',
    checked: !0
  });
  var spaces = el('input', {
    type: 'checkbox',
    checked: !0
  });
  lower.addEventListener('change', update);
  spaces.addEventListener('change', update);
  var chips = el('div', {
    class: 'lt-chips',
    role: 'group',
    'aria-label': 'Quick presets'
  }, PRESETS.map(function(p, i) {
    return el('button', {
      type: 'button',
      class: 'lt-chip',
      'aria-pressed': 'false',
      text: p.label,
      onclick: function() {
        applyPreset(i)
      }
    })
  }));
  var tipBox = el('p', {
    class: 'lt-msg lt-msg--info',
    hidden: !0
  });
  var formCard = el('section', {
    class: 'lt-card'
  }, [el('h3', {
    class: 'lt-h3',
    text: 'Build your tracking link'
  }), el('p', {
    class: 'lt-label',
    text: 'Start from a preset (optional)'
  }), chips, tipBox, el('div', {
    class: 'lt-grid',
    style: 'margin-top:14px'
  }, [field('url', lab('Website URL', '(required)'), 'The page people should land on.', 'https://www.example.com/page', !0), field('source', lab('Campaign source', 'utm_source (required)'), 'Where the traffic comes from: google, facebook, newsletter.', 'facebook'), field('medium', lab('Campaign medium', 'utm_medium'), 'The type of traffic: cpc, email, social, paid_social, referral.', 'paid_social'), field('campaign', lab('Campaign name', 'utm_campaign'), 'The promotion or offer: spring-sale, free-consultation.', 'spring-sale'), field('id', lab('Campaign ID', 'utm_id'), 'Optional. Used for GA4 cost data imports.', ''), field('term', lab('Campaign term', 'utm_term'), 'Optional. The paid keyword.', 'seo agency'), field('content', lab('Campaign content', 'utm_content'), 'Optional. Tells apart ads or links in the same campaign.', 'blue-button')]), el('div', {
    style: 'margin-top:6px'
  }, [el('label', {
    class: 'lt-check'
  }, [lower, 'Convert to lowercase (recommended: GA4 treats "Facebook" and "facebook" as different sources)']), el('br'), el('label', {
    class: 'lt-check'
  }, [spaces, 'Replace spaces with hyphens'])])]);
  var output = el('div', {
    class: 'lt-output lt-output--url',
    id: 'lt-utm-out',
    text: 'Fill in the website URL and campaign source to build your link.'
  });
  var warn = el('div');
  var copyBtn = el('button', {
    type: 'button',
    class: 'lt-btn lt-btn--primary',
    text: 'Copy Link',
    disabled: !0,
    onclick: copy
  });
  var openBtn = el('a', {
    class: 'lt-btn lt-btn--outline',
    href: '#',
    target: '_blank',
    rel: 'noopener nofollow',
    text: 'Test Link',
    hidden: !0
  });
  var resetBtn = el('button', {
    type: 'button',
    class: 'lt-btn lt-btn--outline',
    text: 'Clear',
    onclick: clearAll
  });
  var histList = el('ul', {
    class: 'lt-list'
  });
  var histCard = el('section', {
    class: 'lt-card',
    hidden: !0
  }, [el('h3', {
    class: 'lt-h3',
    text: 'Recent links'
  }), el('p', {
    class: 'lt-small lt-muted',
    text: 'Saved only in this browser.'
  }), histList]);
  var outCard = el('section', {
    class: 'lt-card lt-sticky'
  }, [el('h3', {
    class: 'lt-h3',
    text: 'Your tracking link'
  }), output, warn, el('div', {
    class: 'lt-actions'
  }, [copyBtn, openBtn, resetBtn])]);
  app.textContent = '';
  app.appendChild(el('div', {
    class: 'lt-split'
  }, [formCard, el('div', {}, [outCard, histCard])]));

  function clean(v) {
    v = String(v || '').trim();
    if (lower.checked) v = v.toLowerCase();
    if (spaces.checked) v = v.replace(/\s+/g, '-');
    return v
  }
  var current = '';

  function update() {
    chips.querySelectorAll('.lt-chip').forEach(function(c) {
      c.setAttribute('aria-pressed', 'false')
    });
    build()
  }

  function build() {
    warn.textContent = '';
    var notes = [];
    var raw = F.url.input.value.trim();
    var src = clean(F.source.input.value);
    current = '';
    copyBtn.disabled = !0;
    openBtn.hidden = !0;
    if (!raw || !src) {
      output.textContent = 'Fill in the website URL and campaign source to build your link.';
      if (raw && !src) notes.push(['warn', 'Add a campaign source. Google Analytics ignores UTM links without utm_source.']);
      showNotes(notes);
      return
    }
    if (!/^https?:\/\//i.test(raw)) raw = 'https://' + raw;
    var u;
    try {
      u = new URL(raw)
    } catch (e) {
      u = null
    }
    if (!u || !/\./.test(u.hostname)) {
      output.textContent = 'That website URL doesn\'t look right. Example: https://www.example.com/page';
      return
    }
    var had = !1;
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_term', 'utm_content'].forEach(function(k) {
      if (u.searchParams.has(k)) {
        had = !0;
        u.searchParams.delete(k)
      }
    });
    if (had) notes.push(['warn', 'The URL already had UTM tags. We replaced them with the values above.']);
    var pairs = [
      ['utm_source', src],
      ['utm_medium', clean(F.medium.input.value)],
      ['utm_campaign', clean(F.campaign.input.value)],
      ['utm_id', clean(F.id.input.value)],
      ['utm_term', clean(F.term.input.value)],
      ['utm_content', clean(F.content.input.value)]
    ];
    pairs.forEach(function(p) {
      if (p[1]) u.searchParams.set(p[0], p[1]);
    });
    current = u.toString();
    output.textContent = current;
    copyBtn.disabled = !1;
    openBtn.hidden = !1;
    openBtn.href = current;
    var med = clean(F.medium.input.value);
    if (!med) notes.push(['warn', 'Add a campaign medium. Without it, GA4 can\'t sort this traffic into the right channel and shows it as "Unassigned".']);
    else if (!GA4_MEDIUM.test(med) && med !== 'offline') notes.push(['info', '"' + med + '" isn\'t a medium GA4 recognizes by default, so this traffic may appear as "Unassigned". Common values: cpc, email, social, paid_social, referral, display, affiliate.']);
    if (!clean(F.campaign.input.value)) notes.push(['info', 'Tip: add a campaign name so you can compare promotions in GA4 (Reports → Acquisition → Traffic acquisition → Session campaign).']);
    if (notes.length === 0 || (notes.length === 1 && had)) notes.push(['info', 'Use UTM links only on links from outside your website (ads, emails, social posts, your Google Business Profile). Tagging links between your own pages restarts the visit and hides where people really came from.']);
    if (/[A-Z]/.test(F.source.input.value + F.medium.input.value + F.campaign.input.value) && !lower.checked) notes.push(['warn', 'Mixed upper and lower case creates duplicate rows in GA4. Keep tags lowercase.']);
    if (current.length > 2000) notes.push(['warn', 'This link is very long. Some apps cut off links over 2,000 characters.']);
    showNotes(notes)
  }

  function showNotes(notes) {
    notes.forEach(function(n) {
      warn.appendChild(el('p', {
        class: 'lt-msg lt-msg--' + (n[0] === 'warn' ? 'warn' : 'info'),
        text: n[1]
      }))
    })
  }

  function applyPreset(i) {
    var p = PRESETS[i];
    Object.keys(p.v).forEach(function(k) {
      F[k].input.value = p.v[k]
    });
    chips.querySelectorAll('.lt-chip').forEach(function(c, j) {
      c.setAttribute('aria-pressed', j === i ? 'true' : 'false')
    });
    tipBox.hidden = !p.tip;
    tipBox.textContent = p.tip || '';
    build();
    (F.url.input.value ? F.campaign.input : F.url.input).focus()
  }

  function copy() {
    if (!current) return;
    var done = function() {
      copyBtn.textContent = 'Copied!';
      setTimeout(function() {
        copyBtn.textContent = 'Copy Link'
      }, 1600);
      save(current)
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(current).then(done, fallback);
    else fallback();

    function fallback() {
      var t = el('textarea', {
        style: 'position:fixed;opacity:0'
      });
      t.value = current;
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand('copy');
        done()
      } catch (e) {}
      document.body.removeChild(t)
    }
  }

  function clearAll() {
    Object.keys(F).forEach(function(k) {
      F[k].input.value = ''
    });
    tipBox.hidden = !0;
    update();
    F.url.input.focus()
  }
  var KEY = 'laseo_utm_history';

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]') || []
    } catch (e) {
      return []
    }
  }

  function save(link) {
    var h = load().filter(function(x) {
      return x !== link
    });
    h.unshift(link);
    h = h.slice(0, 8);
    try {
      localStorage.setItem(KEY, JSON.stringify(h))
    } catch (e) {}
    showHistory()
  }

  function showHistory() {
    var h = load();
    histList.textContent = '';
    histCard.hidden = !h.length;
    h.forEach(function(link) {
      histList.appendChild(el('li', {
        class: 'lt-item',
        style: 'grid-template-columns:1fr auto'
      }, [el('div', {
        class: 'lt-item__desc',
        style: 'word-break:break-all;margin:0',
        text: link
      }), el('button', {
        type: 'button',
        class: 'lt-link lt-small',
        text: 'Use',
        onclick: function() {
          loadLink(link)
        }
      })]))
    })
  }

  function loadLink(link) {
    try {
      var u = new URL(link);
      ['source', 'medium', 'campaign', 'id', 'term', 'content'].forEach(function(k) {
        F[k].input.value = u.searchParams.get('utm_' + k) || '';
        u.searchParams.delete('utm_' + k)
      });
      F.url.input.value = u.toString();
      update();
      window.scrollTo({
        top: root.getBoundingClientRect().top + window.scrollY - 100,
        behavior: 'smooth'
      })
    } catch (e) {}
  }
  showHistory();
  build()
})();
