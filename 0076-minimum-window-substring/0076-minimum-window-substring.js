var minWindow = function (s, t) {
    if (t.length === 0 || s.length < t.length) return "";

    let mapS = new Map();
    let mapT = new Map();

    let minW = Infinity;
    let left = 0;
    let startIndex = 0;

    for (let i = 0; i < t.length; i++) {
        mapT.set(t[i], (mapT.get(t[i]) || 0) + 1);
    }

    for (let right = 0; right < s.length; right++) {
        let crntE = s[right];

        mapS.set(crntE, (mapS.get(crntE) || 0) + 1);

        while (help(mapS, mapT)) {
            let currentLength = right - left + 1;

            if (currentLength < minW) {
                minW = currentLength;
                startIndex = left;
            }

            mapS.set(s[left], mapS.get(s[left]) - 1);
            left++;
        }
    }

    return minW === Infinity
        ? ""
        : s.substring(startIndex, startIndex + minW);
};

function help(mapS, mapT) {
    for (let [key, value] of mapT) {
        if ((mapS.get(key) || 0) < value) {
            return false;
        }
    }

    return true;
}