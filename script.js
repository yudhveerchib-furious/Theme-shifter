let body = document.getElementById('page');
let btn = document.getElementById('toggle');


let isDark = false;
function toggle(){
   if(isDark == false){
    body.style.backgroundColor = "black";
    btn.innerHTML = 'Dark theme is ON';
    isDark = true;
   }
   else{
       body.style.backgroundColor = "white";
       btn.innerHTML = 'Light theme is ON';
       isDark = false;
   }
}


