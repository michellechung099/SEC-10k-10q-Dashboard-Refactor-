import { useQuery } from "@tanstack/react-query";
import { fetchCompanyByTicker } from "@/services/dashboard-services";
import { Company } from "@/types/tickers";

export default function useCompanySearch(ticker: string) {
  // React Query wrapper for fetching company details by ticker (ex. "AAPL")
  return useQuery<Company>({
    queryKey: ["ticker", ticker],
    queryFn: () => fetchCompanyByTicker(ticker),
    // checks empty/null/undefined ticker -> prevent empty API call
    enabled: !!ticker,
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });
}
