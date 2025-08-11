// Small script: mobile menu toggle + update year + contact example
function setupNav(toggleId, navId){
  const t = document.getElementById(toggleId);
  const n = document.getElementById(navId);
  if(!t || !n) return;
  t.addEventListener('click', ()=>{
    const visible = n.style.display === 'flex' || n.style.display === 'block';
    n.style.display = visible ? 'none' : 'flex';
  });
}

setupNav('navToggle','mainNav');
setupNav('navToggle2','mainNav2');
setupNav('navToggle3','mainNav3');

// Set copyright years
const y = new Date().getFullYear();
['year','year2','year3'].forEach(id=>{const e=document.getElementById(id); if(e) e.textContent = y});

// Contact form example — opens default email client with the message
function handleContact(evt){
  evt.preventDefault();
  const f = evt.target;
  const name = f.name.value.trim();
  const email = f.email.value.trim();
  const message = f.message.value.trim();
  const subject = encodeURIComponent('Message from ' + name);
  const body = encodeURIComponent('From: ' + name + ' ('+email+')\n\n' + message);
  window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
}