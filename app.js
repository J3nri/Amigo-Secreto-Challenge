// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo(){
    let amigoInput = document.getElementById('amigo');
    let nombreAmigo = amigoInput.value;
    
    if (nombreAmigo == ''){
        alert('Por favor, ingresa un Nombre.');
        return;
    }
    amigos.push(nombreAmigo);
    actualizarLista();

    amigoInput.value = '';

}
    function actualizarLista(){
        let lista = document.getElementById('listaAmigos');
        lista.innerHTML = '';

        for (let i= 0; i < amigos.length; i++){
            lista.innerHTML += `<li>${amigos[i]}</li>`;
        }
}
    function sortearAmigo(){
        if (amigos.length < 2){
            alert('Agrega al menos 2 amigos para poder sortear.');
            return;
        }
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSecreto = amigos[indiceAleatorio];

    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `El Amigo secreto es: <strong>${amigoSecreto}</strong>`;
    }
