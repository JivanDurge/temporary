// let Num=20
// console.log("hello word "+Num)
// document.writeln("hello word22 "+Num)
// alert("hello word")

// let Num=20
// console.log("hello word "+Num)


// let newDate = new Date()
// console.log(newDate)
//document.writeln(newDate)
//alert(newDate)

// let myFunction = function(){
//     console.log("Hello world")
// }

// const myArr = [0, 1, 2, 3, 4, 5]
// const myHeors = ["shaktiman", "naagraj"]

// const myArr2 = new Array(1, 2, 3, 4)
//  console.log(myArr[1]);


// ************** Object in js************

// singleton object

const myObj = {
    name: "Ravi",
    age: 30,
    arr: [1, 2, 3, 4],
}

// access the object property
console.log(myObj.name);
console.log(myObj.age);
console.log(myObj.arr[2]);

myObj.name2 = "jivan"
console.log(myObj.name2);

const singletonObj = {
    name: "Ravi",
    age: 30,
}

const nonsingletonObj = new object () // constructor