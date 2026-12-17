/*
let name = "Rushikesh";
let age = 24;
let city = "Pune";
let college = "Pune University";
let course = "M.Sc Computer Science";
let currentYear = 2026;
let birthYear = currentYear - age;


console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city);
console.log("College:", college);
console.log("Course:", course);
console.log("Current Year:", currentYear);
console.log("Approximate Birth Year:", birthYear);

let arr = [1, 2, 3, 1, 4, 5, 6]
let newarr = arr.find(function (val) {
    return val === 1;
});


console.log("10" + 1);
console.log("10" - 1);
console.log(true + false);
console.log(!!"Sheryians");

//if else-if else

let marks = 78;
if (marks >= 90) {
console.log("A");
} else if (marks >= 75) {
console.log("B");
} else {
console.log("C");
}


//switch case

let fruit = "apple";
switch (fruit) {
case "banana":
console.log("Yellow");
break;
case "apple":
console.log("Red");
break;
default:
console.log("Unknown");
}

//early retun pattern

function checkAge(age) {
if (age < 18) return "Denied";
return "Allowed";
}
checkAge();


function getVal(val) {
  if (val < 25) return "D";
    else if (val < 50) return "C";
    else if (val < 75) return "B";
    else return "A";
  }
getVal();


//object.entries
let obj ={
    name:"harsh",
    age:26,
    email:"test@gmail.com",
   };
   Object.entries(obj);


let obj = {
  name:"Rushi",
  age:25,
  email:"Rushi@gmail.com"
}
 

//change text
let h1 = document.querySelector("h1");
h1.textContent="Ram Ram";


 //change innerHtml
 let h1 = document.querySelector("h1");
 h1.innerHTML="<i>hiden</i>"
 h1.hidden=true; //hideen the html
 


 //attribute manipulation:change  the value of any attribute

 //Dynamic Dom manipulation
//createElement

let h1= document.createElement("h1");
h1.textContent ="Hello ji";
document.body.append(h1);
 


let arr = [1,2,3,1,4,5,6] ;

let va = arr.find(function (val){
   return val === 1;
});



//change the h1 css color is red
let h1 = document.querySelector("h1");
h1.addEventListener("click",function(){
  h1.style.color="red";
  });

*/

let input = document.querySelector("input");
    input.addEventListener("input",function(){
      console.log("typped");
    });



