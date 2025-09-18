function checkShorthand(short, long, prefixNumber='') {
    if(short.length == 0 && long.length == 0) {
      // base case
      return true;
    }
    const shortChar = short[0]
    const longChar = long[0]
    if(shortChar == longChar) {
      // happy path check, keep going
      return checkShorthand(short.slice(1), long.slice(1))
    }
    else {
      const number = Number(prefixNumber+shortChar) // build the current number
      if (Number.isInteger(number)) {
        let resultA = checkShorthand(short.slice(1), long.slice(number), ''); // use this number as of offset
        let resultB = checkShorthand(short.slice(1), long, ""+number);  // don't use this number as an offset yet, assume there are more digits
        return resultA || resultB // return true if either is true
      }
      else {
        // no match
        return false;
      }
    }
}

console.log(checkShorthand("aa", "aa")); // true
console.log(checkShorthand("a10a2", "abbbbbbbbbbabb")); // true
console.log(checkShorthand("f7", "facebook")); // true
console.log(checkShorthand("f6k", "facebook")); // true
console.log(checkShorthand("f2ebook", "facebook")); // true
console.log(checkShorthand("f22ebook", "fac2ebook")); // true
console.log(checkShorthand("10", "10")); // true
console.log(checkShorthand("10", "aaaaaaaaaa")); // true


console.log(checkShorthand("f22ebook", "fac2ebookk")); // false
console.log(checkShorthand("f2", "faa2")); // false
console.log(checkShorthand("f2", "faaa")); // false


  