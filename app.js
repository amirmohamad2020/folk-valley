const T = {
  fa: { registerSoon:'ثبت‌نام (به‌زودی)', langSoon:'فینگلیش (به‌زودی)', important:'این قوانین را جدی بگیرید؛ نادیده نگیرید!', players:'بازیکن آنلاین', about:'درباره ما', c1:'چشم‌انداز ما', c1t:'یه گروه روبیکا داریم که توش کلی حرف میزنیم. تو هم میتونی بیای. روی دکمه کلیک کن و بیا.', c2:'دنیای ما', c3:'روبیکا', c3t:'اینجارو به یه سرور معمولی نگاه کن خیلی کارای خفن میکیم', register:'ثبت‌نام', home:'صفحه اصلی', tagline:'یک دنیای بلوکی، یک دره، کلی رفیق', more:'بیشتر بدانید ↓',
    aboutTitle:'یک SMP عالی', about1:'یک سرور دوستانه که هدفش ساخت یک سرور خوب است.', about2:'دنیای کوچک ولی خفن که میتونی توش کلی خوش بگذرونی.',
    clickRegister:'برای ثبت‌نام اینجا کلیک کنید', rubika:'گروه روبیکا', soonLink:'لینک روبیکا (به‌زودی)', rulesTitle:'قوانین', whoTitle:'چه کسانی می‌توانند وارد شوند؟', soon:'به‌زودی اعلام می‌شود.',
    name:'نام کاربری ماینکرفت', rubikaId:'آیدی روبیکا (اختیاری)', accept:'قوانین را قبول دارم', submit:'ثبت‌نام', done:'ثبت‌نام شدی! 🎉', yourIp:'آی‌پی سرور:', copy:'کپی آی‌پی', copied:'کپی شد ✓',
    on:'سرور روشن است', off:'سرور خاموش است', switch:'Finglish',
    e_name:'نام کاربری: ۳ تا ۱۶ حرف انگلیسی، عدد یا _', e_rubika:'آیدی روبیکا درست نیست.', e_accept:'باید قوانین را قبول کنید.', e_taken:'این نام قبلاً ثبت شده است.', e_ip:'تعداد ثبت‌نام از این اینترنت پر شده است.', e_device:'با این مرورگر قبلاً ثبت‌نام شده است.', e_slow:'تلاش زیاد بود؛ چند دقیقه دیگر امتحان کنید.', e_other:'مشکلی پیش آمد. دوباره امتحان کنید.' },
  fi: { important:'In ghavanin ro jeddi begirid; ignore nakonid!', players:'player online', about:'Darbare-ye ma', c1:'Cheshm-andaz-e ma', c1t:'Sakhtan-e darre-i ke har roozesh ye majaraye tazeh dashte bashe.', c2:'Donya-ye ma', c3:'Arzesh-haye ma', c3t:'Ehteram, refaghat va bazi-ye monsefane.', register:'Sabt-e Nam', home:'Safhe Asli', tagline:'Ye donya-ye blocki, ye darre, kolli rafigh', more:'Bishtar bedoonid ↓',
    aboutTitle:'Ye SMP-e Aali', about1:'Folk Valley ye server-e SMP-e aaliye; ba dustat besaz, kashf kon va zende bemoon.', about2:'Donyayi moshtarak ke har khoone va majarasho khod-e player-ha misazan.',
    clickRegister:'Baraye sabt-e nam inja click konid', rubika:'Channel-e Rubika', soonLink:'Link-e Rubika (bezoodi)', rulesTitle:'Ghavanin', whoTitle:'Kia mitoonan biyan tu server?', soon:'Bezoodi elam mishe.',
    name:'Username-e Minecraft', rubikaId:'ID-e Rubika (ekhtiyari)', accept:'Ghavanin ro ghabool daram', submit:'Sabt-e Nam', done:'Sabt-e nam shodi! 🎉', yourIp:'IP-e server:', copy:'Copy IP', copied:'Copy shod ✓',
    on:'Server roshane', off:'Server khamooshe', switch:'فارسی',
    e_name:'Username: 3 ta 16 harf-e englisi, adad ya _', e_rubika:'ID-e Rubika dorost nist.', e_accept:'Bayad ghavanin ro ghabool koni.', e_taken:'In esm ghablan sabt shode.', e_ip:'Tedad-e sabt-e nam az in internet por shode.', e_device:'Ba in browser ghablan sabt-e nam shode.', e_slow:'Talash ziad bood; chand daghighe dige emtehan kon.', e_other:'Moshkeli pish oomad. Dobare emtehan kon.' }
};
const $ = s => document.querySelector(s);
let lang = 'fa', info = null, state = null, error = '';

