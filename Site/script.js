let carrinho = [];
function addcarrinho ( nome, preco) {
    carrinho.push({ nome, preco});
    alert(nome + " adicionado ao carrinho!");
}
function enviarwhats () {
    if (carrinho.length ===0) {
        alert("Seu carrinho está vazio!" );
        return;
    }
    let mensagem = "Olá, quero pedir:%0A";
    let total = 0;
    carrinho.forEach(item => {
        mensagem += `- ${item.nome} (R$${item.preco})%0A`;
        total += item.preco;
    });
    mensagem += `%0ATotal: R$${total}`;
    let numero = "5584921443589";
    let url = `https:/wa.me/5584921443589?text=Olá, Tudo Bem? Quero fazer meu pedido!`;
    window.open(url, "_blank");
}
const btnwhatsapp = document.getElementById("btnwhatsapp");
const btnpecaagora = document.getElementById("btnpecaagora");

function abrirWhatsApp() {
    const numero = "5584921443589";
    const mensagem = encodeURIComponent("Olá, Tudo Bem? Quero fazer meu pedido!");
    const url = `https://wa.me/5584921443589?text=${mensagem}`;
    window.open(url, "_blank");
}
btnwhatsapp.addEventListener("click", abrirWhatsApp);
btnpecaagora.addEventListener("click", abrirWhatsApp);
function abrircarrinho() {
    let carrinho = document.getElementById("carrinho");
    if (carrinho.style.display === "none") {
        carrinho.style.display = "block";
    } else {        
        carrinho.style.display = "none";
    }
    atualizarcarrinho();
}
function atualizarcarrinho() {
    const lista = document.getElementById("itens-carrinho");
    lista.innerHTML = "";
    let total = 0;
    carrinho.forEach((item, index) => {
        total += item.preco;
        const li = document.createElement("li");
        li.innerHTML = `
        <img src="https://img.freepik.com/fotos-premium/a-autentica-marmita-brasileira-mais-conhecida-como-marmitex-feita-com-comida-tradicional-do-brasil_496782-2499.jpg?semt=ais_hybrid&w=740&q=80" alt="${item.nome}" width="50">
        ${item.nome} - R$${item.preco}
        <button onclick="removerItem(${index})">Remover</button>
        `;
        lista.appendChild(li);
        function removerItem(index) {
            const lista = document.getElementById("itens-carrinho");
            const item = lista.children[index];
            lista.removeChild(item);
            atualizarcarrinho();
    } });
    document.getElementById("total").textContent = `Total: R$${total}`;
}
function abrirCarrinho() {
    document.getElementById('modal').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal').style.display = 'none';
}