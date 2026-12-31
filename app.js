let installPrompt=null;
const installBtn=document.getElementById('installBtn');
const installText=document.getElementById('installText');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;installBtn.hidden=false;installText.textContent='يمكن تثبيت أبو البحار كتطبيق على هذا الجهاز.';});
installBtn.addEventListener('click',async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installBtn.hidden=true;});
window.addEventListener('appinstalled',()=>{installBtn.hidden=true;installText.textContent='تمت إضافة أبو البحار إلى جهازك.';});
if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