function render() {
  const t = T[lang];
  document.documentElement.lang = lang === 'fa' ? 'fa' : 'fa-Latn';
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t[e.dataset.t]);
  document.querySelectorAll('[data-p]').forEach(e => e.placeholder = t[e.dataset.p]);
  document.querySelectorAll('.langName').forEach(e => e.textContent = t.switch);
  if ($('#status')) {
    $('#status').hidden = !state;
    $('#count').textContent = state?.online ? state.players : '—';
    $('#status').className = 'badge ' + (state?.online ? 'on' : '');
    $('#statusText').textContent = state?.online ? `${t.on} — ${state.players}/${state.max}` : t.off;
  }
  if ($('#msg')) $('#msg').textContent = error ? t['e_' + error] || t.e_other : '';
  if (!info) return;
  if ($('#ip')) $('#ip').textContent = info.address;
  if ($('#rubika')) {
    const a = $('#rubika');
    a.textContent = info.rubika ? t.rubika : t.soonLink;
    if (info.rubika) a.href = info.rubika; else a.setAttribute('aria-disabled', 'true');
    $('#ruleList').replaceChildren(...(info.rules?.[lang] || []).map(rule => {
      const li = document.createElement('li');
      const space = rule.t.indexOf(' '), text = document.createElement('div');
      text.append(Object.assign(document.createElement('p'), { textContent: rule.t.slice(space + 1) }),
        Object.assign(document.createElement('span'), { className: 'penalty', textContent: rule.p }));
      li.append(Object.assign(document.createElement('i'), { textContent: rule.t.slice(0, space) }), text);
      return li;
    }));
  }
  if ($('#done') && info.user) {
    $('#form').hidden = true; $('#done').hidden = false;
    $('#user').textContent = info.user; $('#address').textContent = info.address;
  }
}
document.querySelectorAll('.lang').forEach(b => b.onclick = () => { lang = lang === 'fa' ? 'fi' : 'fa'; try { localStorage.lang = lang; } catch {} render(); });
render();
// آی‌پی، لینک روبیکا و قوانین را از اینجا عوض کنید
info = {
  "rubika": "https://rubika.ir/joing/BCCJDHCFG0AMVRYUMDWKDFNMTSNNUBMV",
  "rules": {
    "fa": [
      {
        "t": "⚔️ چیت ممنوع است.",
        "p": "ریست اکانت"
      },
      {
        "t": "💎 ایکس‌ری ممنوع است.",
        "p": "ریست اکانت"
      },
      {
        "t": "🎒 اگر کسی را کشتید، می‌توانید کمی از آیتم‌هایش بردارید و بقیه را به او برگردانید.",
        "p": "زیاد بردارید: ریست اکانت"
      },
      {
        "t": "🏠 بیلد کسی را خراب نکنید. گریف مجاز است؛ مثلاً دور بیلد لاوا بگذارید، نه داخلش.",
        "p": "بیلد کامل خراب شود: ریست اکانت"
      },
      {
        "t": "🌙 دزدی از بازیکنی که آفلاین است ممنوع است.",
        "p": "ریست اکانت"
      },
      {
        "t": "👥 آدم رندوم نیاورید؛ اگر می‌آورید، دوست نزدیکتان باشد.",
        "p": "به سرور گند بزند: ریست اکانت"
      },
      {
        "t": "🎥 موقع استریم، آی‌پی را نشان ندهید.",
        "p": "ریست اکانت"
      },
      {
        "t": "🔇 در گروه سرور، روبیکا یا هر جای دیگر ویس نفرستید.",
        "p": "فحش می‌خورید"
      }
    ],
    "fi": [
      {
        "t": "⚔️ Cheat mamnooe.",
        "p": "Reset-e account"
      },
      {
        "t": "💎 X-ray mamnooe.",
        "p": "Reset-e account"
      },
      {
        "t": "🎒 Age kasi ro koshtid, mitoonid ye meghdar az itemash bardarid va baghiasho behesh pas bedid.",
        "p": "Ziad bardarid: reset-e account"
      },
      {
        "t": "🏠 Build-e kasi ro kharab nakonid. Grief mojaze; masalan dor-e build lava bezarid, na tooshe.",
        "p": "Build kamel kharab beshe: reset-e account"
      },
      {
        "t": "🌙 Dozdi az kasi ke offline-e mamnooe.",
        "p": "Reset-e account"
      },
      {
        "t": "👥 Adam-e random nayarid; age miarid, doost-e nazdiketoon bashe.",
        "p": "Be server gand bezane: reset-e account"
      },
      {
        "t": "🎥 Moghe stream, IP ro neshoon nadid.",
        "p": "Reset-e account"
      },
      {
        "t": "🔇 Too group-e server, Rubika ya har jaye dige voice nafrestid.",
        "p": "Fohsh mikhorid"
      }
    ]
  },
  "address": "Folk-Valley-Prime.aternos.me:20064",
  "user": null
};
render();
if ($('#status')) {
  // وضعیت سرور از سرویس رایگان mcstatus.io
  const refresh = () => fetch('https://api.mcstatus.io/v2/status/java/' + info.address)
    .then(r => r.json())
    .then(s => {
      const off = !s.online || !s.players?.max || /offline/i.test(s.version?.name_clean || '');
      state = off ? { online: false } : { online: true, players: s.players.online, max: s.players.max };
      render();
    })
    .catch(() => {});
  refresh(); setInterval(refresh, 60000);
}
if ($('#form')) {
  $('#form').onsubmit = async e => {
    e.preventDefault(); error = ''; render();
    const f = e.target.elements;
    try {
      const r = await fetch('/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: f.username.value.trim(), rubika: f.rubikaId.value.trim(), accept: f.accept.checked }) });
      const d = await r.json();
      if (r.ok) info = { ...info, ...d }; else error = d.error;
    } catch { error = 'other'; }
    render();
  };
  $('#copy').onclick = async () => {
    try { await navigator.clipboard.writeText($('#address').textContent); $('#copy').textContent = T[lang].copied; }
    catch { getSelection().selectAllChildren($('#address')); }
  };
}
if ($('#copyIp')) {
  $('#copyIp').onclick = async () => {
    try { await navigator.clipboard.writeText($('#ip').textContent); $('#copyIp').textContent = T[lang].copied; }
    catch { getSelection().selectAllChildren($('#ip')); }
    setTimeout(() => $('#copyIp').textContent = T[lang].copy, 2000);
  };
}

// ---------- اسکرول موس عادی است؛ کلیک روی منو با انیمیشن ----------
if ($('#pages')) {
  const box = $('#pages'), pages = [...box.querySelectorAll('.page')];
  const links = [...document.querySelectorAll('.links a')];
  let frame = 0;
  const top = i => pages[i].offsetTop;
  const mark = () => {
    let now = 0;
    pages.forEach((p, i) => { if (top(i) <= box.scrollTop + box.clientHeight / 2) now = i; });
    links.forEach((a, i) => a.classList.toggle('on', i === now));
  };
  const stop = () => cancelAnimationFrame(frame);
  const glide = i => {
    stop();
    const from = box.scrollTop, to = Math.min(top(i), box.scrollHeight - box.clientHeight), start = performance.now();
    const step = now => {
      const t = Math.max(0, Math.min(1, (now - start) / 900));
      const ease = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      box.scrollTop = from + (to - from) * ease;
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };
  links.forEach((a, i) => a.onclick = e => { e.preventDefault(); history.replaceState(null, '', a.hash); glide(i); });
  ['wheel', 'touchstart', 'mousedown'].forEach(n => box.addEventListener(n, stop, { passive: true }));
  box.addEventListener('scroll', mark, { passive: true });
  mark();
}
