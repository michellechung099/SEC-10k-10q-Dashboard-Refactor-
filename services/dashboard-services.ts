import { FilteredForm, PaginatedFormsResponse } from "@/types/reports";
import { Company } from "@/types/tickers";

// SEC API call for index/catalog data
export const getCompanyDetails = async (cik: string) => {
  const myHeaders = new Headers();

  myHeaders.append("User-Agent", "DorsalAI mchung099@gmail.com");

  const response = await fetch(
    `https://data.sec.gov/submissions/CIK${cik}.json`,
    {
      headers: myHeaders,
    },
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.error || `HTTP ${response.status}`);
  }

  const data = await response.json();
  return data;
};

export const fetchCompanyByTicker = async (
  ticker: string,
): Promise<Company> => {
  const response = await fetch(`/api/searchCompanyByTicker/${ticker}`);

  if (!response.ok) {
    // on failed response, body might not be JSON, so catch it to return null
    const errorData = await response.json().catch(() => null);
    // throw error with API error message (if body is JSON with error key) or fallback to HTTP status code
    throw new Error(errorData?.error || `HTTP ${response.status}`);
  }

  const result = (await response.json()) as { company: Company };
  return result.company;
};

export const fetchFilteredForms = async (
  cik: string,
  cursor: string | null,
) => {
  const url = cursor
    ? `api/getFilteredFormsByCompanyCIK/${cik}?cursor=${cursor}`
    : `api/getFilteredFormsByCompanyCIK/${cik}`;
  const response = await fetch(url);

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.error || `HTTP ${response.status}`);
  }

  const data = (await response.json()) as PaginatedFormsResponse;
  return {
    paginatedForms: data.paginatedForms,
    hasMore: data.hasMore,
    nextCursor: data.nextCursor,
  };
};

export const fetchSECForm = async (form: FilteredForm, cikStr: string) => {
  const response = await fetch(
    `/api/getSECForm/${cikStr}/${form.accessionNumber}/${form.primaryDocument}`,
  );

  return response.text();
};
