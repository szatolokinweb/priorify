export interface Vertex<T> {
  id: string;
  data: T;
}

export interface Edge {
  id: string;
  vertex1Id: string;
  vertex2Id: string;
  value: number;
}

export class Graph<T> {
  private _vertexes: Vertex<T>[] = [];
  private _edges: Edge[] = [];

  private _weightsCache?: Map<string, number> = undefined;

  constructor(params: { vertexes: Vertex<T>[]; edges: Edge[] }) {
    this.vertexes = params.vertexes;
    this.edges = params.edges;
  }

  private _cleanCache(): void {
    this._weightsCache = undefined;
  }

  get vertexes(): Vertex<T>[] {
    return this._vertexes;
  }

  set vertexes(vertexes: Vertex<T>[]) {
    this._vertexes = vertexes;
    this._cleanCache();
  }

  get edges(): Edge[] {
    return this._edges;
  }

  set edges(edges: Edge[]) {
    this._edges = edges;
    this._cleanCache();
  }

  get weights(): Map<string, number> {
    if (this._weightsCache === undefined) {
      this._weightsCache = this.edges.reduce<Map<string, number>>(
        (weights, { vertex1Id, vertex2Id, value }) => {
          weights.set(vertex1Id, (weights.get(vertex1Id) ?? 0) + value);
          weights.set(vertex2Id, (weights.get(vertex2Id) ?? 0) - value);
          return weights;
        },
        new Map(),
      );
    }
    return this._weightsCache;
  }
}
