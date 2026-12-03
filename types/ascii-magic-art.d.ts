declare module 'ascii-magic-art/pieces/git-branching.js' {
  export const meta: Record<string, unknown>;
  export default function create(): (time: number) => string | { text: string; color: string };
}

declare module 'ascii-magic-art/runtime/player.js' {
  export function play(
    element: HTMLPreElement,
    piece: unknown,
    options?: Record<string, unknown>,
  ): () => void;
}
