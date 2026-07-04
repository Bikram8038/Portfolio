
  const scriptURL = 'https://script.google.com/macros/s/AKfycbwYorscVLjj9tpyBd51V0UnrJ94jmI3OrFD8hE0RsOZGEOxLm9KoUDlZ3YdIhNL6m5WZQ/exec'
  const form =document.forms['submit-to-google-sheet'];
  const msg=document.getElementById("msg");

  form.addEventListener('submit', e => {
    e.preventDefault()
    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
      .then(response =>{
        msg.innerHTML="Message sent successfully"
        setTimeout(function() {
            msg.innerHTML="";
          },5000)
          form.reset()
      })
      .catch(error => console.error('Error!', error.message))
  })