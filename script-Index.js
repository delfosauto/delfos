/*Defição de constatntes local*/
const OpenPup = document.getElementById("seach");
let LogoMenu = document.getElementById("logoMenu");
let MenuDefaultLogo = document.getElementById("menu__default--logoID");
let MenuDefaultHero = document.querySelector(".menu__default-hero");

/*Função posição da página*/
window.addEventListener("scroll", () => {
        let posicion = window.scrollY;
        /*console.log("Posição atual:", posicion);*/
        if (posicion > 132) {
                LogoMenu.src = "imagens/logo_rev2.png";
                MenuDefaultLogo.src = "";
                MenuDefaultHero.style.backgroundColor = " rgba(250, 250, 250, 0.9)";
        }
        else if (posicion < 132) {
                LogoMenu.src = "";
                MenuDefaultLogo.src = "imagens/logo rev1.png";
                MenuDefaultHero.style.backgroundColor = " rgba(128, 128, 128, 0.3)";
        }
});




/*Atribuição de Evento*/
document.getElementById("hero__secction-grade--h2Up_ID").addEventListener('click', onchoise)
document.getElementById("hero__secction-grade--h2Down_ID").addEventListener('click', onchoise)
document.getElementById("menusanduiche").addEventListener('click', opemenu);


/*Created listcar page*/
//Elementos pagina
for (i = 0; i <= 2; i++) {
        document.getElementById("foto_" + i).src = "compras/" + BDInvest[i].IdSite + ".png";
        document.getElementById("fabri_" + i).innerText = carros[i].fabricante;
        document.getElementById("mod_" + i).innerText = carros[i].modelo;
        document.getElementById("versao_" + i).innerText = carros[i].versão;
        document.getElementById("ano_" + i).innerText = carros[i].ano;
        document.getElementById("km_" + i).innerText = carros[i].km;
        document.getElementById("gas_" + i).innerText = carros[i].fuel;
}
/*Oculta serviços */
function Mandrake(e) {
        switch (e) {
                case "hero__secction-service--divknowIDInv":
                        var DivKnow = document.getElementById("secction__moreInvest");
                        var DivKnowIcon = document.getElementById("secction__moreInvest--icon");
                        break
                case "hero__secction-service--divknowIDBuy":
                        var DivKnow = document.getElementById("secction__moreBuy");
                        var DivKnowIcon = document.getElementById("secction__moreBuy--icon");
                        break
        }
        var classDivKnow = DivKnow.classList;
        if (classDivKnow[1] == "divOculta") {
                DivKnow.classList.remove("divOculta");
                DivKnow.classList.add("divVisible");
                DivKnowIcon.innerText = "keyboard_arrow_up"
        }
        else {
                DivKnow.classList.remove("divVisible");
                DivKnow.classList.add("divOculta");
                DivKnowIcon.innerText = "keyboard_arrow_down"
        }

}

/*Transição de slides*/
let slides = document.querySelectorAll(".Art-slide");
let slidesAtual = 0
console.log("Total slides;"+slides);
console.log("segundo slides;"+slides[1]);
setInterval( ()=>{
slides[slidesAtual].classList.remove ("slideActive");
slidesAtual = (slidesAtual+1)%2
slides[slidesAtual].classList.add ("slideActive");
},5000);


/*Proxima pagina, ver todos */
function onchoise() {
        if (!perfil || perfil === "") {
                OpenPup.showModal()
        }
        else {
                window.location.href = "listcarbuy.html";
        }
}


