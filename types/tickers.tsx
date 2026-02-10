export type CompanyDataType = {
  [key: string]: {
    cik_str: number;
    ticker: string;
    title: string;
  };
};

export type Company = CompanyDataType[string];
