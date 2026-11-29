  const form=document.getElementById("userform")
    form.addEventListener("submit",async(e)=>{
        e.preventDefault();
        const formData=new FormData(e.target);
        const data=Object.fromEntries(formData.entries());
          
    }
)