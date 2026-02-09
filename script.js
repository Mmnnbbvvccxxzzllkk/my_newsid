function contactUs(){
  let email = prompt("Enter your email to contact us:");
  if(email){
    alert("Thank you! We'll contact you at " + email + " 🚀");
  } else {
    alert("You didn't enter an email 😅");
  }
}
