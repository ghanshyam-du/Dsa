/**
 * @param {string} s
 * @return {string}
 */
var reverseVowels = function (s) {
    let set = new Set()
    set.add("a")
    set.add("e")
    set.add("i")
    set.add("o")
    set.add("u")
    set.add("A")
    set.add("E")
    set.add("I")
    set.add("O")
    set.add("U")

    let strArr = s.split("")
    let i = 0;
    let j = strArr.length - 1;

    while (i < j) {

        if (!set.has(strArr[i])) {
            i++;
        }
        else if (!set.has(strArr[j])) {
            j--;
        } else {
            let temp = strArr[i];
            strArr[i] = strArr[j];
            strArr[j] = temp;
            i++;
            j--;
        }
    }

    return strArr.join("");

};