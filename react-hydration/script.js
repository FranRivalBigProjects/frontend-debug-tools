const res=document.getElementById('res');
function run(){
  const txt=document.getElementById('input').value||'';
  const lines = txt ? txt.split('\n').length : 0;
  let msg = 'Lines analyzed: ' + lines + '\n';
  if(txt.toLowerCase().includes('cors')) msg += 'Likely CORS misconfiguration.';
  else if(txt.toLowerCase().includes('mime')) msg += 'MIME type mismatch detected.';
  else if(txt.toLowerCase().includes('undefined')) msg += 'Undefined variable or null reference.';
  else if(txt.toLowerCase().includes('hydration')) msg += 'React hydration mismatch.';
  else if(txt.toLowerCase().includes('css')) msg += 'Stylesheet not loaded properly.';
  else msg += 'General frontend error.';
  res.innerText = msg;
}