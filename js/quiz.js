const questions=[
["Que signifie HTML ?",["HyperText Markup Language","High Tech Modern Language","HyperTransfer Markup Link"],0],
["Quelle balise définit le contenu principal d'une page ?",["<main>","<section>","<aside>"],0],
["Quelle propriété CSS change la couleur du texte ?",["font-color","color","text-style"],1],
["Quelle balise sémantique représente le pied de page ?",["<bottom>","<footer>","<end>"],1],
["Comment relier un fichier CSS externe ?",["<style src=\"a.css\">","<link rel=\"stylesheet\" href=\"a.css\">","<css href=\"a.css\">"],1],
["Quel mot-clé JavaScript déclare une constante ?",["var","let","const"],2],
["Quelle méthode sélectionne un élément par son id ?",["getElementById","querySelectorAll","getElementsByTag"],0],
["Quelle balise crée un lien hypertexte ?",["<link>","<a>","<href>"],1],
["Que signifie CSS ?",["Cascading Style Sheets","Creative Style System","Computer Style Syntax"],0],
["Quel attribut décrit une image pour l'accessibilité ?",["title","alt","name"],1],
["Quelle balise définit la navigation principale ?",["<nav>","<menu-bar>","<header-links>"],0],
["Quel opérateur JavaScript compare valeur ET type ?",["==","===","="],1]
];
const form=document.getElementById("quiz");
questions.forEach((q,i)=>{
  const d=document.createElement("div");d.className="question";
  d.innerHTML=`<p>${i+1}. ${q[0]}</p>`+q[1].map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${o.replace(/</g,"&lt;")}</label>`).join("");
  form.insertBefore(d,document.getElementById("valider"));
});
form.addEventListener("submit",e=>{
  e.preventDefault();
  let score=0,html="";
  questions.forEach((q,i)=>{
    const c=form.querySelector(`input[name=q${i}]:checked`);
    const bon=c&&Number(c.value)===q[2];
    if(bon)score++;
    html+=`<li class="${bon?"ok":"ko"}">${i+1}. ${bon?"Correct":"Incorrect"} — réponse : ${q[1][q[2]].replace(/</g,"&lt;")}</li>`;
  });
  const r=document.getElementById("resultat");
  r.innerHTML=`<h2>Note : ${score} / ${questions.length}</h2><ol>${html}</ol>`;
  r.style.display="block";r.scrollIntoView({behavior:"smooth"});
});
