const valorContadorTxt = document.getElementById('valorContador');

const btnIncrementar = document.getElementById('btnIncrementar');

const btnDecrementar = document.getElementById('btnDecrementar');

const campoTexto = document.getElementById('campoTexto');

const contagemCaracteres = document.getElementById('contagemCaracteres');

const tipoLista = document.getElementById('tipoLista');

const btnAdicionarLista = document.getElementById('btnAdicionarLista');

const areaConteudo = document.getElementById('areaConteudo');

const btnReset = document.getElementById('btnReset');

let contador = 0;

btnIncrementar.addEventListener('click', () => {
    contador++;
    valorContadorTxt.innerText = contador;
});

btnDecrementar.addEventListener('click', () => {
    if (contador > 0) {
        contador--;
        valorContadorTxt.innerText = contador;
    } else {
        alert("O contador já está em zero!");
    }
});

campoTexto.addEventListener('input', () => {
    const textoSemEspacos = campoTexto.value.replace(/\s+/g, '');
    contagemCaracteres.innerText = textoSemEspacos.length;
});

campoTexto.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && campoTexto.value.trim() !== "") {
        const novoParagrafo = document.createElement('p');
        novoParagrafo.innerText = campoTexto.value;
        areaConteudo.appendChild(novoParagrafo);
        campoTexto.value = "";
        contagemCaracteres.innerText = 0;
    }
});

btnAdicionarLista.addEventListener('click', () => {
    const tag = tipoLista.value;
    const novaLista = document.createElement(tag);
    
    for (let i = 1; i <= 3; i++) {
        const li = document.createElement('li');
        li.innerText = `Item de exemplo ${i}`;
        novaLista.appendChild(li);
    }
    
    areaConteudo.appendChild(novaLista);
});

btnReset.addEventListener('click', () => {
    contador = 0;
    valorContadorTxt.innerText = 0;
    campoTexto.value = "";
    contagemCaracteres.innerText = 0;
    areaConteudo.innerHTML = "";
});