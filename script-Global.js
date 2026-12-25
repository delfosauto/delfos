/*Defição de constatntes Global*/
let AsBuy = document.querySelectorAll('.As_buy');
let AsInvest = document.querySelectorAll(".As_Invest");
let perfil = localStorage.getItem("TypeCustomer");

/*Atribuição de Evento Global*/
document.querySelectorAll(".typeCustomer").forEach((a) => a.addEventListener('click', typeCustomerJs));

/*Load inicial local*/
/*Foot, menu*/
console.log(window.innerHeight)
console.log(window.innerWidth)
document.getElementById("iscaScreem").innerHTML =
    "Altura: " + window.innerHeight + "px<br>" +
    "Largura: " + window.innerWidth + "px";

fetch("footer.html")
    .then(res => res.text())
    .then(html => document.getElementById("foot").innerHTML = html);

fetch("menu.html")
    .then(res => res.text())
    .then(htmlM => {
        document.getElementById("menuNav").innerHTML = htmlM;
        document.getElementById("menusanduiche").addEventListener('click', opemenu);
    })

//Funções MENU
function opemenu() {
    setTimeout(() => {
        document.getElementById("menu").style.display = `block`;
    }, 100);
}
function ofmenu() {
    document.getElementById("menu").style.display = `none`;
    document.getElementById("mascara").style.display = `none`;
    document.getElementById("seach").style.display = 'none';
}

/*Salva em LocalStore o tipo de cliente*/
function typeCustomerJs(evento) {
    let valor = evento.currentTarget.dataset.customer;
    localStorage.setItem("TypeCustomer", valor);
}