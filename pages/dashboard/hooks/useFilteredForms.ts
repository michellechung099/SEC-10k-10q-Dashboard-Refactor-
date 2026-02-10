import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchFilteredForms } from "@/services/dashboard-services";
import { PaginatedFormsResponse } from "@/types/reports";

export default function useFilteredForms(cik: string) {
  // Infinite Query wrapper for fetching filtered 10k/10q forms by company CIK
  return useInfiniteQuery<PaginatedFormsResponse>({
    queryKey: ["filteredForms", cik],
    queryFn: ({ pageParam }) =>
      fetchFilteredForms(cik, pageParam as string | null),
    initialPageParam: null,
    getNextPageParam: (lastPage) => {
      return lastPage.hasMore ? lastPage.nextCursor : undefined;
    },
    enabled: !!cik,
    retry: 1,
  });
}
