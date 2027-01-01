class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let encodedString = ""

        if (!strs.length) {
            return "EMPTY_ARRAY"
        }

        for (let i = 0; i < strs.length; i++) {
            encodedString = encodedString + (i === 0 ? strs[i] :`–${strs[i]}`)
        }

        return encodedString
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {

        if (str === "EMPTY_ARRAY") {
            return []
        }

        return str.split('–')
    }
}
