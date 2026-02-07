export interface AutocompleteItem {
  _id: number;
  word: string;
}

export interface AutocompleteResponse {
  auto_complete_data: AutocompleteItem[];
}

export interface RandomWordResponse {
  id: number;
  word: string;
}

export interface WordEntry {
  definitions?: string[];
}

export interface WordPos {
  pos?: WordEntry[];
}

export interface WordData {
  _id: number;
  word: string;
  language_name: string;
  entries?: WordPos[];
}

export interface TreeResponse {
  1: {
    words: {
      [key: string]: WordData;
    };
  };
  3: [number, number][];
}

export interface EtyNode {
  id: string;
  label: string;
  language: string;
  definition: string;
}

export interface EtyEdge {
  id: string;
  source: string;
  target: string;
}
