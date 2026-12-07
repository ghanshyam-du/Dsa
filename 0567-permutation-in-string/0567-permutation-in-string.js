/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkInclusion = function(s1, s2) {

    if(s1.size > s2.size){
        return false;
    }

    let map1 = new Map();
    let map2 = new Map();

    let k = s1.length;

    //let's count the freq of the s1 in map1

    for(let i = 0; i < s1.length; i++){
        map1.set(s1[i] , (map1.get(s1[i]) || 0) + 1);
    }

    //let's create the frist window in the map2 from s2

    for(let i = 0; i< k; i++){
        map2.set(s2[i] , (map2.get(s2[i]) || 0) + 1);
    }

    if(helperMatch(map1, map2)){
        return true;
    }

    // let's slide the window 

    for(let i = k; i< s2.length; i++){
        let outgoing = s2[i - k];
        let incoming = s2[i];


        //let's take out the outgoing char

        map2.set(outgoing, map2.get(outgoing) - 1)

        if(map2.get(outgoing) === 0){
            map2.delete(outgoing);
        }

        //let's put the incoming char

        map2.set(incoming, (map2.get(incoming) || 0) + 1)

        if(helperMatch(map1, map2)){
            return true
        }
    }

    return false
    
};

function helperMatch(map1, map2){
    if(map1.size !== map2.size){
        return false;
    }

    for(let [key, val] of map1){
        if(map2.get(key) !== val){
            return false;
        }
    }
    return true;
}