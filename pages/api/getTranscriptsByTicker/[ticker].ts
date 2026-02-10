import type { NextApiRequest, NextApiResponse } from "next";
import { supabase } from "@/components/superbaseClient";
import { File } from "@/types/reports";

const getTranscriptsByTicker = async (
  req: NextApiRequest,
  res: NextApiResponse
) => {
  const ticker = req.query["all"]?.at(1);
  const bucketName = "Earnings Call Transcripts";

  if (ticker) {
    const { data, error } = await supabase.storage
      .from(bucketName)
      .list(ticker);
    if (error) {
      res.status(500).json({ error });
    } else {
      const dataWithUrls = await Promise.all(
        data.map(async (file: File) => {
          const { data: urlData } = supabase.storage
            .from(bucketName)
            .getPublicUrl(`${ticker}/${file.name}`);

          return {
            ...file,
            publicURL: urlData.publicUrl,
          };
        })
      );

      res.status(200).json({ data: dataWithUrls });
    }
  } else {
    res.status(500).json({ error: "No ticker in system" });
  }
};
