document.getElementById("contact").addEventListener("submit",e=>{
  e.preventDefault();
  const f=e.target,s=encodeURIComponent(f.sujet.value),
  b=encodeURIComponent(`Nom : ${f.nom.value}\nEmail : ${f.email.value}\n\n${f.message.value}`);
  window.location.href=`mailto:abderrahmenktarii@gmail.com?subject=${s}&body=${b}`;
});
