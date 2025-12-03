(function(){
  function validateLogin(form){
    const u = form.querySelector('#username');
    const p = form.querySelector('#password');
    let ok = true;
    [u,p].forEach(input => { input.style.borderColor = '#ddd'; });
    if(!u.value || u.value.length < 3){ u.style.borderColor = 'crimson'; ok = false; }
    if(!p.value || p.value.length < 6){ p.style.borderColor = 'crimson'; ok = false; }
    if(!ok){ alert('Please provide a valid username (min 3 chars) and password (min 6 chars).'); }
    return ok;
  }

  function attach(){
    const loginForm = document.getElementById('loginForm');
    if(loginForm){
      loginForm.addEventListener('submit', function(e){
        if(!validateLogin(loginForm)) e.preventDefault();
      });
    }
    const signup = document.querySelector('form[action="#"]');
    if(signup && signup.querySelector('input[name="confirm"]')){
      signup.addEventListener('submit', function(e){
        const pwd = signup.querySelector('input[name="password"]').value;
        const conf = signup.querySelector('input[name="confirm"]').value;
        if(pwd.length < 6 || pwd !== conf){
          alert('Password must be at least 6 characters and match confirmation.');
          e.preventDefault();
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', attach);
})();
