/**
 * @param {number[]} fruits
 * @return {number}
 */
var totalFruit = function (frt) {
    let map = new Map();
    let left = 0;
    let maxL = 0;
    let max = 0;

    for (let right = 0; right < frt.length; right++) {
        let crnt = frt[right];
        

        map.set(crnt, (map.get(crnt) || 0) + 1);
        max++;


        while (map.size > 2) {

            let outgoing = frt[left];
            map.set(outgoing, map.get(outgoing) - 1);

            if (map.get(outgoing) === 0) {
                map.delete(outgoing);
            }
            max--;
            left++;
        }

        maxL = Math.max(maxL, max);
    }
    return maxL;
};