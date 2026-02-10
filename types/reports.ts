// refer back to Postman for specific data types
// https://data.sec.gov/submissions/CIK0000789019.json

export interface CompanyDetails {
  cik: string;
  entityType: string;
  sic: string;
  sicDescription: string;
}

// const VIEW = { PDF: "pdf" as const, LIST: "list" as const };

// type ViewType = (typeof VIEW)[keyof typeof VIEW];

export enum View {
  PDF = "pdf",
  LIST = "list",
  TRANSCRIPT = "transcript",
}

export interface ViewType {
  viewType: View;
}

export enum ActiveTable {
  FINANCIALS = "FINANCIALS",
  TRANSCRIPTS = "TRANSCRIPTS",
}

export interface FileMetadata {
  eTag: string;
  size: number;
  mimetype: string;
  cacheControl: string;
  lastModified: string;
  contentLength: number;
  httpStatusCode: number;
}
export interface File {
  name: string;
  id: string;
  updated_at: string;
  created_at: string;
  last_accessed_at: string;
  metadata: Record<string, any>;
}

export interface PaginatedData<TData> {
  paginatedForms: TData[];
  hasMore: boolean;
}

export type Transcript = {
  created_at: string;
  id: string;
  last_accessed_at: string;
  name: string;
  publicURL: string;
  updated_at: string;
};

export type Transcripts = Transcript[];

export type FilteredForm = {
  accessionNumber: string;
  primaryDocument: string;
  filingDate: string;
  form: string;
};

export type PaginatedFormsResponse = {
  paginatedForms: FilteredForm[];
  hasMore: boolean;
  nextCursor: string | null;
};
