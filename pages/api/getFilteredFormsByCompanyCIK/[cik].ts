import type { NextApiRequest, NextApiResponse } from "next";
import { getCompanyDetails } from "@/services";
import { paginateDataByCursor } from "@/utils/pagination";
import { FilteredForm, PaginatedFormsResponse } from "@/types/reports";

// server side API endpoint for fetching filtered forms by company CIK
// extracts needed metadata from SEC API and paginates the results
export default async function getFilteredFormsByCompanyCIK(
  req: NextApiRequest,
  res: NextApiResponse<PaginatedFormsResponse | { error: string }>,
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const cik = req.query.cik as string;
  const cursor = req.query.cursor as string | null;
  const perPage = parseInt(req.query.perPage as string) || 10;

  if (cik) {
    const cik_str = String(cik).padStart(10, "0");
    const data = await getCompanyDetails(cik_str);
    const recentFilings = data?.filings?.recent;

    // Array of 10k/10q form filing data
    const filteredForms: FilteredForm[] = [];
    for (let i = 0; i < recentFilings.form.length; i++) {
      let form = recentFilings.form[i];

      if (form == "10-K" || form == "10-Q") {
        filteredForms.push({
          accessionNumber: recentFilings.accessionNumber[i],
          primaryDocument: recentFilings.primaryDocument[i],
          filingDate: recentFilings.filingDate[i],
          form: form,
        });
      }
    }

    const { paginatedForms, hasMore, nextCursor } = paginateDataByCursor(
      filteredForms,
      cursor,
      perPage,
    );

    res.status(200).json({ paginatedForms, hasMore, nextCursor });
  } else {
    res.status(500).json({ error: "No CIK provided" });
  }
}
