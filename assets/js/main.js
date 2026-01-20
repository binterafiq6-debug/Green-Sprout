document.addEventListener('DOMContentLoaded',function(){
  // set year
  const y = new Date().getFullYear();
  const el = document.getElementById('year');
  if(el) el.textContent = y;

  // mobile nav toggle
  const nav = document.getElementById('mainNav');
  const btn = document.getElementById('navToggle');
  if(btn && nav){
    btn.addEventListener('click',()=>{
      nav.classList.toggle('open');
    });
  }

  // contact form demo handler
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Thanks! This demo does not send messages. Integrate a backend to receive submissions.');
      form.reset();
    });
  }
});
