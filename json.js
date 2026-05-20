const titulo =document.querySelector('#titulo');
const titulo =document.querySelector('#btn-mudar');

//#-> id
//. ->classe 
botao.addEventListener ('click',  ()=> {
    titulo.innerText = "DOM Manipulado com sucesso!"; 
    titulo.style.color = "purple";
    document.body.style.backgroundColor ="#f0f0f0"; 
});