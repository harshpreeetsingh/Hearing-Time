const dialog=document.getElementById('checkinDialog');
document.getElementById('checkin').addEventListener('click',()=>dialog.showModal());
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
document.querySelectorAll('[data-answer]').forEach(button=>button.addEventListener('click',()=>{const messages={good:'Nice. Keep giving your ears quiet moments between sessions.',tired:'Try a 10-minute quiet break before your next listening session.',ringing:'Pause loud audio now. If this keeps happening, consider speaking with a hearing professional.'};document.querySelector('.dialog-result').textContent=messages[button.dataset.answer];}));
document.getElementById('settings').addEventListener('click',event=>{const calm=document.body.classList.toggle('calm');event.currentTarget.setAttribute('aria-pressed',calm);event.currentTarget.textContent=calm?'☾':'☼';});
document.querySelector('.tip button').addEventListener('click',e=>e.currentTarget.closest('.tip').remove());
