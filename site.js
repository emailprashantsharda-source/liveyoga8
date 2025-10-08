
// v2 build JS: calendly openers and checkout modal stub
function openCalendlyUrl(url){ window.open(url, '_blank'); if(window.gtag) gtag('event','book_trial',{method:'calendly'}); if(window.fbq) fbq('track','Lead'); }
document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('[data-calurl]').forEach(btn=>{
    btn.addEventListener('click', function(e){
      e.preventDefault();
      const url = btn.getAttribute('data-calurl');
      if(url) openCalendlyUrl(url);
    });
  });
  document.querySelectorAll('.openCheckout').forEach(btn=>{
    btn.addEventListener('click', function(e){
      e.preventDefault();
      alert('Checkout stub — integrate payment gateway (Stripe/Razorpay).');
    });
  });
});
