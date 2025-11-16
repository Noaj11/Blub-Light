let onBtn = document.querySelector('.onBtn');
let bulb = document.querySelector('.bulb');


let isSubscribed = false; 

function toggleSubscription() {
  if (isSubscribed) {
    
    bulb.src = "https://uploads.onecompiler.io/4352hmwa4/444tn4gbq/light-off.webp";
    onBtn.textContent = "Subscribe";
    isSubscribed = false;
  } else {
    
    bulb.src = "https://uploads.onecompiler.io/4352hmwa4/444tn4gbq/light-on.webp";
    onBtn.textContent = "Subscribed";
    isSubscribed = true;
  }
}


onBtn.addEventListener("click", toggleSubscription);
