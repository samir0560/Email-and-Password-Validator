let form = document.querySelector("form");
let email = document.querySelector("#email");
let pass = document.querySelector("#pass");

form.addEventListener("submit", function (details) {
   details.preventDefault();

   document.querySelector("#erroremail").textContent = "";
   document.querySelector("#errorpassword").textContent = "";
   document.querySelector("#success").textContent="";

   let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   let passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
   let emailAns = emailRegex.test(email.value);
   let passAns = passRegex.test(pass.value);



   if (!emailAns) {
      document.querySelector("#erroremail").textContent = "Please enter a valid email";
         document.querySelector("#erroremail").style.color="red";
   }

   if (!passAns) {
      document.querySelector("#errorpassword").textContent = "Enter a stronger password";
      document.querySelector("#errorpassword").style.color="red";
     
   }

   if (emailAns && passAns){
   success.textContent="Everything is correct";
   success.style.color="green";
}
});


