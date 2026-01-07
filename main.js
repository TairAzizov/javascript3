let sum = +prompt("Введите количество бананов")

for(let i = 1; i <= sum; i++){
if(i == 1){
    console.log(i + " banana");
}
else{
    console.log(i + " bananas");
}
}


let num = +prompt("Сколько раз сработает цикл?")
let even = 0;

for(let i = 1; i < num; i++){
    if(i % 2 == 0){
     even += i;
    }
}

console.log("Количество четных " + even);

let number = +prompt("Введите число");
let factorial = +prompt("Введите степень");
let result = 1;
for(let i = 1; i <= factorial; i++){
result *= number;
}

alert("Степень равна " + result);

