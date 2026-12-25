// 1)
// კონკატინაცია არის ორი ან მეტი ტექსტის (String ის) ერთმანეთთან შეერთება 
// Js ში კონკატინაციისთვის ვიყენებთ + ოპერატორს

let name = "Nika"
let surname = "Beridze"

console.log(name + " " + surname);

//2
// JavaScript ში ცვლადის შექმნის 3 გზა არსებობს

// 1 var ძველი მეთოდი, რომლის გამოყენებაც დღეს ნაკლებად რეკომენდებულია
var age = 11
// 2 let გამოიყენება ისეთი ცვლადისთვის, რომლის მნიშვნელობის შეცვლაც შეგვიძლია
let city = "Tbilisi"
// 3. const გამოიყენება ისეთი ცვლადისთვის რომლის ხელახლა მინიჭებაც არ შეგვიძლია
const country = "Georgia"

// 3
// let ცვლადის მნიშვნელობის შეცვლა შეგვიძლია
let score = 100
score = 200
// const ცვლადს მნიშვნელობას ხელახლა ვერ მივანიჭებთ
const username = "Teklaaa"
// username = "babi" // გამოიწვევს შეცდომას
// 4
let a = "Shadow"
let b = "Minecraft"
let c = 10
let d = 500
let e = 3

console.log("მოთამაშე " + a + " თამაშობს " + b + ", არის " + c + " დონეზე, აქვს " + d + " ქულა და " + e + " სიცოცხლე")

c++
e--
d += 200
d -= 50

console.log("მოთამაშის სახელი: " + a)
console.log("საყვარელი თამაში: " + b)
console.log("დონე: " + c)
console.log("ქულები: " + d)
console.log("სიცოცხლეები: " + e)