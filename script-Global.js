/*Defição de constatntes Global*/
let AsBuy = document.querySelectorAll('.As_buy');
let AsInvest = document.querySelectorAll(".As_Invest");
let perfil = localStorage.getItem("TypeCustomer");

/*Atribuição de Evento Global*/
document.querySelectorAll(".typeCustomer").forEach((a) => a.addEventListener('click', typeCustomerJs));

/*Load inicial local*/
/*Foot, menu*/
fetch("footer.html")
    .then(res => res.text())
    .then(html => document.getElementById("foot").innerHTML = html);

/*Salva em LocalStore o tipo de cliente*/
function typeCustomerJs(evento) {
    let valor = evento.currentTarget.dataset.customer;
    localStorage.setItem("TypeCustomer", valor);
}