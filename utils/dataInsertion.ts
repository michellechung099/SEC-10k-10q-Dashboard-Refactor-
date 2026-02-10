import { supabase } from "../components/superbaseClient";
import companyData from "../data/companyData.json";
import { CompanyDataType } from "../types/tickers";

const typedCompanyData = companyData as CompanyDataType;

export async function insertData() {
  for (const key in typedCompanyData) {
    const id = parseInt(key);
    const { cik_str, ticker, title } = typedCompanyData[key];

    try {
      const { error } = await supabase
        .from("companies")
        .insert([{ id, cik_str, ticker, title }]);
      if (error) {
        console.error(`Error inserting company ${key}:`, error);
      } else {
        console.log(`Successfully inserted item ${key}`);
      }
    } catch (err) {
      console.error(`Exception inserting company ${key}`, err);
    }
  }
}

if (require.main === module) {
  insertData();
}
