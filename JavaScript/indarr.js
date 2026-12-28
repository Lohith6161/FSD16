// var arr=[12,3,34,56,7,10,89];
// var arr=[];
// // // for(let a of arr)
// // // a%2==0?console.log(`${a} is even`):console.log(`${a} is odd`);

// if(arr){
//     console.log("hvsb")
// }
// else{
//     console.log("cgdh")
// }

var arr=[10,5,15,"",25,39,51,32];
var big=arr[0];
for(let a of arr){
    if(a>big){
        big=a;
    }
}
console.log(big);

// var arr=[10,5,15,25,39,51,32];
// var small=arr[0];
// for(let a of arr){
//     if(a<small){
//         small=a;
//     }
// }
// console.log(small);