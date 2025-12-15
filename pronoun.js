function pronoun(str) {
  const pronouns = ['i', 'you', 'he', 'she', 'it', 'they', 'we'];
  const words = str.toLowerCase().split(/\s+/);
  const res = {};

  for (let i = 0; i < words.length; i++) {
    const word = words[i].replace(/[^a-z]/gi, '');

    if (pronouns.includes(word)) {
      if (!res[word]) {
        res[word] = { word: [], count: 0 };
      }

      res[word].count++;

      let nextWord = words[i + 1];
      if (nextWord) {
        nextWord = nextWord.replace(/[^a-z]/gi, '');
        if (nextWord && !pronouns.includes(nextWord)) {
          res[word].word.push(nextWord);
        }
      }
    }
  }

  return res;
}

