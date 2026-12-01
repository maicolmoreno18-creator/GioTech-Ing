// js/whatsapp.js - GioTech — Soluciones Tecnológicas
var WA_NUMBER = '573203753954';
var WA_NUMBER_SECONDARY = '573104839052';

function openWhatsApp(msg, customNumber) {
  var text = msg || WA_MESSAGES.general;
  var target = customNumber || WA_NUMBER;
  var url = 'https://wa.me/' + target + '?text=' + encodeURIComponent(text);
  window.open(url, '_blank', 'noopener,noreferrer');
}

var WA_MESSAGES = {
  general:        'Hola, vi la página de GioTech - Soluciones Tecnológicas y quiero más información.',
  informativa:    'Hola, vi el demo de página informativa de GioTech y quiero algo similar para mi negocio.',
  landing:        'Hola, vi el demo de landing page de GioTech y me interesa una para mi negocio.',
  tienda:         'Hola, vi el demo de tienda online de GioTech y quiero vender mis productos por internet.',
  sistema:        'Hola, vi el demo de sistema web de GioTech y necesito una solución personalizada.',
  restaurante:    'Hola, vi el demo de restaurante de GioTech y quiero algo similar para mi negocio.',
  negocio:        'Hola, vi el demo de negocio local de GioTech y quiero una página para mi empresa.',
  personalizado:  'Hola, quiero desarrollar un proyecto personalizado con GioTech.',
  prueba:         'Hola, me interesa una página de prueba ($20.000 COP) para ver cómo quedaría mi sitio web. ¿Podrían asesorarme?',
  aplicaciones:   'Hola, me interesa el servicio de Desarrollo de Aplicaciones con GioTech. ¿Podrían darme más información?',
  soporte:        'Hola, necesito Soporte Técnico y Mantenimiento. ¿Podrían ayudarme?',
  videovigilancia:'Hola, me interesa el servicio de Sistemas de Videovigilancia (cámaras de seguridad). ¿Podrían darme más información?',
  camaras:        'Hola, me interesa el servicio de Sistemas de Videovigilancia (cámaras de seguridad). ¿Podrían darme más información?',
  soluciones:     'Hola, me interesa recibir asesoría en Soluciones Tecnológicas para mi negocio. ¿Podrían ayudarme?',
  pagos:          'Hola, tengo dudas sobre los métodos y condiciones de pago. ¿Podrían ayudarme?',
  pregunta:       'Hola, tengo una pregunta sobre los servicios de GioTech.'
};

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('[data-wa]').forEach(function(el) {
    el.addEventListener('click', function(e) {
      e.preventDefault();
      var key = this.getAttribute('data-wa');
      var num = this.getAttribute('data-wa-num') === 'secondary' ? WA_NUMBER_SECONDARY : WA_NUMBER;
      openWhatsApp(WA_MESSAGES[key] || WA_MESSAGES.general, num);
    });
  });
});
