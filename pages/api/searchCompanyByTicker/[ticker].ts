import type { NextApiRequest, NextApiResponse } from "next";
import companyData from "@/data/companyData.json";
import { Company, CompanyDataType } from "@/types/tickers";

// maps ticker to company data
const tickerLookup: Record<string, Company> = {};
for (const key in companyData) {
  const company = (companyData as CompanyDataType)[key];
  tickerLookup[company.ticker.toUpperCase()] = company;
}

export default async function searchCompanyByTicker(
  req: NextApiRequest,
  res: NextApiResponse<{ company: Company } | { error: string }>,
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { ticker } = req.query;

  if (!ticker || Array.isArray(ticker)) {
    return res
      .status(400)
      .json({ error: "A single search keyword is required" });
  }

  try {
    // normalize ticker to uppercase and trim whitespace
    const tickerUpper = ticker.toUpperCase().trim();
    const company = tickerLookup[tickerUpper];

    if (!company) {
      return res.status(404).json({ error: "Company not found" });
    }

    return res.status(200).json({ company });
  } catch (error) {
    console.error("Error searching company:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
}
