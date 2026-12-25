//Arrow function

// var drf = (a,b)=> a+b
// console.log(drf(2,3))

//evenORodd
// var dada =(a)=>{
//     if(a%2==0){
//         console.log(`${a} is even number`)
//     }
//     else{
//         console.log(`${a} is odd number`)
//     }
// }
// dada(4);

//sum of digits
// var sum=(num)=>{
//     s=0;
//     while(num>0){
//         rem = num%10;
//         num=parseInt(num/10);
//         s=s+rem;
//     }
//     console.log(s)
// }
// sum(234777)

//palindrome of a number
var palindrome=(num)=>{
    s="";
    while(num>0){
        rem = num%10;
        num=parseInt(num/10);
        s=s+rem;
    }
    console.log(s)
}
palindrome(34567890)