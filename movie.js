

const container = document.getElementById('container');
let search = document.getElementById('search');
let rslt = document.getElementById('results');
const btn = document.getElementById('btn');
const non = document.getElementById('non');

let key = "7ade27c5";



let displayMov = () => {
document.execCommand('enter');
if(search.value == ""){
non.style.display = "block";
non.innerHTML = `<h3 class="white center">Please enter a keyword.</h3>`;
}else{
non.style.display = "none";
rslt.classList.remove('hide');
let inp = search.value;
let url = `https://www.omdbapi.com/?apikey=${key}&s=${inp}`;

fetch(url)
  
  .then((resp) => resp.json())
  .then((data) =>{
if(data.Response == "False"){
  non.style.display = "block";
  non.innerHTML = `<h3 class="white center">No results found.</h3>`;
}else{

rslt.classList.remove('hide');
rslt.innerHTML= "";
data.Search.forEach(mov=>{

const movCont = document.createElement('div');
movCont.innerHTML = "";
movCont.classList.add('results');
movCont.innerHTML = `
<div class="image-cont">
<a class="link" href="info.html?id=${mov.imdbID}&t=${mov.Title}">
<img src="${mov.Poster}" class="image" alt="image not available">
</div>
<h3 class="center">${mov.Title}</h3>
<p class="white">Year: ${mov.Year}</p>
<p class="white">Type: ${mov.Type}</p>
</a>
`;

rslt.appendChild(movCont);
});
}
})

};
};

btn.addEventListener('click', displayMov);
window.addEventListener('load', displayMov);
