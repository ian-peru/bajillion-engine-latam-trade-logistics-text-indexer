export interface PortDocument {
  id: string;
  fileName: string;
  title: string;
  content: string;
}

export interface InvertedIndex {
  [term: string]: {
    [filePath: string]: string; // filePath/fileName -> title
  };
}

export interface SearchResultStep {
  token: string;
  cleaned: string;
  docsAffected: { [filePath: string]: string };
  isIntersectionSuccessful: boolean;
}
