import axios from 'axios';
import { AutocompleteResponse, RandomWordResponse, EtyNode, EtyEdge, TreeResponse, WordData } from '../types/etytree';

const API_BASE = 'https://api.etymologyexplorer.com/prod';

export const fetchRandomWord = async (): Promise<RandomWordResponse> => {
  const { data } = await axios.get<RandomWordResponse>(`${API_BASE}/random_etymology?language=English`);
  return data;
};

export const fetchAutocomplete = async (word: string): Promise<AutocompleteResponse['auto_complete_data']> => {
  const { data } = await axios.get<AutocompleteResponse>(`${API_BASE}/autocomplete?word=${word}&language=English`);
  return data.auto_complete_data;
};

export const fetchTree = async (wordId: number): Promise<{ nodes: EtyNode[]; edges: EtyEdge[] }> => {
  const { data } = await axios.get<TreeResponse>(`${API_BASE}/get_trees?ids[]=${wordId}`);

  if (!data || !data[1] || !data[1].words) {
    return { nodes: [], edges: [] };
  }

  const rawWords = data[1].words;
  const nodes: EtyNode[] = Object.values(rawWords).map((item: WordData) => ({
    id: String(item._id),
    label: item.word,
    language: item.language_name,
    definition: item.entries?.[0]?.pos?.[0]?.definitions?.[0] || '',
  }));

  const edges: EtyEdge[] = (data[3] || []).map(([from, to]: [number, number]) => ({
    id: `${from}-${to}`,
    source: String(from),
    target: String(to),
  }));

  return { nodes, edges };
};
