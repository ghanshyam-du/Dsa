/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */
var findAnagrams = function (s, p) {
    let pcount = new Map();
    let WCount = new Map();

    let result = [];
    let k = p.length;

    //storing the count of anagrams in the pcount map 

    for (let i = 0; i < p.length; i++) {
        pcount.set(p[i], (pcount.get(p[i]) || 0) + 1);
    }

    // let's create the first window

    for (let i = 0; i < k; i++) {
        WCount.set(s[i], (WCount.get(s[i]) || 0) + 1);
    }

    //we will going to take the help of the helper function to check both the map 

    if (mapEqual(pcount, WCount)) {
        result.push(0);
    }

    // now let's slide the winodow

    for (let i = k; i < s.length; i++) {
        let upcoming = s[i];
        let outgoing = s[i - k];
        //removed the outgoing char
        WCount.set(outgoing, WCount.get(outgoing) - 1)

        if (WCount.get(outgoing) === 0) {
            WCount.delete(outgoing)
        }
        //added the incoming char
        WCount.set(upcoming, (WCount.get(upcoming) || 0) + 1)

        //checks now the freq matches or not 

        if (mapEqual(pcount, WCount)) {
            result.push(i - k + 1);
        }
    }

    return result;


};
//helper function to compare both the map 
function mapEqual(map1, map2) {
    if (map1.size !== map2.size) {
        return false;
    }

    for (let[key, value] of map1) {
        if (map2.get(key) !== value) {
            return false;
        }
    }

    return true;

}