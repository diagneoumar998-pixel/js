// navigation
function afficher(id){
    document.querySelectorAll('section').forEach(sec => sec.style.display = 'none');
    document.getElementById(id).style.display = 'block';


}
afficher('app1');

function verifierPair(){
    let n=document.getElementById('nbPair').value;
    let res=(n==="")?'Entrer un nombre😒' 
    :(n%2===0)?`${n} est pair ✅`
    :`${n} est impair ❌`;
    document.getElementById('resPair').textContent=res; 

} 