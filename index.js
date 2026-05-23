console.log("Hello World");

const judul = document.getElementById("judul");
const  halo = "hello world"
// judul.textContent = halo;
judul.classList.toggle("merah");


const tombol = document.getElementById("tombol");
// function kuning(){
//     judul.classList.toggle("kuning");
// }

const body = document.getElementById("body");
const kuning = () =>{
    body.classList.toggle("modegelap");
}
// body.classList.toggle("modegelap");
tombol.addEventListener('click', kuning)

const input = document.getElementById("input");

input.addEventListener('input',(e)=>{
    judul.textContent = e.target.value;
})

const lebar = window.innerHeight;

window.addEventListener('scroll',()=>{
    if(window.scrollY > lebar){
        body.classList.toggle("modegelap");
    }
})