window.addEventListener("scroll", function() {
    console.log("Posição atual:", window.scrollY);
});

/*Defição de constatntes local*/
const OpenPup = document.getElementById("seach");

/*Atribuição de Evento*/
document.getElementById("hero__secction-grade--h2Up_ID").addEventListener('click',onchoise)
document.getElementById("hero__secction-grade--h2Down_ID").addEventListener('click',onchoise)
document.getElementById("menusanduiche").addEventListener('click', opemenu);



/*Created listcar page*/
//Elementos pagina
for (i = 0; i <= 3; i++) {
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

/*Proxima pagina, ver todos */
function onchoise() {
    if (!perfil || perfil === "") {
        OpenPup.showModal()
    }
    else {
        window.location.href = "listcarbuy.html";
    }
}

  
