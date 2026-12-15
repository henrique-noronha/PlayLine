/* Comportamento do site playlinetv.com.br, compartilhado por / (pt-BR) e /en/. */
(function() {
  // Idioma da página (<html lang>): os textos gerados por JS saem daqui
  var LANG = (document.documentElement.lang || 'pt').slice(0, 2) === 'en' ? 'en' : 'pt';
  var T = {
    pt: {
      sending: 'Enviando…',
      menuOpen: 'Abrir menu',
      menuClose: 'Fechar menu',
      demoTitle: 'Demonstração interativa da interface do PlayLine',
      demoCaption: 'Esta é a interface real, rodando aqui com vídeos de exemplo. Experimente: Play, Pausa e Próximo, a transição CUT/FTB, as logos, ou arraste um clipe da biblioteca para o roteiro.'
    },
    en: {
      sending: 'Sending…',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      demoTitle: 'Interactive demo of the PlayLine interface',
      demoCaption: 'This is the real interface, running right here with sample videos. Try Play, Pause and Next, the CUT/FTB transition, the logos, or drag a clip from the library into the playlist.'
    }
  }[LANG];

  // Aberto direto do disco (file://), uma pasta ("demo/", "en/", "../") mostra a
  // lista de arquivos em vez do index.html; no servidor publicado a URL curta
  // funciona sozinha. Só links relativos terminados em "/" são ajustados.
  if (location.protocol === 'file:') {
    document.querySelectorAll('a[href]').forEach(function(a) {
      var h = a.getAttribute('href');
      if (/^[a-z]+:/i.test(h) || h.charAt(0) === '#' || h.charAt(0) === '/') return;
      var m = h.match(/^([^?#]*)(.*)$/);
      if (m[1] && m[1].slice(-1) === '/') a.setAttribute('href', m[1] + 'index.html' + m[2]);
    });
  }

  // ===== Configuração do Google Form =====
  // Form real: "Contribua com o projeto PlayLine", com estas 5 perguntas, nesta ordem:
  //      1. "Email"                             — Resposta curta, validação de resposta = Email
  //      2. "Uso do PlayLine"                     — Múltipla escolha:
  //             "Emissora/Instituição"
  //             "Uso pessoal/Testes/Estudos"
  //      3. "Nome da Emissora/Instituição"       — Resposta curta
  //      4. "Cidade/UF"                           — Resposta curta
  //      5. "Aceito ser contatado para pesquisa, feedback e atualizações sobre o PlayLine."
  //                                                — Caixas de seleção, 1 única opção: "Sim"
  //    Nenhuma pergunta obrigatória no Form (a validação já acontece aqui no site).
  // Para pegar os 5 números entry.XXXXXXXXX: menu ⋮ do editor → "Preencher formulário
  // automaticamente", preencher cada campo com um valor de teste e clicar em "Gerar link".
  // Os números aparecem na URL gerada, um por pergunta, na mesma ordem.
  // GFORM_ACTION vem do link de compartilhar (ícone de link no topo do editor), trocando
  // o final "/viewform" por "/formResponse".
  var GFORM_ACTION        = "https://docs.google.com/forms/d/e/1FAIpQLSdJGFbeSfX4kHpzgxpDRLvIrIX85usBN39AkzDGEmIO6YgeBA/formResponse";
  var GFORM_ENTRY_EMAIL   = "entry.806777160";
  var GFORM_ENTRY_USAGE   = "entry.530550820";
  var GFORM_ENTRY_ORG     = "entry.1374658606";
  var GFORM_ENTRY_CITY    = "entry.1408220563";
  var GFORM_ENTRY_CONSENT = "entry.137837230";
  var CONSENT_LABEL       = "Sim"; // precisa bater com o texto da opção no Form
  // ========================================

  var downloadBtn = document.getElementById('btn-download-zip');
  var backdrop    = document.getElementById('lead-modal-backdrop');
  var submitBtn   = document.getElementById('lead-submit');
  var cancelBtn   = document.getElementById('lead-cancel');
  var errorEl     = document.getElementById('lead-error');
  var emailEl     = document.getElementById('lead-email');
  var orgField    = document.getElementById('lead-org-field');
  var orgEl       = document.getElementById('lead-org');
  var cityEl      = document.getElementById('lead-city');
  var consentEl   = document.getElementById('lead-consent');
  var usageRadios = document.querySelectorAll('input[name="lead-usage"]');
  var usageOrgEl  = document.getElementById('lead-usage-org');

  if (downloadBtn && backdrop) {
    var downloadUrl = downloadBtn.getAttribute('data-href');
    var STORAGE_KEY  = 'playline_lead_ok';

    function hasSubmittedBefore() {
      try { return localStorage.getItem(STORAGE_KEY) === '1'; } catch (e) { return false; }
    }
    function rememberSubmitted() {
      try { localStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
    }

    function openModal() {
      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
      emailEl.focus();
    }
    function closeModal() {
      backdrop.classList.remove('open');
      document.body.style.overflow = '';
      errorEl.classList.remove('show');
    }
    function emailLooksValid(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

    // O nome da emissora só faz sentido quando o uso é institucional: some quando
    // "uso pessoal" é marcado, e some junto com a validação/o envio desse campo.
    function updateUsageUI() {
      usageRadios.forEach(function(r) {
        r.closest('.lead-radio-row').classList.toggle('checked', r.checked);
      });
      orgField.classList.toggle('lead-hidden', !usageOrgEl.checked);
    }
    usageRadios.forEach(function(r) { r.addEventListener('change', updateUsageUI); });

    function goToDownload() {
      window.location.href = downloadUrl;
    }

    function submitToSheet() {
      var form = document.createElement('form');
      form.action = GFORM_ACTION;
      form.method = 'POST';
      form.target = 'lead-gform-target';
      form.style.display = 'none';

      function addField(name, value) {
        var input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        input.value = value;
        form.appendChild(input);
      }
      addField(GFORM_ENTRY_EMAIL, emailEl.value.trim());
      if (usageOrgEl.checked) {
        addField(GFORM_ENTRY_USAGE, usageOrgEl.value);
        addField(GFORM_ENTRY_ORG, orgEl.value.trim());
      } else {
        var checked = document.querySelector('input[name="lead-usage"]:checked');
        if (checked) addField(GFORM_ENTRY_USAGE, checked.value);
      }
      addField(GFORM_ENTRY_CITY, cityEl.value.trim());
      if (consentEl.checked) addField(GFORM_ENTRY_CONSENT, CONSENT_LABEL);

      document.body.appendChild(form);
      form.submit();
      setTimeout(function() { form.remove(); }, 3000);
    }

    downloadBtn.addEventListener('click', function() {
      if (hasSubmittedBefore()) { goToDownload(); return; } // já enviou antes nesse navegador, baixa direto
      openModal();
    });

    cancelBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', function(e) { if (e.target === backdrop) closeModal(); });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) closeModal();
    });

    submitBtn.addEventListener('click', function() {
      var email      = emailEl.value.trim();
      var city       = cityEl.value.trim();
      var org        = orgEl.value.trim();
      var usageEl    = document.querySelector('input[name="lead-usage"]:checked');
      var orgNeeded  = usageOrgEl.checked;
      if (!emailLooksValid(email) || !usageEl || !city || (orgNeeded && !org)) {
        errorEl.classList.add('show');
        return;
      }
      errorEl.classList.remove('show');
      submitBtn.disabled = true;
      submitBtn.textContent = T.sending;

      // Nunca deixa a captação bloquear o download: se o Forms não responder em
      // 2,5s (rede, bloqueador de anúncios, form mal configurado), baixa mesmo assim.
      var iframe = document.querySelector('iframe[name="lead-gform-target"]');
      var done = false;
      function finish() {
        if (done) return;
        done = true;
        rememberSubmitted();
        closeModal();
        goToDownload();
      }
      if (iframe) iframe.addEventListener('load', finish, { once: true });
      setTimeout(finish, 2500);
      submitToSheet();
    });
  }

  // Revelação suave ao rolar. O hero fica de fora para não atrasar a primeira pintura.
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    els.forEach(function(el) { el.classList.add('fade-up'); io.observe(el); });
  }

  // Brilho que segue o cursor nos cards (só com mouse; em toque não há hover)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.card').forEach(function(card) {
      card.addEventListener('pointermove', function(e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  // Demonstração operável no lugar do print. Só em tela larga e sem economia
  // de dados: o iframe é criado por JS para não carregar no celular, onde o
  // print continua levando à página da demonstração. O endereço (com ?lang=,
  // para a demo abrir no idioma da página) vem do próprio link da moldura.
  var demoFrame = document.getElementById('demo-frame');
  var demoOpen = demoFrame && demoFrame.querySelector('.demo-open');
  var wideScreen = window.matchMedia('(min-width: 900px)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  if (demoOpen && wideScreen && !saveData) {
    var demoHref = demoOpen.getAttribute('href');
    var iframe = document.createElement('iframe');
    iframe.src = demoHref + (demoHref.indexOf('?') < 0 ? '?' : '&') + 'embed';
    iframe.title = T.demoTitle;
    iframe.loading = 'lazy';
    var fit = function() { iframe.style.transform = 'scale(' + (demoFrame.clientWidth / 1280) + ')'; };
    iframe.addEventListener('load', function() {
      // Dá tempo do primeiro clipe entrar antes de trocar o print pela demo
      setTimeout(function() {
        demoFrame.classList.add('live');
        var cap = document.getElementById('demo-caption');
        if (cap) cap.textContent = T.demoCaption;
      }, 1200);
    });
    demoFrame.insertBefore(iframe, demoOpen);
    fit();
    window.addEventListener('resize', fit);
  }

  var hamburger = document.getElementById('nav-hamburger');
  var navMobile = document.getElementById('nav-mobile');
  if (hamburger && navMobile) {
    function setMenu(open) {
      hamburger.classList.toggle('open', open);
      navMobile.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
      hamburger.setAttribute('aria-label', open ? T.menuClose : T.menuOpen);
    }
    hamburger.addEventListener('click', function() {
      setMenu(!navMobile.classList.contains('open'));
    });
    navMobile.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() { setMenu(false); });
    });
    document.addEventListener('click', function(e) {
      if (!hamburger.contains(e.target) && !navMobile.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && navMobile.classList.contains('open')) { setMenu(false); hamburger.focus(); }
    });
  }
})();
