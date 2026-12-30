function mobile(mobileName,mobileCompany,processor,price){
    this.mobileName=mobileName
    this.mobileCompany=mobileCompany
    this.processor=processor
    this.price=price
}

var m1=new mobile("10R","oneplus","hg890",35000);
var m2=new mobile("18pro","iphone","a5",145000);
var m3=new mobile("gtneo3t","realme","sd500",25000);
var m4=new mobile("m31","samsung","mt345",30000);
var m5=new mobile("x300","vivo","mt567",95000);

var mobiles=[m1,m2,m3,m4,m5]


var res=mobiles.map(function(m){
    m.price=m.price + (m.price*0.10);
    return m;
})

for(let m of res){
    for(let k in m){
        console.log(k+" : "+m[k]);
    }
    console.log("---------------")
}

// for(let m of mobiles){
//     for(let a in m){
//         console.log(a + " : "+m[a])
//     }
//     console.log("---------------");
// }

// for(let k in m2){
//     console.log(k+" : "+m1[k])
// }

// for(let k of mobiles){
//     if(k.price>90000)
//     {
//         for(let m in k){
//             console.log(m+" : "+k[m])
//         }
//         console.log("---------------");
//     }
// }

// var res=mobiles.filter(m=>m.price>90000)
// for(let k of res){
//         for(let m in k){
//             console.log(m+" : "+k[m])
//         }
//         console.log("---------------");
//     }

