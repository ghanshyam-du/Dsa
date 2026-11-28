/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxVowels = function(s, k) {
    let volv = "aeiou";
    let maxWindow = 0;

    for(let i = 0; i< k; i++){
        if(volv.includes(s[i])){
            maxWindow++;
        }
    }

    let maxVolv = maxWindow;

    for(let i = k; i< s.length; i++){
        if(volv.includes(s[i-k])){
            maxWindow--;
        }

        if(volv.includes(s[i])){
            maxWindow++;
        }

        maxVolv = Math.max(maxVolv, maxWindow);
    }

    return maxVolv;
};