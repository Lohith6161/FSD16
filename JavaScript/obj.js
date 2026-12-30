// var person={
//     firstName:"Lohith",
//     lastName: "Loka",
//     age:21,
//     address:"Hyd",
//     fullName:function(Location,car){
//         return this.firstName + " "+ this.lastName+" he is from "+Location + " travels on "+car
//     }
// }
// var person2={
//     firstName:"madhu",
//     lastName: "mukkera",
//     age:21,
//     address:"Hyd"
// }

// var  res=person.fullName.bind(person2,"JublieeHills","BMW")
// console.log(res())

// console.log(person.fullName.apply(person2,["JublieeHills","BMW"]))

// for(let k of Object.values(person)){
//     console.log(k)
// }

// console.log(person.fullName.call(person2));

// console.log(Object.keys(person))

// console.log(Object.values(person))

// for(let k in person){
//     console.log(k+" : "+person[k])
// }

//object with new reference
var person=new Object();
person.firstName="Lohith"
person.lastName="Loka"
person.age=22
person.address="hyd"
console.log(person)