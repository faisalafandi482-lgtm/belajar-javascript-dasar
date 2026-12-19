const sections = document.querySelectorAll("main section");
const links = document.querySelectorAll("nav a");

console.log("jumlah section tahun:", sections.length);
console.log("jumlah link tahun:", links.length);


function tampilkantahun(idtarget){
    sections.forEach((sec) => {
        if (sec.id === idtarget) {
            sec.style.display = "block";
        } else {
            sec.style.display = "none";
        }
    });
}

links.forEach((link) =>{
    link.addEventListener("click", (event) => {
        event.preventDefault();
        const targetid = link.getAttribute("href").replace("#", "");
        tampilkantahun(targetid);
    })
})