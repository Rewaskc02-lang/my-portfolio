export function passages(input, maximumWords = 85) {
  const paragraphs = input.trim().split(/\n[\t ]*\n+/u).filter(Boolean);
  const segmenter = new Intl.Segmenter(undefined, { granularity: 'sentence' });
  return paragraphs.flatMap(paragraph => {
    const sentences = Array.from(segmenter.segment(paragraph), item => item.segment.trim()).filter(Boolean);
    const chunks = [];
    let current = [];
    for (const sentence of sentences) {
      const words = sentence.split(/\s+/u);
      if (current.length && current.length + words.length > maximumWords) {
        chunks.push(current.join(' '));
        current = [];
      }
      if (words.length > maximumWords) {
        for (let offset = 0; offset < words.length; offset += maximumWords) {
          chunks.push(words.slice(offset, offset + maximumWords).join(' '));
        }
      } else current.push(...words);
    }
    if (current.length) chunks.push(current.join(' '));
    return chunks;
  });
}
