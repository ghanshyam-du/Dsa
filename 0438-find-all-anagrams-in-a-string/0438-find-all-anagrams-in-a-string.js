/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */
var findAnagrams = function (s, p) {
    let pcount = new Map();
    let swindow = new Map();

    let result = [];
    let k = p.length;
    // we will store the all anagrams in the map

    for (let i = 0; i < p.length; i++) {
        pcount.set(p[i], (pcount.get(p[i]) || 0) + 1);

    }

    //let's create the first winodw
    for(let i = 0 ; i < k; i++){
        swindow.set(s[i], (swindow.get(s[i]) || 0) + 1);
    }

    if(mapEqual(pcount, swindow)){
        result.push(0);
    }

    //let's slide the window

    for(let i = k; i< s.length; i++){
        let incoming = s[i];
        let outgoing = s[i - k];

        swindow.set(outgoing, swindow.get(outgoing) - 1);

        if(swindow.get(outgoing) === 0){
            swindow.delete(outgoing)
        }

        swindow.set(incoming, (swindow.get(incoming) || 0) + 1)

        if(mapEqual(pcount, swindow)){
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

   for(let [key, value] of map1){
    if(map2.get(key) !== value ){
        return false;
    }
   }

    return true;

}