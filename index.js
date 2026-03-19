let calculate = (parameter1, parameter2) => {
    console.log(parameter1+parameter2);
    console.log(parameter1*parameter2);
    console.log(parameter1-parameter2);
    console.log(parameter1/parameter2);
    
}

calculate(10, 2);

let a= [1,2,3,4,5,6,7,8];
console.log(a);

let c=[1,2,3];
let d=[1,2,3];
// console.log([1,2,3] === [1,2,3]);
console.log(c[0]==d[0]);
// initialization,condition,in/dec

for(let i=0; i<a.length; i++){
    a[i] = a[i]*2;
    console.log(a[i]);
    
}

console.log(a);

let ab = [1,2,3,4,5,6,7,8];
// map
let cc=ab.map((el,index)=>{
    return el*2;
});
console.log("previous ",ab);
console.log("new",cc);

// filter
let dd=ab.filter((el,index)=>{
    return el%2==0;
});

console.log(dd);

// reduce
let re=ab.reduce((acc,el,index)=>{
    console.log(acc,el);
    return acc+el;
    
},10);

console.log(re);

let obj = {
    a:10,
    b:20,
    obj1:{
        name:"Jash",
        email:"jash@gmail.com"
    }
};

console.log(obj.obj1.name);

let arrobj=[
    {
        name:"Jash",
        email:"jash@gmail.com"
    },
     {
        name:"Jash",
        email:"jash@gmail.com"
    },
     {
        name:"Jash",
        email:"jash@gmail.com"
    }
];

console.log(arrobj[0].name);

arrobj.map((el)=>{
    console.log(el.name);
    
});

console.log(arrobj);











