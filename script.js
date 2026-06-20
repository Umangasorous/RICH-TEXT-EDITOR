const final = (cmd , value = false) =>{  
    if(value){
         document.execCommand(cmd,false,value);
    }
    document.execCommand(cmd);
}
const handlelink = () =>{
   const url = prompt("enter a url");
   final("createLink",url);
}
let cont = document.getElementById("content");
cont.addEventListener("mouseenter",() => {
 let anchor = document.querySelectorAll("a");
 console.log(anchor);
 anchor.forEach((anchor) =>{
    anchor.addEventListener("mouseenter",(e) =>{
        anchor.setAttribute("target","_blank");
        cont.setAttribute("contentEditable","false");
    })
 })
 anchor.forEach((anchor) =>{
    anchor.addEventListener("mouseleave",(e) =>{
        cont.setAttribute("contentEditable","true");
    })
 })
 
})
let filename = document.getElementById("filename");
const handleFileExport = (value) =>{
   if(value === 'new'){
    cont.innerHTML = "";
    filename.value = "untitled";

   }
   if(value === 'pdf'){
    html2pdf(cont).save(filename.value);
   }
    if(value === 'txt'){
        const extract = cont.innerText;
        const bloob = new Blob([extract]);
        const url = URL.createObjectURL(bloob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename.value + ".txt";
        a.click(); 
    }
}
let active = false;
let showcode = document.getElementById("showcode");
showcode.addEventListener("click",()=>{
    active = !active;
    showcode.dataset.active = active;
    if(active){
        cont.textContent = cont.innerHTML;
        cont.setAttribute("contenteditable","false");
    }
    else{
         cont.innerHTML = cont.textContent;
         cont.setAttribute("contenteditable","true");
    }
})