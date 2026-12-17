class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;
        const sLetters = new Map<string, number>();

        for (let i = 0; i < s.length; i++) {
            const letter = s.charAt(i);
            const letterCount = sLetters.get(letter);

            sLetters.set(letter, (letterCount ?? 0) + 1);
        }

        for (let i = 0; i < t.length; i++) {
            const letter = t.charAt(i);
            const letterCount = sLetters.get(letter);

            if (!letterCount) {
                break;
            }

            if (letterCount === 1) {
                sLetters.delete(letter);
            } else {
                sLetters.set(letter, letterCount - 1);
            }
        }

        return sLetters.size === 0;
    }
}
