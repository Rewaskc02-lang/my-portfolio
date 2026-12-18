export function begin(cards) {
  return { queue: [...cards], mastered: 0, retries: 0 };
}
export function advance(session, understood) {
  if (!session.queue.length) return session;
  const [card, ...queue] = session.queue;
  return {
    queue: understood ? queue : [...queue, card],
    mastered: session.mastered + Number(understood),
    retries: session.retries + Number(!understood)
  };
}
