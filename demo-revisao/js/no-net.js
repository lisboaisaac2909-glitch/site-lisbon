/* SÓ PARA REVISÃO VISUAL: corta qualquer chamada ao banco de verdade */
(function(){var f=window.fetch;window.fetch=function(u,o){var s=String(u&&u.url||u);if(/supabase\.co|\/functions\/v1|\/rest\/v1/.test(s))return Promise.resolve(new Response('[]',{status:200,headers:{'Content-Type':'application/json'}}));return f.apply(this,arguments)};
try{navigator.serviceWorker&&(navigator.serviceWorker.register=function(){return Promise.reject(new Error('demo'))})}catch(e){}
try{localStorage.clear()}catch(e){}})();
