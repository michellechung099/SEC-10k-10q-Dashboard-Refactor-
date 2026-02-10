import { PaginatedData } from "@/types/reports";
import { FilteredForm, PaginatedFormsResponse } from "@/types/reports";

export const paginateData = <TData>(
  data: TData[],
  page: number,
  perPage: number,
): PaginatedData<TData> => {
  // offset-based pagination good for static data
  // problem: possible skipped items or duplicate items
  const offset = (page - 1) * perPage;
  const paginatedData = data.slice(offset, offset + perPage);
  const hasMore = data.length > offset + perPage;

  return { paginatedForms: paginatedData, hasMore };
};

export const paginateDataByCursor = (
  data: FilteredForm[],
  cursor: string | null,
  perPage: number,
): PaginatedFormsResponse => {
  // get older forms if cursor is provided
  const filteredForms = cursor
    ? data.filter((form) => form.filingDate < cursor)
    : data;

  const paginatedData = filteredForms.slice(0, perPage);

  const hasMore = filteredForms.length > paginatedData.length;

  const nextCursor = hasMore
    ? paginatedData[paginatedData.length - 1].filingDate
    : null;

  return { paginatedForms: paginatedData, hasMore, nextCursor };
};
