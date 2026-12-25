
const nums = [2,4,5,2,1,2];
let sortednums = nums.sort();
//console.log(sortednums);
let k = 1;
let count = 0;
for(let i=0; i<sortednums.length; i++){
    if(sortednums[i] === k  )
    {
        count ++;
    }
}

console.log(`The number ${k} is repeated ${count} times in the array`);