const loginButton = document.querySelector(".login-btn");
const headerButtons = document.querySelectorAll(".header-btn")
const registerButton = document.querySelector(".register-btn");
const formTitle = document.querySelector(".form-title");
const loginForm = document.querySelector(".login-form");
const registerForm = document.querySelector(".register-form");
const eyeButtons = document.querySelectorAll(".eye-btn");
const navigateLinks = document.querySelectorAll(".navigate-link");
const alertText = document.querySelectorAll(".alert-text")

// etbarsangiforme login


const loginEmailinput = document.getElementById("login-email-input")
const loginEmailpassword =document.getElementById("login-email-alert")

const loginpasswordinput = document.getElementById("login-password-input")
const logipasswordalert =document.getElementById("login-password-alert")




// register element//
const registerEmailinput= document.getElementById("register-email-input")
const registerEmailalert = document.getElementById("register-email-alert")
const registerpassworinput=document.getElementById("register-password-input")
const registerpassworalert =document.getElementById("register-password-alert")





//VALIDATE CONFIRM ELEMENT
registeConfitminput= document.getElementById("register-confirm-password-input")
registeConfirmaletr= document.getElementById("register-confirm-password-alert")


registerButton.addEventListener("click", ()=>{
    formTitle.innerHTML= "registerForm";
    registerButton.classList.add("active")
    loginButton.classList.remove("active")


    registerForm.classList.add("active")
    loginForm.classList.remove("active")

    loginButton.addEventListener('click', ()=>{
        formTitle.innerHTML= "loginForm";


        loginButton.classList.add("active");
        registerButton.classList.remove('active')



        loginForm.classList.add('active')
        registerForm.classList.remove('active')



        

            })
      
    })
          eyeButtons.forEach(eye =>{
            eye.addEventListener('click', ()=>{
                   const input = eye.closest('.input-box, .password-box-inner').querySelector('input');
                if(input.type === "password"){
                  input.type ="text";

                  eye.firstElementChild.classList.replace("fa-eye" ,"fa-eye-slash")
                }else{
                    input.type ="password"

                    eye.firstElementChild.classList.replace("fa-eye-slash", "fa-eye")
                }  
        })
})


navigateLinks.forEach((link) => {

    link.addEventListener("click" , (e) => {

        e.preventDefault;
        const dataLink = link.dataset.link;
       if( dataLink === "register"){
        registerButton.click()

       }else if(dataLink === "login"){
        loginButton.click();

       }
        

    })

})

//etbersangi forme login


loginForm.addEventListener('submit' ,(e)=>{
    if(!validFormlogin){
     e.preventDefault();
    }
})


loginEmailinput.addEventListener('input', ()=>{
    emailFormat =   /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if(!loginEmailinput.value.match(emailFormat)){
      loginEmailinput.classList.add("wrong-input")
      loginEmailpassword.innerText= "Enter valid email baby😒"
        
    }else{
          loginEmailinput.classList.remove("wrong-input")
      loginEmailpassword.innerText= ""
        
    }
      
        
    
})


loginpasswordinput.addEventListener('input', ()=>{
    if(loginpasswordinput.value.length < 6){
        logipasswordalert.innerText= "enter mor than 6 charackter"

    }else{
        logipasswordalert.innerText=""
    }
})




//forme login

const validFormlogin=()=>{

       emailFormat =   /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if(!loginEmailinput.value.match(emailFormat)){
      loginEmailinput.classList.add("wrong-input")
      loginEmailpassword.innerText= "Enter valid email baby😒"
        return false
    }else{
          loginEmailinput.classList.remove("wrong-input")
      loginEmailpassword.innerText= ""
        
    }



    // password validation

     if(loginpasswordinput.value.length < 6){
        logipasswordalert.innerText= "enter mor than 6 charackter"
        return false

    }else{
        logipasswordalert.innerText=""
    }
      
    return true
}


registerEmailinput.addEventListener("input", ()=>{

   emailFormat =   /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if(!registerEmailinput.value.match(emailFormat)){
      registerEmailinput.classList.add("wrong-input")
      registerEmailalert.innerText= "Enter valid email baby😒"
        
    }else{
          registerEmailinput.classList.remove("wrong-input")
      registerEmailalert.innerText= ""
        
    }
      
        
    
})



// validate registerpassword


registerpassworinput.addEventListener('input', ()=>{

    
     if(registerpassworinput.value.length < 6){
        registerpassworalert.innerText= "enter mor than 6 charackter";
        return false

    }else{
    registerpassworalert.innerText="";
    }
      
  return true


})


registeConfitminput.addEventListener('input', ()=>{
       
     if(registeConfitminput.value.length < 6){
        registeConfirmaletr.innerText= "enter mor than 6 charackter";
        return false

    }else if(registeConfitminput.value !==registerpassworinput.value){
        registeConfirmaletr.innerText="password dont match😒"
    }
    else{
    registeConfirmaletr.innerText="";
    }
      




})



// singup forme regester

registerForm.addEventListener("submit", (e)=>{
    if(!validateRegisterForm()){
        e.preventDefault;

    }
})

const validateRegisterForm = ()=>{

    

  emailFormat =   /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if(!loginEmailinput.value.match(emailFormat)){
      loginEmailinput.classList.add("wrong-input")
      loginEmailpassword.innerText= "Enter valid email baby😒"
        return false
    }

    
     if(registerpassworinput.value.length < 6){
        registerpassworalert.innerText= "enter mor than 6 charackter";
        return false

    }else{
    registerpassworalert.innerText="";
    }
      
  
 if(registerpassworinput.value.length < 6){
        registerpassworalert.innerText= "enter mor than 6 charackter";
        return false

    }else{
    registerpassworalert.innerText="";
    }


      
     if(registeConfitminput.value.length < 6){
        registeConfirmaletr.innerText= "enter mor than 6 charackter";
        return false

    }else if(registeConfitminput.value !==registerpassworinput.value){
        registeConfirmaletr.innerText="password dont match😒"
        return false
    }

    return true

}


headerButtons.forEach((btn) =>{
    btn.addEventListener('click', ()=>{
        alertText.forEach(alert =>{
         alert.innerText =""
        })
       
    })
})

