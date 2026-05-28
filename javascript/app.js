let para1=document.createElement("p");
para1.innerText="hey im para 1";
document.querySelector("body").append(para1);

para1.classList.add("red");

let h3=document.createElement("h3");
h3.innerText="hey im h3";
document.querySelector("body").append(h3);

h3.classList.add("blue");

let div=document.createElement("div");

let h=document.createElement("h1");
let p=document.createElement("p");
h.innerText="im div0";
p.innerText="imm para";
div.append(h);
div.append(p);
// div.appendChild(h);
// div.appendChild(p);
div.classList.add("box");
document.querySelector("body").append(div);
