import { PortDocument, InvertedIndex } from '../types';

export function cleanToken(token: string): string {
  // Python's string.punctuation characters: !"#$%&'()*+,-./:;<=>?@[\]^_`{|}~
  const regex = /^[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]+|[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]+$/g;
  return token.replace(regex, '').toLowerCase();
}

export function buildIndex(documents: PortDocument[]): InvertedIndex {
  const invertedIndex: InvertedIndex = {};
  
  for (const doc of documents) {
    const lines = doc.content.split('\n');
    // First line of the document is treated as its descriptive title
    const title = lines.length > 0 && lines[0].trim() ? lines[0].trim() : doc.title;
    
    const words = doc.content.split(/\s+/);
    for (const word of words) {
      const cleaned = cleanToken(word);
      if (cleaned) {
        if (!invertedIndex[cleaned]) {
          invertedIndex[cleaned] = {};
        }
        invertedIndex[cleaned][doc.fileName] = title;
      }
    }
  }
  
  return invertedIndex;
}

export interface SearchStepTrace {
  term: string;
  matchedDocs: { [fileName: string]: string };
  cumulativeResultsBefore: { [fileName: string]: string };
  cumulativeResultsAfter: { [fileName: string]: string };
  isIntersectionSuccessful: boolean;
  explanation: string;
}

export function searchVerbose(query: string, index: InvertedIndex): {
  results: { [fileName: string]: string };
  steps: SearchStepTrace[];
  cleanTerms: string[];
} {
  const rawTerms = query.split(/\s+/);
  const searchTerms = rawTerms
    .map(t => cleanToken(t))
    .filter(t => t.length > 0);
    
  if (searchTerms.length === 0) {
    return { results: {}, steps: [], cleanTerms: [] };
  }
  
  const steps: SearchStepTrace[] = [];
  const firstTerm = searchTerms[0];
  const firstTermDocs = index[firstTerm] || {};
  
  steps.push({
    term: firstTerm,
    matchedDocs: firstTermDocs,
    cumulativeResultsBefore: {},
    cumulativeResultsAfter: firstTermDocs,
    isIntersectionSuccessful: Object.keys(firstTermDocs).length > 0,
    explanation: Object.keys(firstTermDocs).length > 0 
      ? `Query seed: "${firstTerm}" found in ${Object.keys(firstTermDocs).length} assets.`
      : `Term "${firstTerm}" was not found in any indexed assets. Search returns empty.`
  });
  
  let currentResults = { ...firstTermDocs };
  
  for (let i = 1; i < searchTerms.length; i++) {
    const term = searchTerms[i];
    const currentTermDocs = index[term] || {};
    const beforeResults = { ...currentResults };
    
    const nextResults: { [fileName: string]: string } = {};
    for (const path in currentResults) {
      if (path in currentTermDocs) {
        nextResults[path] = currentResults[path];
      }
    }
    
    const wasSuccessful = Object.keys(nextResults).length > 0;
    let explanation = "";
    if (Object.keys(currentTermDocs).length === 0) {
      explanation = `Term "${term}" doesn't exist in index. Intersection becomes empty.`;
    } else {
      explanation = `Intersecting previous matches (${Object.keys(beforeResults).length}) with "${term}" matches (${Object.keys(currentTermDocs).length}) -> resulted in ${Object.keys(nextResults).length} matching assets.`;
    }
    
    steps.push({
      term,
      matchedDocs: currentTermDocs,
      cumulativeResultsBefore: beforeResults,
      cumulativeResultsAfter: nextResults,
      isIntersectionSuccessful: wasSuccessful,
      explanation
    });
    
    currentResults = nextResults;
  }
  
  return {
    results: currentResults,
    steps,
    cleanTerms: searchTerms
  };
}
