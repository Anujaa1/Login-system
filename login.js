  const form=document.getElementById("userform")
    form.addEventListener("submit",async(e)=>{
        e.preventDefault();
        const formData=new FormData(e.target);
        const data=Object.fromEntries(formData.entries());
          try{
            const response=await fetch('http://localhost:3000/register',{
              method:'POST',
              headers:{
                'Content-Type':'application/json'
              },
              body: JSON.stringify (data)
            })
           
           console.log("Status:",response.status);
           const result=await response.json();
           console.log(result);
            }

         catch(error){
            console.error("Fetch error:",error)
    }});
  