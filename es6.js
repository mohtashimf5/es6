// destructuring in js lets consider an object

let students={
    "id":101,"name":"karthik","age":22,"course":"java"

}


let{id,name,age,course}=students;

console.log(id)
console.log(name)
console.log(age)
console.log(course)

//spread operator (...)

let first=["raju","varun","ravi"]
let second=["sharukh","salman","ajay"]

let combined=[...first,...second]
console.log(combined);


// finding the largest number

let num=[50,100,70,30,45,65]
let max=Math.max(...num)
console.log(max);



// rest parameter// ... is rest parameter not spread operator here//



function display(...nums){
    console.log(nums);
    
}

display(10,30,45,55,75)