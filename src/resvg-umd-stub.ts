const NODE_ONLY_MESSAGE = 'fragmentIdentifier is only supported in Node.js builds';

/**
 * Browser-build stand-in for Resvg. Fragment generation needs native bindings,
 * so reading either dimension reports the unsupported runtime.
 */
export class Resvg {
  get width(): number {
    throw new Error(NODE_ONLY_MESSAGE);
  }

  get height(): number {
    throw new Error(NODE_ONLY_MESSAGE);
  }
}
