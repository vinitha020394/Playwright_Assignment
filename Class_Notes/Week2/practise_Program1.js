///Array Program

let arr =[10, 20, 30, 20, 40, 10, 50];
console.log(arr.sort());

//finding duplicates of an array
for(let i=0; i<arr.length; i++){
    if(arr[i] === arr[i+1]){
        console.log("Duplicate element is: " + arr[i]);
    }
}