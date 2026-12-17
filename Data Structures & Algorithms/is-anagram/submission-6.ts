class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;
        const sLetters = new Map();

        for (let i = 0; i < s.length; i++) {
            const letter = s.charAt(i);

            const letterCount = sLetters.get(letter);

            sLetters.set(letter, letterCount ? letterCount + 1 : 1);
            continue;
        }

        for (let i = 0; i < t.length; i++) {
            const letter = t.charAt(i);

            if (!sLetters.has(letter)) {
                break;
            }

            const letterCount = sLetters.get(letter);

            if (letterCount === 1) {
                sLetters.delete(letter);
            } else {
                sLetters.set(letter, letterCount - 1);
            }
        }

        return sLetters.size === 0;
    }
}
