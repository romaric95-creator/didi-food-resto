const taux = { usd: 0.0017, eur: 0.0015 };
const menu = [
{ nom: "Attiéké Poisson", cat: "africain", prixFcfa: 3500, img: "images/attieke-poisson.jpg", desc: "Poisson braisé accompagné d’attiéké frais" },
{ nom: "Poulet Braisé", cat: "africain", prixFcfa: 4000, img: "images/poulet-braise.jpg", desc: "Poulet mariné aux épices maison" },
{ nom: "Burger Gourmet", cat: "moderne", prixFcfa: 4500, img: "images/burger-gourmet.jpg", desc: "Burger au steak et fromage fondant" },
{ nom: "Jus Naturel", cat: "boisson", prixFcfa: 1500, img: "images/jus-naturel.jpg", desc: "Bissap, gingembre ou ananas" }
];


function convertirPrix(fcfa) {
const usd = (fcfa * taux.usd).toFixed(2);
const eur = (fcfa * taux.eur).toFixed(2);
return `${fcfa} FCFA | ${usd} $ | ${eur} €`;
}


function afficherMenu(data) {
const container = document.getElementById('menu-items');
container.innerHTML = "";
data.forEach(plat => {
const div = document.createElement("div");
div.className = "menu-card";
div.innerHTML = `<img src="${plat.img}" alt="${plat.nom}"><div class="menu-info"><h3>${plat.nom}</h3><p>${plat.desc}</p><span>${convertirPrix(plat.prixFcfa)}</span></div>`;
container.appendChild(div);
});
}


function filterMenu(categorie) {
afficherMenu(categorie === 'all' ? menu : menu.filter(plat => plat.cat === categorie));
}


function reserver() {
alert("Réservation Didi-food 📞 +225 0586560199");
}


document.addEventListener("DOMContentLoaded", () => {
afficherMenu(menu);
});