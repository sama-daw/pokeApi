
const searchInput = document.querySelector(".search input"); 
const searchBtn = document.querySelector("#getPoke"); 

async function fetchData (url){
   try{
     const response= await fetch(url); //promise based 3shan keda bst5dem await
     const values= await response.json(); 
    return values;
      }
   catch (error) {
    console.error("error heppenned", error);
      }

}


async function setData(pokemonName){
    let card = document.querySelector(".card");
    let charImg = document.querySelector(".sprite");
    let charId= document.querySelector(".num");
    let charName= document.querySelector(".name");
    let typesContainer= document.querySelector(".types");
    let metaSpans = document.querySelectorAll(".meta span");
    const apiLink = `https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`;
    let charResults = await fetchData(apiLink);


    charId.innerText= charResults.id;
    charName.innerText= charResults.name;
    charImg.setAttribute('src', charResults.sprites.other["dream_world"].front_default 
          || charResults.sprites.other["official-artwork"].front_default
          || charResults.sprites.front_default);
    typesContainer.innerHTML="";
    charResults.types.forEach((t)=>{
      let span= document.createElement("span");
     span.classList.add("badge", `type-${t.type.name}`)
     span.innerHTML= t.type.name;
     typesContainer.appendChild(span);
    });
      let height = charResults.height / 10;
    let weight = charResults.weight / 10;
    metaSpans[0].innerText = "Pokémon";
    metaSpans[1].innerText = `Ht ${height}m · Wt ${weight}kg`;

    card.style.display = "block"; 
       
}
searchBtn.addEventListener("click", () => {
  const pokemon = searchInput.value.trim();
  if (pokemon) {
    setData(pokemon);
  }
});

