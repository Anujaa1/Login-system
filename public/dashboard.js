const username=sessionStorage.getItem("username")
const greeting=document.getElementById('greeting');
if(username){
    greeting.textContent=`Hi, ${username}!`;
    console.log("Hello");
}else{
    window.location.href="signin.html";
}