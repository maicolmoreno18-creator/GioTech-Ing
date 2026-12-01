// js/chatbot.js - GioTech — Soluciones Tecnológicas | Asesora Virtual: Georgina
(function() {
  'use strict';

  var isOpen = false;
  var pendingTimers = [];
  var greetingEl = null;
  var badgeEl = null;

  var pathname = window.location.pathname.toLowerCase();
  var isDemo = pathname.indexOf('/demos/') !== -1;
  var base = isDemo ? '../' : '';

  function demoPath(page) {
    return isDemo ? page : 'demos/' + page;
  }

  var demos = {
    informativa: {
      nombre: 'Página Informativa',
      cotizadorVal: 'web_informativa',
      msg1: 'Una <strong>página informativa</strong> es perfecta para presentar tu empresa: quiénes somos, servicios, equipo, testimonios y contacto.',
      msg2: 'Mira este demo de consultora. Recuerda que todo es <strong>100% personalizado</strong> con tu identidad de marca.',
      demoFile: 'informativa.html',
      waKey: 'informativa'
    },
    tienda: {
      nombre: 'Tienda Online',
      cotizadorVal: 'web_tienda',
      msg1: 'Una <strong>tienda online</strong> te permite vender 24/7 desde cualquier lugar.',
      msg2: 'Incluye catálogo con fotos, carrito de compras interactivo y pedidos directos a tu <strong>WhatsApp</strong>.',
      demoFile: 'tienda.html',
      waKey: 'tienda'
    },
    restaurante: {
      nombre: 'Restaurante y Menú Digital',
      cotizadorVal: 'web_restaurante',
      msg1: 'Para un <strong>restaurante o café</strong> diseñamos menú digital con fotos, reservas online y pedidos a domicilio por WhatsApp.',
      msg2: 'Tus clientes exploran la carta desde el celular y reservan en segundos. Mira este ejemplo.',
      demoFile: 'restaurante.html',
      waKey: 'restaurante'
    },
    negocio: {
      nombre: 'Negocio Local',
      cotizadorVal: 'web_negocio',
      msg1: 'Para un <strong>negocio local</strong> (ferretería, taller, consultorio, comercio) creamos un sitio con catálogo, horarios, ubicación y contacto directo.',
      msg2: 'Tus clientes te encontrarán fácilmente y podrán escribirte con un solo clic.',
      demoFile: 'negocio.html',
      waKey: 'negocio'
    },
    landing: {
      nombre: 'Landing Page',
      cotizadorVal: 'web_landing',
      msg1: 'Una <strong>landing page</strong> es ideal para lanzar un producto o captar clientes potenciales con una página enfocada en conversión.',
      msg2: 'Incluye propuesta de valor, testimonios, preguntas frecuentes y llamadas a la acción claras.',
      demoFile: 'landing.html',
      waKey: 'landing'
    },
    sistema: {
      nombre: 'Sistema Web / Panel Administrativo',
      cotizadorVal: 'app_sistema',
      msg1: 'Un <strong>sistema web o aplicación</strong> te permite administrar usuarios, inventario, pedidos, reportes y procesos desde cualquier dispositivo.',
      msg2: 'Automatiza tu operación y ten el control en tiempo real. Mira cómo luce un panel administrativo.',
      demoFile: 'sistema.html',
      waKey: 'sistema'
    }
  };

  function detectDemoKey() {
    if (!isDemo) return null;
    var keys = Object.keys(demos);
    for (var i = 0; i < keys.length; i++) {
      if (pathname.indexOf(demos[keys[i]].demoFile) !== -1) {
        return keys[i];
      }
    }
    return null;
  }

  var currentDemoKey = detectDemoKey();

  // ── TEMPORIZADORES SEGUROS ──────────────────────────────────
  function schedule(fn, delay) {
    var id = setTimeout(function() {
      pendingTimers = pendingTimers.filter(function(t) { return t !== id; });
      fn();
    }, delay);
    pendingTimers.push(id);
    return id;
  }

  function clearPendingTimers() {
    pendingTimers.forEach(function(id) { clearTimeout(id); });
    pendingTimers = [];
  }

  function getNowTime() {
    var d = new Date();
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    return hh + ':' + mm;
  }

  // ── INICIALIZACIÓN Y MEJORAS DE UI ──────────────────────────
  function init() {
    var toggle = document.getElementById('chatbotToggle');
    var win = document.getElementById('chatbotWindow');
    var closeBtn = document.getElementById('chatbotClose');
    if (!toggle || !win) return;

    enhanceHeader(win, closeBtn);
    addQuickBar(win);

    function openChat() {
      isOpen = true;
      win.classList.add('open');
      dismissGreeting();
      removeBadge();
      if (!win.dataset.initialized) {
        win.dataset.initialized = '1';
        showWelcome();
      }
    }

    function closeChat() {
      isOpen = false;
      win.classList.remove('open');
    }

    toggle.addEventListener('click', function() {
      if (isOpen) {
        closeChat();
      } else {
        openChat();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeChat);
    }

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && isOpen) {
        closeChat();
      }
    });

    // Saludo proactivo sutil (una vez por sesión)
    initProactiveGreeting(toggle, openChat);
  }

  function enhanceHeader(win, closeBtn) {
    var header = win.querySelector('.chatbot-header');
    var statusEl = win.querySelector('.chatbot-status');
    if (statusEl) {
      statusEl.innerHTML = '<span class="chatbot-online-dot"></span>En línea · GioTech';
    }

    if (header && closeBtn && !header.querySelector('.chatbot-header-actions')) {
      var actions = document.createElement('div');
      actions.className = 'chatbot-header-actions';

      var homeBtn = document.createElement('button');
      homeBtn.type = 'button';
      homeBtn.className = 'chatbot-header-btn';
      homeBtn.title = 'Menú principal';
      homeBtn.setAttribute('aria-label', 'Ir al menú principal');
      homeBtn.innerHTML = '<i class="bi bi-house-fill"></i>';
      homeBtn.addEventListener('click', function() {
        clearPendingTimers();
        clearActiveOptions();
        volverMenuPrincipal();
      });

      var resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'chatbot-header-btn';
      resetBtn.title = 'Reiniciar conversación';
      resetBtn.setAttribute('aria-label', 'Reiniciar conversación');
      resetBtn.innerHTML = '<i class="bi bi-arrow-counterclockwise"></i>';
      resetBtn.addEventListener('click', function() {
        resetChat();
      });

      closeBtn.title = 'Cerrar (Esc)';
      actions.appendChild(homeBtn);
      actions.appendChild(resetBtn);
      actions.appendChild(closeBtn);
      header.appendChild(actions);
    }
  }

  function addQuickBar(win) {
    if (win.querySelector('.chatbot-quickbar')) return;
    var bar = document.createElement('div');
    bar.className = 'chatbot-quickbar';

    var chips = [
      { cls: '',   icon: 'bi-grid-3x3-gap', text: 'Servicios',     action: function() { triggerQuick('Ver servicios', volverMenuPrincipal); } },
      { cls: '',   icon: 'bi-credit-card',  text: 'Pagos',         action: function() { triggerQuick('Formas de pago', flujoPagos); } },
      { cls: '',   icon: 'bi-lightbulb',    text: 'Prueba $20k',   action: function() { triggerQuick('Página de prueba', flujoPrueba); } },
      { cls: 'wa', icon: 'bi-whatsapp',     text: 'Líneas WA',     action: function() { triggerQuick('Líneas de WhatsApp', flujoLineasWhatsApp); } }
    ];

    chips.forEach(function(ch) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chatbot-quick-chip' + (ch.cls ? ' ' + ch.cls : '');
      btn.innerHTML = '<i class="bi ' + ch.icon + '"></i>' + ch.text;
      btn.addEventListener('click', ch.action);
      bar.appendChild(btn);
    });

    win.appendChild(bar);
  }

  function triggerQuick(userText, fn) {
    clearPendingTimers();
    clearActiveOptions();
    addMsg(userText, 'user');
    schedule(fn, 300);
  }

  function clearActiveOptions() {
    var msgs = getMessages();
    if (!msgs) return;
    msgs.querySelectorAll('.chat-typing, .chat-options').forEach(function(el) {
      el.remove();
    });
  }

  function resetChat() {
    clearPendingTimers();
    var msgs = getMessages();
    if (msgs) msgs.innerHTML = '';
    showWelcome();
  }

  // ── SALUDO PROACTIVO Y BADGE ────────────────────────────────
  function initProactiveGreeting(toggle, openChat) {
    var seenKey = currentDemoKey ? 'gio_greet_demo_' + currentDemoKey : 'gio_greet_home';
    var alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem(seenKey) === '1'; } catch (e) {}
    if (alreadySeen) return;

    schedule(function() {
      if (isOpen) return;
      try { sessionStorage.setItem(seenKey, '1'); } catch (e) {}

      // Badge numérico en el botón flotante
      badgeEl = document.createElement('span');
      badgeEl.className = 'chatbot-badge';
      badgeEl.textContent = '1';
      toggle.appendChild(badgeEl);

      // Burbuja de saludo sutil
      greetingEl = document.createElement('div');
      greetingEl.className = 'chatbot-greeting';
      var textHtml = currentDemoKey
        ? '<strong>¿Te gustó este demo?</strong><br>Te ayudo a cotizar uno para tu marca.'
        : '<strong>¡Hola! Soy Georgina</strong><br>¿Te ayudo a cotizar tu proyecto?';
      greetingEl.innerHTML = textHtml + '<button type="button" class="chatbot-greeting-close" aria-label="Cerrar saludo"><i class="bi bi-x"></i></button>';

      greetingEl.addEventListener('click', function(e) {
        if (e.target.closest('.chatbot-greeting-close')) {
          e.stopPropagation();
          dismissGreeting();
          return;
        }
        openChat();
      });

      document.body.appendChild(greetingEl);
    }, 4500);
  }

  function dismissGreeting() {
    if (greetingEl) {
      greetingEl.remove();
      greetingEl = null;
    }
  }

  function removeBadge() {
    if (badgeEl) {
      badgeEl.remove();
      badgeEl = null;
    }
  }

  // ── HELPERS DE MENSAJES ─────────────────────────────────────
  function getMessages() {
    return document.getElementById('chatMessages');
  }

  function scrollBottom() {
    var msgs = getMessages();
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
  }

  function typing(cb, delay) {
    var msgs = getMessages();
    if (!msgs) return;
    var dot = document.createElement('div');
    dot.className = 'chat-msg bot chat-typing';
    dot.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(dot);
    scrollBottom();
    schedule(function() {
      dot.remove();
      cb();
    }, delay || 650);
  }

  function addMsg(html, type) {
    var msgs = getMessages();
    if (!msgs) return null;
    var div = document.createElement('div');
    div.className = 'chat-msg ' + (type || 'bot');
    div.innerHTML = html + '<span class="chat-msg-time">' + getNowTime() + '</span>';
    msgs.appendChild(div);
    scrollBottom();
    return div;
  }

  function addOptions(options) {
    var msgs = getMessages();
    if (!msgs) return;
    var wrap = document.createElement('div');
    wrap.className = 'chat-options';
    options.forEach(function(opt) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-option-btn';
      btn.innerHTML = opt.label;
      btn.addEventListener('click', function() {
        wrap.remove();
        addMsg(opt.label.replace(/<[^>]+>/g, ''), 'user');
        schedule(function() { opt.action(); }, 300);
      });
      wrap.appendChild(btn);
    });
    msgs.appendChild(wrap);
    scrollBottom();
  }

  function addActions(actions) {
    var msgs = getMessages();
    if (!msgs) return;
    var wrap = document.createElement('div');
    wrap.className = 'chat-action-btns';
    actions.forEach(function(a) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-action-btn ' + a.cls;
      btn.innerHTML = a.label;
      btn.addEventListener('click', a.action);
      wrap.appendChild(btn);
    });
    msgs.appendChild(wrap);
    scrollBottom();
  }

  // ── NAVEGACIÓN INTELIGENTE AL COTIZADOR ─────────────────────
  function irAlCotizador(serviceValue) {
    if (isDemo) {
      window.location.href = base + 'index.html#cotizador';
      return;
    }
    var cotizadorEl = document.getElementById('cotizador');
    var selectEl = document.getElementById('tipoServicio');
    if (selectEl && serviceValue) {
      selectEl.value = serviceValue;
      selectEl.dispatchEvent(new Event('change'));
    }
    if (cotizadorEl) {
      isOpen = false;
      var win = document.getElementById('chatbotWindow');
      if (win) win.classList.remove('open');
      cotizadorEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function menuServiciosOpciones() {
    return [
      { label: '<i class="bi bi-laptop me-1"></i>Desarrollo Web', action: flujoWeb },
      { label: '<i class="bi bi-window-stack me-1"></i>Desarrollo de Aplicaciones', action: flujoAplicaciones },
      { label: '<i class="bi bi-headset me-1"></i>Soporte Técnico y Mantenimiento', action: flujoSoporte },
      { label: '<i class="bi bi-camera-video-fill me-1"></i>Sistemas de Videovigilancia', action: flujoVideovigilancia },
      { label: '<i class="bi bi-shield-check me-1"></i>Soluciones Tecnológicas', action: flujoSoluciones },
      { label: '<i class="bi bi-lightbulb-fill me-1"></i>Página de prueba ($20.000 COP)', action: flujoPrueba },
      { label: '<i class="bi bi-credit-card-fill me-1"></i>Formas de pago y condiciones', action: flujoPagos }
    ];
  }

  // ── BIENVENIDA CONTEXTUAL (INDEX VS DEMOS) ──────────────────
  function showWelcome() {
    if (currentDemoKey && demos[currentDemoKey]) {
      var d = demos[currentDemoKey];
      typing(function() {
        addMsg('¡Hola! Soy <strong>Georgina</strong>, asesora virtual de <strong>GioTech</strong>.');
        typing(function() {
          addMsg('Veo que estás explorando el demo de <strong>' + d.nombre + '</strong>. Recuerda que adaptamos colores, textos y funciones <strong>100% a tu marca</strong>. ¿Qué te gustaría hacer?');
          schedule(function() {
            addOptions([
              { label: '<i class="bi bi-whatsapp me-1"></i>Quiero una página como este demo', action: function() {
                typing(function() {
                  addMsg('¡Excelente elección! Escríbenos directo por WhatsApp y George te arma la propuesta a tu medida.');
                  schedule(function() {
                    addActions([
                      { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Línea 1: 320 375 3954', action: function() { openWhatsApp(WA_MESSAGES[d.waKey]); } },
                      { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Línea 2: 310 483 9052', action: function() { openWhatsApp(WA_MESSAGES[d.waKey], window.WA_NUMBER_SECONDARY); } }
                    ]);
                  }, 250);
                }, 550);
              }},
              { label: '<i class="bi bi-calculator me-1"></i>Ir al cotizador en línea', action: function() { irAlCotizador(d.cotizadorVal); } },
              { label: '<i class="bi bi-lightbulb-fill me-1"></i>Ver opción de página de prueba ($20.000)', action: flujoPrueba },
              { label: '<i class="bi bi-eye me-1"></i>Explorar otros demos web', action: flujoOtrosDemos },
              { label: '<i class="bi bi-grid-3x3-gap me-1"></i>Ver los 5 servicios de GioTech', action: volverMenuPrincipal }
            ]);
          }, 300);
        }, 700);
      }, 550);
      return;
    }

    typing(function() {
      addMsg('¡Hola! Soy <strong>Georgina</strong>, asesora virtual de <strong>GioTech — Soluciones Tecnológicas</strong>.');
      typing(function() {
        addMsg('Ofrecemos 5 líneas de servicio lideradas por <strong>George Moreno</strong>, Ingeniero de Sistemas. <strong>¿En qué te puedo ayudar hoy?</strong>');
        schedule(function() {
          addOptions(menuServiciosOpciones());
        }, 300);
      }, 700);
    }, 550);
  }

  // ── 1. DESARROLLO WEB ───────────────────────────────────────
  function flujoWeb() {
    typing(function() {
      addMsg('¡Genial! Creamos páginas web <strong>100% personalizadas</strong>: tu identidad, tus colores, diseño responsive y enfoque en ventas.');
      typing(function() {
        addMsg('¿Qué tipo de negocio o proyecto tienes? Te mostraré el demo ideal:');
        schedule(function() {
          addOptions([
            { label: '<i class="bi bi-building me-1"></i>Empresa o consultora', action: function() { mostrarDemo('informativa'); } },
            { label: '<i class="bi bi-bag-heart-fill me-1"></i>Tienda / catálogo de productos', action: function() { mostrarDemo('tienda'); } },
            { label: '<i class="bi bi-cup-hot-fill me-1"></i>Restaurante o café', action: function() { mostrarDemo('restaurante'); } },
            { label: '<i class="bi bi-shop-window me-1"></i>Negocio local', action: function() { mostrarDemo('negocio'); } },
            { label: '<i class="bi bi-megaphone-fill me-1"></i>Lanzar un producto (Landing)', action: function() { mostrarDemo('landing'); } },
            { label: '<i class="bi bi-speedometer2 me-1"></i>Sistema web / panel admin', action: function() { mostrarDemo('sistema'); } }
          ]);
        }, 300);
      }, 700);
    }, 550);
  }

  function flujoOtrosDemos() {
    typing(function() {
      addMsg('¿Qué otro tipo de sitio te gustaría explorar?');
      schedule(function() {
        addOptions([
          { label: '<i class="bi bi-building me-1"></i>Empresa (Informativa)', action: function() { mostrarDemo('informativa'); } },
          { label: '<i class="bi bi-bag-heart-fill me-1"></i>Tienda Online', action: function() { mostrarDemo('tienda'); } },
          { label: '<i class="bi bi-cup-hot-fill me-1"></i>Restaurante', action: function() { mostrarDemo('restaurante'); } },
          { label: '<i class="bi bi-shop-window me-1"></i>Negocio Local', action: function() { mostrarDemo('negocio'); } },
          { label: '<i class="bi bi-megaphone-fill me-1"></i>Landing Page', action: function() { mostrarDemo('landing'); } },
          { label: '<i class="bi bi-speedometer2 me-1"></i>Sistema Web', action: function() { mostrarDemo('sistema'); } }
        ]);
      }, 300);
    }, 500);
  }

  function mostrarDemo(key) {
    var data = demos[key];
    typing(function() {
      addMsg(data.msg1);
      typing(function() {
        addMsg(data.msg2);
        schedule(function() {
          addActions([
            { cls: 'demo',     label: '<i class="bi bi-eye-fill me-1"></i>Ver demo', action: function() { window.location.href = demoPath(data.demoFile); } },
            { cls: 'cotizar',  label: '<i class="bi bi-calculator me-1"></i>Cotizar', action: function() { irAlCotizador(data.cotizadorVal); } },
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Escribir', action: function() { openWhatsApp(WA_MESSAGES[data.waKey]); } }
          ]);
        }, 300);
        schedule(ofrecerMasOpciones, 1500);
      }, 700);
    }, 550);
  }

  // ── 2. DESARROLLO DE APLICACIONES ───────────────────────────
  function flujoAplicaciones() {
    typing(function() {
      addMsg('¡Excelente! Desarrollamos <strong>aplicaciones web, sistemas internos y software a medida</strong> para automatizar tu negocio.');
      typing(function() {
        addMsg('¿Qué tipo de aplicación necesitas construir?');
        schedule(function() {
          addOptions([
            { label: '<i class="bi bi-speedometer2 me-1"></i>Sistema administrativo / inventarios', action: function() { mostrarDemo('sistema'); } },
            { label: '<i class="bi bi-phone-flip me-1"></i>Aplicación web o móvil a medida', action: function() { appsDetalle('medida'); } },
            { label: '<i class="bi bi-diagram-3-fill me-1"></i>Integraciones, APIs o automatización', action: function() { appsDetalle('api'); } }
          ]);
        }, 300);
      }, 700);
    }, 550);
  }

  function appsDetalle(tipo) {
    var msg = tipo === 'medida'
      ? 'Diseñamos la aplicación desde cero según tus flujos: <strong>usuarios, paneles, notificaciones y acceso desde cualquier dispositivo</strong>.'
      : 'Conectamos tus herramientas actuales con <strong>APIs, bases de datos, pasarelas de pago y WhatsApp</strong> para ahorrar tiempo operativo.';
    typing(function() {
      addMsg(msg);
      typing(function() {
        addMsg('Cuéntale tu idea directamente a <strong>George Moreno</strong> o configúrala en el cotizador.');
        schedule(function() {
          addActions([
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Hablar con George', action: function() { openWhatsApp(WA_MESSAGES.aplicaciones); } },
            { cls: 'cotizar',  label: '<i class="bi bi-calculator me-1"></i>Cotizar app', action: function() { irAlCotizador('app_medida'); } },
            { cls: 'demo',     label: '<i class="bi bi-arrow-left me-1"></i>Servicios', action: volverMenuPrincipal }
          ]);
        }, 300);
      }, 700);
    }, 550);
  }

  // ── 3. SOPORTE TÉCNICO Y MANTENIMIENTO ──────────────────────
  function flujoSoporte() {
    typing(function() {
      addMsg('¡Claro! Ofrecemos <strong>soporte técnico y mantenimiento profesional</strong> para equipos, redes y software.');
      typing(function() {
        addMsg('<strong>¿Qué inconveniente presentas?</strong> Así puedo orientarte mejor:');
        schedule(function() {
          addOptions([
            { label: '<i class="bi bi-pc-display me-1"></i>Mi PC va lenta o necesita mantenimiento', action: function() { soporteDetalle('pc'); } },
            { label: '<i class="bi bi-wifi-off me-1"></i>Problemas con internet o WiFi', action: function() { soporteDetalle('red'); } },
            { label: '<i class="bi bi-download me-1"></i>Instalación de programas o Windows', action: function() { soporteDetalle('software'); } },
            { label: '<i class="bi bi-tools me-1"></i>Otro problema técnico', action: function() { soporteDetalle('otro'); } }
          ]);
        }, 300);
      }, 700);
    }, 550);
  }

  function soporteDetalle(tipo) {
    var mensajes = {
      pc: 'Realizamos <strong>mantenimiento preventivo y correctivo</strong>: limpieza interna, optimización, eliminación de virus y respaldo de información.',
      red: 'Configuramos <strong>routers, repetidores WiFi y redes locales</strong> para que tu conexión sea rápida y estable.',
      software: 'Instalamos <strong>sistemas operativos, Office, antivirus, drivers</strong> y el software que necesites listo para trabajar.',
      otro: '¡Sin problema! George puede diagnosticar cualquier falla técnica de forma <strong>presencial o remota</strong>.'
    };
    typing(function() {
      addMsg(mensajes[tipo]);
      typing(function() {
        addMsg('Escríbenos por WhatsApp y coordinamos la atención rápida.');
        schedule(function() {
          addActions([
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Solicitar soporte', action: function() { openWhatsApp(WA_MESSAGES.soporte); } },
            { cls: 'cotizar',  label: '<i class="bi bi-calculator me-1"></i>Ir al cotizador', action: function() { irAlCotizador('soporte'); } },
            { cls: 'demo',     label: '<i class="bi bi-arrow-left me-1"></i>Servicios', action: volverMenuPrincipal }
          ]);
        }, 300);
      }, 700);
    }, 550);
  }

  // ── 4. SISTEMAS DE VIDEOVIGILANCIA ──────────────────────────
  function flujoVideovigilancia() {
    typing(function() {
      addMsg('¡Excelente! Instalamos <strong>sistemas de videovigilancia profesional</strong> con cámaras HD/4K, visión nocturna y monitoreo desde tu celular.');
      typing(function() {
        addMsg('<strong>¿Las cámaras son para tu negocio o para tu hogar?</strong>');
        schedule(function() {
          addOptions([
            { label: '<i class="bi bi-building-fill me-1"></i>Para mi negocio o empresa', action: function() { camarasDetalle('negocio'); } },
            { label: '<i class="bi bi-house-door-fill me-1"></i>Para mi hogar', action: function() { camarasDetalle('hogar'); } },
            { label: '<i class="bi bi-chat-dots me-1"></i>Quiero asesoría directa', action: function() { openWhatsApp(WA_MESSAGES.videovigilancia); } }
          ]);
        }, 300);
      }, 700);
    }, 550);
  }

  function camarasDetalle(tipo) {
    typing(function() {
      if (tipo === 'negocio') {
        addMsg('Para negocios instalamos sistemas con <strong>múltiples cámaras</strong>, cobertura de puntos críticos, grabación DVR/NVR y acceso remoto multiusuario.');
      } else {
        addMsg('Para hogares configuramos cámaras con <strong>visión nocturna HD, alertas al celular y audio bidireccional</strong> para proteger a tu familia.');
      }
      typing(function() {
        addMsg('Podemos <strong>evaluar tu espacio</strong> y recomendarte el sistema ideal. ¿Cómo prefieres continuar?');
        schedule(function() {
          addActions([
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Escribir a George', action: function() { openWhatsApp(WA_MESSAGES.videovigilancia); } },
            { cls: 'cotizar',  label: '<i class="bi bi-calculator me-1"></i>Cotizar cámaras', action: function() { irAlCotizador('videovigilancia'); } },
            { cls: 'demo',     label: '<i class="bi bi-arrow-left me-1"></i>Servicios', action: volverMenuPrincipal }
          ]);
        }, 300);
      }, 700);
    }, 550);
  }

  // ── 5. SOLUCIONES TECNOLÓGICAS ──────────────────────────────
  function flujoSoluciones() {
    typing(function() {
      addMsg('En <strong>Soluciones Tecnológicas</strong> te acompañamos a modernizar tu negocio: automatización, correos corporativos, nube, respaldos y asesoría TI.');
      typing(function() {
        addMsg('Cuéntanos qué reto tecnológico tienes y George te ayudará a encontrar la mejor ruta.');
        schedule(function() {
          addActions([
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Solicitar asesoría', action: function() { openWhatsApp(WA_MESSAGES.soluciones); } },
            { cls: 'cotizar',  label: '<i class="bi bi-calculator me-1"></i>Ir al cotizador', action: function() { irAlCotizador('soluciones'); } },
            { cls: 'demo',     label: '<i class="bi bi-arrow-left me-1"></i>Servicios', action: volverMenuPrincipal }
          ]);
        }, 300);
      }, 700);
    }, 550);
  }

  // ── PÁGINA DE PRUEBA ($20.000 COP) ──────────────────────────
  function flujoPrueba() {
    typing(function() {
      addMsg('Si aún no tienes claro cómo quieres tu sitio, creamos una <strong>página de prueba por solo $20.000 COP</strong> con marca de agua de GioTech.');
      typing(function() {
        addMsg('Así ves el diseño real antes de decidirte, lo apruebas y luego lo publicamos con tu marca. <strong>Sin riesgos.</strong>');
        schedule(function() {
          addActions([
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Solicitar página de prueba', action: function() { openWhatsApp(WA_MESSAGES.prueba); } },
            { cls: 'demo',     label: '<i class="bi bi-eye me-1"></i>Ver demos', action: flujoOtrosDemos }
          ]);
        }, 300);
      }, 650);
    }, 500);
  }

  // ── FORMAS DE PAGO ──────────────────────────────────────────
  function flujoPagos() {
    typing(function() {
      addMsg('Aceptamos transferencias instantáneas por <strong>Nequi</strong>, <strong>Daviplata</strong> y <strong>Ualá</strong>.');
      typing(function() {
        addMsg('Trabajamos con un esquema transparente: <strong>50% al iniciar</strong> el proyecto y <strong>50% al entregarlo</strong> terminado y aprobado por ti.');
        schedule(function() {
          addActions([
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Consultar pagos', action: function() { openWhatsApp(WA_MESSAGES.pagos); } },
            { cls: 'cotizar',  label: '<i class="bi bi-credit-card me-1"></i>Ver sección pagos', action: function() { window.location.href = base + 'index.html#pagos'; } },
            { cls: 'demo',     label: '<i class="bi bi-arrow-left me-1"></i>Servicios', action: volverMenuPrincipal }
          ]);
        }, 300);
      }, 650);
    }, 500);
  }

  // ── ELEGIR LÍNEA DE WHATSAPP ────────────────────────────────
  function flujoLineasWhatsApp() {
    typing(function() {
      addMsg('Puedes escribirle directamente a <strong>George Moreno</strong> en cualquiera de nuestras dos líneas activas de WhatsApp:');
      schedule(function() {
        addActions([
          { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>+57 320 375 3954', action: function() { openWhatsApp(WA_MESSAGES.general); } },
          { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>+57 310 483 9052', action: function() { openWhatsApp(WA_MESSAGES.general, window.WA_NUMBER_SECONDARY); } }
        ]);
      }, 280);
    }, 500);
  }

  function volverMenuPrincipal() {
    typing(function() {
      addMsg('¡Claro! <strong>¿En qué más te puedo ayudar?</strong>');
      schedule(function() {
        addOptions(menuServiciosOpciones());
      }, 300);
    }, 480);
  }

  function ofrecerMasOpciones() {
    addOptions([
      { label: '<i class="bi bi-eye me-1"></i>Ver otros demos web', action: flujoOtrosDemos },
      { label: '<i class="bi bi-grid-3x3-gap me-1"></i>Explorar otros servicios', action: volverMenuPrincipal },
      { label: '<i class="bi bi-whatsapp me-1"></i>Elegir línea de WhatsApp para cotizar', action: flujoLineasWhatsApp }
    ]);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
