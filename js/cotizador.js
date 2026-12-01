// js/cotizador.js - GioTech — Soluciones Tecnológicas (Cotizador dinámico para 5 servicios)
(function() {
  'use strict';

  var OPCIONES_POR_CATEGORIA = {
    web: {
      titulo: '2. Funcionalidades web que te interesan',
      items: [
        'SEO optimizado',
        'Blog o noticias',
        'Galería de fotos',
        'Formulario de contacto',
        'Integración con WhatsApp',
        'Sistema de reservas',
        'Pagos en línea',
        'Multi-idioma'
      ]
    },
    app: {
      titulo: '2. Módulos o características para tu aplicación',
      items: [
        'Panel administrativo',
        'Roles y usuarios',
        'Gestión de inventario',
        'Pedidos y facturación',
        'Reportes y estadísticas',
        'Integración con WhatsApp / APIs',
        'Versión móvil / PWA',
        'Respaldos en la nube'
      ]
    },
    soporte: {
      titulo: '2. Tipo de soporte o mantenimiento requerido',
      items: [
        'Mantenimiento preventivo',
        'Optimización / limpieza de PC',
        'Instalación de software / SO',
        'Eliminación de virus',
        'Configuración de red / WiFi',
        'Recuperación de datos',
        'Atención remota',
        'Visita presencial'
      ]
    },
    videovigilancia: {
      titulo: '2. Características para tu sistema de videovigilancia',
      items: [
        'Cámaras HD / 4K',
        'Visión nocturna',
        'Monitoreo desde celular',
        'Grabación DVR / NVR',
        'Detección de movimiento',
        'Audio bidireccional',
        'Para negocio / empresa',
        'Para hogar'
      ]
    },
    soluciones: {
      titulo: '2. Áreas de interés para tu solución tecnológica',
      items: [
        'Automatización de procesos',
        'Dominio y correo corporativo',
        'Respaldos en la nube',
        'Seguridad informática',
        'Asesoría de equipos y redes',
        'Transformación digital'
      ]
    }
  };

  function getCategoria(val) {
    if (!val || val.indexOf('web_') === 0) return 'web';
    if (val.indexOf('app_') === 0) return 'app';
    if (val === 'soporte') return 'soporte';
    if (val === 'videovigilancia') return 'videovigilancia';
    return 'soluciones';
  }

  function renderOpciones(categoria) {
    var cfg = OPCIONES_POR_CATEGORIA[categoria] || OPCIONES_POR_CATEGORIA.web;
    var titleEl = document.getElementById('extrasTitle');
    var container = document.getElementById('extrasContainer');
    if (!container) return;

    if (titleEl) titleEl.textContent = cfg.titulo;
    container.innerHTML = '';

    cfg.items.forEach(function(item) {
      var label = document.createElement('label');
      label.className = 'checkbox-item';

      var input = document.createElement('input');
      input.type = 'checkbox';
      input.className = 'extra-check';
      input.value = item;
      input.addEventListener('change', actualizarResumen);

      var span = document.createElement('span');
      span.textContent = item;

      label.appendChild(input);
      label.appendChild(span);
      container.appendChild(label);
    });
  }

  function getExtrasSeleccionados() {
    var extras = [];
    document.querySelectorAll('.extra-check:checked').forEach(function(cb) {
      extras.push(cb.value);
    });
    return extras;
  }

  function actualizarResumen() {
    var select = document.getElementById('tipoServicio');
    var descEl = document.getElementById('descripcion');
    var rs = document.getElementById('resumenSection');
    var rp = document.getElementById('resumenPlaceholder');
    if (!select || !rs || !rp) return;

    var tipoVal = select.value;
    var tipoText = tipoVal ? select.options[select.selectedIndex].text : '';
    var extras = getExtrasSeleccionados();
    var desc = descEl ? descEl.value.trim() : '';

    if (tipoVal || extras.length > 0 || desc) {
      rs.style.display = 'block';
      rp.style.display = 'none';

      document.getElementById('tipoResult').textContent = tipoText || 'Servicio por definir';

      var extrasEl = document.getElementById('extrasResult');
      extrasEl.innerHTML = '';
      if (extras.length > 0) {
        var strong = document.createElement('strong');
        strong.style.color = 'var(--text-strong)';
        strong.textContent = 'Opciones seleccionadas:';
        extrasEl.appendChild(strong);
        extrasEl.appendChild(document.createElement('br'));
        extrasEl.appendChild(document.createTextNode(extras.join(', ')));
      }

      var descResultEl = document.getElementById('descResult');
      if (descResultEl) {
        if (desc) {
          descResultEl.style.display = 'block';
          descResultEl.textContent = 'Detalle: ' + desc;
        } else {
          descResultEl.style.display = 'none';
          descResultEl.textContent = '';
        }
      }
    } else {
      rs.style.display = 'none';
      rp.style.display = 'block';
    }
  }

  function enviarSolicitud() {
    var select = document.getElementById('tipoServicio');
    var descEl = document.getElementById('descripcion');
    if (!select) return;

    var tipoVal = select.value;
    var tipoText = tipoVal ? select.options[select.selectedIndex].text : 'Servicio personalizado';
    var extras = getExtrasSeleccionados();
    var desc = descEl ? descEl.value.trim() : '';

    var msg = 'Hola George, quiero solicitar una cotización en GioTech - Soluciones Tecnológicas.\n\n';
    msg += 'Servicio: ' + tipoText;
    if (extras.length > 0) {
      msg += '\nOpciones de interés: ' + extras.join(', ');
    }
    if (desc) {
      msg += '\n\nDescripción: ' + desc;
    }
    msg += '\n\nQuedo atento a su propuesta. ¡Gracias!';

    openWhatsApp(msg);
    if (typeof window.mostrarToast === 'function') {
      window.mostrarToast('¡Solicitud lista en WhatsApp!', 'success');
    }
  }

  document.addEventListener('DOMContentLoaded', function() {
    var select = document.getElementById('tipoServicio');
    var descEl = document.getElementById('descripcion');
    var btnEnviar = document.getElementById('btnEnviarSolicitud');
    if (!select) return;

    renderOpciones('web');

    select.addEventListener('change', function() {
      renderOpciones(getCategoria(this.value));
      actualizarResumen();
    });

    if (descEl) {
      descEl.addEventListener('input', actualizarResumen);
    }

    if (btnEnviar) {
      btnEnviar.addEventListener('click', enviarSolicitud);
    }
  });

  window.actualizarResumen = actualizarResumen;
  window.enviarSolicitud = enviarSolicitud;
})();
