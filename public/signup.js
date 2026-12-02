  const form=document.getElementById("userform")
    form.addEventListener("submit",async(e)=>{
        e.preventDefault();
        console.log("form submitted")
        const formData=new FormData(e.target);
        const data=Object.fromEntries(formData.entries());
        console.log("Form data:" , data)
          try{
            const response=await fetch('http://localhost:3000/register',{
              method:'POST',
              headers:{
                'Content-Type':'application/json'
              },
              body: JSON.stringify (data)
            })
           console.log("Server responded:", response.status)
        
           const result=await response.json();
           console.log("response Data", result)
           if (response.ok) {
           alert("Registration successful!");
         window.location.href = "dashboard.html";
          } else {
         alert(result.message);
          }
            }

         catch(error){
            console.error("Fetch error:",error)
    }});
  