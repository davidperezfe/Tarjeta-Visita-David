const shareButton=document.getElementById("shareButton");
const saveButton=document.getElementById("saveButton");
const standalone=window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;
if(!standalone)document.body.classList.add("browser-mode");

async function getVCardFile(){
  const response=await fetch("david-perez-fernandez.vcf");
  const blob=await response.blob();
  return new File([blob],"David-Perez-Fernandez.vcf",{type:"text/vcard"});
}
shareButton.addEventListener("click",async()=>{
  try{
    const file=await getVCardFile();
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      await navigator.share({files:[file],title:"David Pérez Fernández",text:"Contacto profesional de David Pérez Fernández"});
      return;
    }
    if(navigator.share){
      await navigator.share({title:"David Pérez Fernández",text:"Contacto profesional de David Pérez Fernández",url:window.location.href});
      return;
    }
    saveButton.click();
  }catch(error){
    if(error&&error.name==="AbortError")return;
    saveButton.click();
  }
});
if("serviceWorker"in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js"))}
