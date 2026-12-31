/* The Lok Adalat page: dates that have gone by are marked, so nobody follows an old date. Uses India time. */
(function(){var d=document,day=new Date(Date.now()+19800000).toISOString().slice(0,10),hi=d.documentElement.lang==='hi';
[].forEach.call(d.querySelectorAll('[data-until]'),function(e){if(day>e.getAttribute('data-until')){e.style.opacity=.6;var s=e.querySelector('span');if(s)s.textContent+=hi?' (यह तारीख़ निकल चुकी है)':' (this date has passed)'}});
[].forEach.call(d.querySelectorAll('[data-over]'),function(e){if(day>e.getAttribute('data-over'))e.hidden=false})})();
