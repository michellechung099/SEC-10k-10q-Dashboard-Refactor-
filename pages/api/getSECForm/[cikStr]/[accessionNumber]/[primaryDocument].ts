import type { NextApiRequest, NextApiResponse } from "next";

// Archives URL is the file storage location for SEC form
export default async function getSECForm(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const myHeaders = new Headers();
  myHeaders.append("User-Agent", "DorsalAI mchung099@gmail.com");

  let { cikStr, accessionNumber, primaryDocument } = req.query as {
    cikStr: string;
    accessionNumber: string;
    primaryDocument: string;
  };

  accessionNumber = accessionNumber.replaceAll("-", "");

  const url = `https://www.sec.gov/Archives/edgar/data/${cikStr}/${accessionNumber}/${primaryDocument}`;

  try {
    const response = await fetch(url, { headers: myHeaders });

    if (!response.ok) {
      throw new Error(`Error calling the form from SEC ${response.status}`);
    }

    const data = await response.text();

    res.setHeader("Content-Type", "text/html");
    // change this before production so that i include app domain as well
    const allowedOrigins = ["http://localhost:3000"];
    const requestOrigin = req.headers.origin;

    if (requestOrigin && allowedOrigins.includes(requestOrigin)) {
      res.setHeader("Access-Control-Allow-Origin", requestOrigin);
    }

    res.send(data);
  } catch (error) {
    console.error("Error fetching SEC document:", error);
  }
}
