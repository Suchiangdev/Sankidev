

let rslt = document.getElementById('results');
let key = "7ade27c5";
const para = new URLSearchParams(window.location.search);
const id = para.get('id');



let displayInfo = () => {

if(id == ""){
rslt.innerHTML = `<h3 class="results">No id found</h3>`;
}else{

let url = `https://www.omdbapi.com/?apikey=${key}&i=${id}`;

fetch(url)

  .then(resp => resp.json())
  .then(data =>{

rslt.innerHTML =`
<div class="img-cont">
<img src="${data.Poster}" class="image">
</div>
<h2 class="name">${data.Title}</h2>
<h4 class="info">Year: ${data.Year}</h4>
<h4 class="info">Released: ${data.Released}</h4>
<h4 class="info">Genre: ${data.Genre}</h4>
<h4 class="info">Country: ${data.Country}</h4>
<h4 class="info">Awards: ${data.Awards}</h4>
<h4 class="info">Ratings: ${data.imdbRatings}</h4>
<h4 class="info">Plot: ${data.Plot}</h4>

`;





})

};
};


window.addEventListener('load', displayInfo);
