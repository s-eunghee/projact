let category1 = document.querySelector(".category1");
let firstDepth = category1.children;
console.log(category1)
let firstDs = Array.from(firstDepth);
console.log(firstDs);

let lnb = document.querySelector('.lnb');


    category1.addEventListener('click',function(){
        lnb.classList.toggle("lnbNone")
    })
