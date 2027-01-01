class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let encodedString = "";

        for (const s of strs) {
            // Prefix each string with it's length, followed by a delimiter (non ascii char), in this case a #
            encodedString = encodedString + `${s.length}#${s}`;
        }

        return encodedString;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let strs = [];
        // Create a pointer for the string
        let i = 0;

        while (i < str.length) {
            // Create another pointer to get the length
            let j = i;

            // Loop from the first char (always will be a length), until the first #, to get the length
            while (str[j] !== "#") {
                j++;
            }

            const length = parseInt(str.slice(i, j));
            // Next letter after a # will be the start of a word
            const start = j + 1
            // The length decoded from i and j pointers will give us an end pointer
            const end = start + length
            // Decode the word and add to the array
            const word = str.slice(start, end)   
            strs.push(word)

            // Move string pointer to the end of the word, ready for the next length prefix
            i = end;
        }

        return strs;
    }
}
