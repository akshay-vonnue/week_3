
// prediciton:"object"
// bug in js
typeof null

// prediction:"object"
// primitive object
typeof []

// prediction:"object"
// primitive object
typeof {}

// predicition:"number"
// mathmatical error raised are treated as Nan = 0
typeof Nan

//prediction:"function"
// js function are given a type function
typeof function(){}

//prediction:"true"
// false is numerically treated as 0
0 == false

//prediction:"true"
//empty string is false in boolean conversion
""==false

//prediction:"true"
//with comparison the values both evaluate to 0
null == undefined

//prediction:"false"
//strict comparison compare them without type comparison
null === undefined

//prediction:"false"
//According to ECMA-262 either side of == or === contains NaN evaluates to false.
NaN === NaN

//prediction:3
1 + '2'

//prediction:2
'3'-1

//prediction:2
true + true

//prediction:''
// because they are converted into string ''+''
// []+[]


//prediction:"{object object}"
// {} = object array with key value pairs
// both converted into string
// []+{}


console.log(typeof 1)
console.log(typeof 1.2)
console.log(typeof 123456789n)
console.log(typeof "Vonnue")
console.log(typeof false)
console.log(typeof 0 > 1)
console.log('0'=='0')
console.log(typeof {})
console.log(typeof function(){})
