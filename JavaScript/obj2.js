var students=[
    {fullname:"jabbar",age:19,location:"miyapur",course:"fsd"},
    {fullname:"john",age:17,location:"jntu",course:"aiml"},
    {fullname:"joe",age:16,location:"madhapur",course:"it"},
    {fullname:"jack",age:18,location:"uppal",course:"fsd"}
]


// var res=students.map(a=>{
//     return{
//         ...a,
//         fullname:a.fullname.toUpperCase()
//     }
// })

for(let s of students){
    if(s.age>=18)
    for(let k in s){
            console.log(k+" : "+s[k])
    }
}

// for(let s of students){
//     s.isAdult=false;
//     s.age>=18? s.isAdult=true:s.isAdult=false;
//     for(let a in s){
//         console.log(a+" : "+s[a]);
//     }
//     console.log("--------------")
// }

// var res=students.map(s=>{
//     return{
//         ...s,
//         isAdult:s.age>=18
//     }
// });

// for(let a of res){
//     for(let k in a){
//         console.log(k+" : "+a[k])
//     }
// }