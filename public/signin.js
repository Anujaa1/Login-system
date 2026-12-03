const userform=document.getElementById('userform')
userform.addEventListener("submit",async(e)=>{
    e.preventDefault();
    const formData=new FormData(e.target);
    const data=Object.fromEntries(formData.entries());
    try{
        const response=await fetch('http://localhost:3000/signin',{
            method: 'POST',
            headers:{
            'Content-Type':'application/json'
            },
            body: JSON.stringify(data)
        })
        const result=await response.json();
        if(response.ok){
            sessionStorage.setItem("username",result.username);
            window.location.href="dashboard.html" ;
               }else{
                alert(result.message);
               }
    }
    catch(error){
        console.error("Error",error)
    }
})