import message, { PI, carre } from "./MathUtils.js";

var x = 5
let y = 10
const z = 15
 console.log(x);
 
x=13 
y=19
// z=18
 console.log(x , y);
 // l'erreur se devient parce qu'on ne peut pas réassigner une constante. 

function testScope() {
 if (true) {
 var a = "var visible partout";
 let b = "let visible ici seulement";
  console.log(b); 
  // b visible juste a l'interieure de block
 }
 console.log(a);
//  console.log(b); 
}
testScope(); 

function sayHello(name) {
 return `Bonjour ${name}`;
}
const sayHelloArrow = (name) => `Bonjour ${name}`; 

const a = sayHello("Hamza");
console.log(a);

const b = sayHelloArrow("hamza")
console.log(b); 

// sayHello et sayHelloArrow ont la meme resulat mais avec utilisation diffrent  la fonction dans sayHello arrow declare comme
// une varaible  esr a la place de return on met =>

// const person = {
//  name: "Sara",
//  sayHello: function () {
//  console.log("Bonjour " + this.name);
//  },

//  sayHelloArrow: () => {
//  console.log("Bonjour " + this.name);
//  },

//  //this.name n'est pas definie a l'interieure de sayHelloArrow  
// };

function Test() {
  this.name = "Sara";

  this.sayHello = function() {
    console.log("Bonjour " + this.name);
  };

  this.sayHelloArrow = () => {
    console.log("Bonjour " + this.name);
  };
}

const t = new Test();

t.sayHello();      
// t.sayHelloArrow(); 
// Ici, ça marche pour sayHelloArrow car elle herite du this du constructeur Test,
//et dans ce contexte, this fait bien reference a l’instance.


// person.sayHello();
// person.sayHelloArrow();
// Ici, ça marche  pas pour sayHelloArrow car elle herite du this du fichier lui meme 


message(); // 귥극귧귨 Module mathUtils chargé !
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5)); 

