/* The small band on the home page, and the cards in the opening. Each shows only on its own days, by India time, and then goes away by itself.
   data-from and data-until are the first and the last day. Nothing else on the page changes. */
(function(){var day=new Date(Date.now()+19800000).toISOString().slice(0,10);
[].forEach.call(document.querySelectorAll('.hband,.gate [data-from]'),function(e){e.hidden=day<e.getAttribute('data-from')||day>e.getAttribute('data-until')})})();
