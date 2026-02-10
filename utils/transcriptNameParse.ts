export const parseFileName = (fileName: string) => {
  // split the filename by underscores
  let [, quarter] = fileName.split("_");

  return `${quarter}`;
};

export const parseFileDate = (fileName: string) => {
  let [, , year] = fileName.split("_");

  // remove the .txt file extension from the 'year'
  year = year.split(".")[0];

  return `${year}`;
};
