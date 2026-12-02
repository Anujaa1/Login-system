const userform=document.getElementById('userform')
form.addEventListener("signin",async(e)=>{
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
    }
    catch(error){
        console.error("Error",error)
    }
})