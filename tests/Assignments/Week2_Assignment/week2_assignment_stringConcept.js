
//Example 1;
console.log("*************String Example 1*************");
let str = "This is a sample string for testing purposes";
let splitstr = str.split(" ");///Split the string into an array of words.
console.log(`Splitted String is ${splitstr}`);
console.log(`Last word is ${splitstr[splitstr.length - 1]}`); //Find the last word in the string.

let lengthstr = splitstr.length; ///Get the length of the word in the string.
console.log(`Length of the string is ${lengthstr}`);
console.log(" ");



//Example 2;
console.log("*************String Example 2*************");
let strname = "  String Learning  ";
let trimstr = strname.trim().split(" "); ///Trim the string to remove leading and trailing spaces.
console.log(trimstr);
let lastword = trimstr.slice(-1); ///Get the last word in the string.
console.log(`Last word is ${lastword}`);
let lastwordlength = lastword[0].length; ///Get the length of the last word in the string.
console.log(`Length of the last word is ${lastwordlength}`);
console.log(" ");


//Example 3;
console.log("*************String Example 3*************");
let str1 = "    This is a Sample String for TESTING purposes.   ";
let splitstr1 = str1.trim().toLowerCase();   ///Split the string into an array of words and convert to lower case.
console.log(`Splitted and converted to lower case String is: "${splitstr1}"`);

let sortstr = str1.trim().toLowerCase().split(" ").sort(); ///Sort the string in alphabetical order.
console.log(`Sorted String is: "${sortstr}"`);

console.log(str1.trim()===sortstr);   ///comparing sorted string with original string and return boolean value.