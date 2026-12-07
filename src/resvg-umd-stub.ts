const NODE_ONLY_MESSAGE = 'fragmentIdentifier is only supported in Node.js builds';

export class Resvg {
  get width(): number {
    throw new Error(NODE_ONLY_MESSAGE);
  }

  get height(): number {
    throw new Error(NODE_ONLY_MESSAGE);
  }
}
