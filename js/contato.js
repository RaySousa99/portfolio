// Botão copiar e-mail da página de contato
const b=document.getElementById("copy"),l=document.getElementById("copyLbl"),m=document.getElementById("mailTxt").textContent;
b&&b.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(m);l.textContent="Copiado!"}catch(e){location.href="mailto:"+m}setTimeout(()=>l.textContent="Copiar",2000)});
