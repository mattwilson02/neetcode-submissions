class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false
        const sLetters = new Map()

        for (let i = 0; i < s.length ; i++) {
            const letter = s.charAt(i)

            if (sLetters.has(letter)) {
                const letterCount = sLetters.get(letter)

                sLetters.set(letter, letterCount + 1)
                continue;
            }

            sLetters.set(letter, 1)
        }

        for (let i = 0; i < t.length; i++) {
            const letter = t.charAt(i)

            if (!sLetters.has(letter)) {
                break;
            }

            if(sLetters.has(letter)) {
                 const letterCount = sLetters.get(letter)
                 console.log(letterCount)

                if (letterCount === 1) {
                    console.log(`Deleting letter ${letter}`)
                    sLetters.delete(letter)
                    continue;
                }

                sLetters.set(letter, letterCount - 1)
                continue;
            }
        }

       return sLetters.size === 0

    }
}
