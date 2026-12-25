//1
/*

let a = 3

if (a == 1) {
    console.log("ორშაბათი")
}
else if (a == 2) {
    console.log("სამშაბათი")
}
else if (a == 3) {
    console.log("ოთხშაბათი")
}
else if (a == 4) {
    console.log("ხუთშაბათი")
}
else if (a == 5) {
    console.log("პარასკევი")
}
else if (a == 6) {
    console.log("შაბათი")
}
else if (a == 7) {
    console.log("კვირა")
}
else {
    console.log("არასწორი რიცხვი")
}

*/


// 2
/*
let a = 95

if (a > 90) {
    console.log("perfect")
}
else if (a > 60 && a < 90) {
    console.log("decent")
}
else {
    console.log("fired😡😡😡")
}
*/
// 3
/*
let a = 2024

if (a % 400 == 0) {
    console.log("ნაკიანი წელია")
}
else if (a % 100 == 0) {
    console.log("არ არის ნაკიანი წელი")
}
else if (a % 4 == 0) {
    console.log("ნაკიანი წელია")
}
else {
    console.log("არ არის ნაკიანი წელი")
}
*/
// 4
/*
let a = 8

if (a == 0) {
    console.log("0")
}
else if (a > 0 && a % 2 == 0) {
    console.log("დადებითი ლუწი")
}
else if (a > 0 && a % 2 != 0) {
    console.log("დადებითი კენტი")
}
else {
    console.log("უარყოფითი რიცხვი")
}
*/
// 5
let a = 10
let b = 20
let c = 30

if (a == b && b == c) {
    console.log("ყველა რიცხვი ტოლია")
}
else if (a > b && a > c) {
    console.log("ყველაზე დიდია a: " + a)
}
else if (b > a && b > c) {
    console.log("ყველაზე დიდია b: " + b)
}
else if (c > a && c > b) {
    console.log("ყველაზე დიდია c: " + c)
}
else {
    console.log("ორი ან მეტი რიცხვი ტოლია და ყველაზე დიდია")
}