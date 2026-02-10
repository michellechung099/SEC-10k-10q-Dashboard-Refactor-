import { View, ActiveTable, Transcripts } from "../../../types/reports";
import { formatDate } from "@/utils/dateUtils";
import { parseFileName, parseFileDate } from "@/utils/transcriptNameParse";
import { getSelectedText } from "@/utils/getText";
import { highlightSelectedText } from "@/utils/highlightText";
import CustomContextMenu from "@/components/textExplore";
import { supabase } from "@/components/superbaseClient";
import { useRouter } from "next/router";
import React, {
  useState,
  useEffect,
  useRef,
  ChangeEvent,
  FormEvent,
} from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  Input,
  Button,
  CircularProgress,
  Spinner,
} from "@nextui-org/react";
import { useInfiniteScroll } from "@nextui-org/use-infinite-scroll";
import useCompanySearch from "../hooks/useCompanySearch";
import useFilteredForms from "../hooks/useFilteredForms";
import { FilteredForm } from "@/types/reports";
import { fetchSECForm } from "@/services/dashboard-services";

export default function Dashboard() {
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const [selectedPdfUrl, setSelectedPdfUrl] = useState<string>("");
  const [view, setView] = useState<View>(View.LIST);
  // const [isLoading, setIsLoading] = useState<boolean>(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const [transcripts, setTranscripts] = useState<Transcripts>([]);
  const [activeTable, setActiveTable] = useState<ActiveTable>(
    ActiveTable.FINANCIALS,
  );

  const [selectedText, setSelectedText] = useState<string>("");
  const [menuVisible, setMenuVisible] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // React Query hooks
  const { data, isLoading, error } = useCompanySearch(submittedSearch);

  const companyName = data?.title || "";
  const cikStr = data?.cik_str?.toString() || "";
  const ticker = data?.ticker || "";

  const {
    data: filingsData,
    fetchNextPage,
    hasNextPage,
    isLoading: isLoadingFilings,
    error: filingsError,
  } = useFilteredForms(cikStr);

  const recentFilings =
    filingsData?.pages?.flatMap((page) => page.paginatedForms) || [];

  // make the pixel size responsive
  const MAX_HEIGHT =
    view === View.LIST
      ? "max-h-[470px]"
      : view === View.PDF || view === View.TRANSCRIPT
        ? "max-h-[570px]"
        : "";

  // handle search input from users
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    // update search term so input stays in sync with every keystroke
    setSearchTerm(value);

    // If the search bar is empty, clear the data.
    if (!value.trim()) {
      clearData();
    }
  };

  // Clear the company details and filings list and related variables
  const clearData = () => {
    // Clear React Query data
    setSubmittedSearch("");

    // Clear UI State
    setSearchTerm("");
    setSelectedPdfUrl("");
    setView(View.LIST);

    // Clear data not refactored to React Query yet
    setTranscripts([]);
  };

  // handles search form submission
  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    // this triggers the query, separation of concerns for running search not on every keystroke
    setSubmittedSearch(searchTerm);
  };

  // Show 10k/10q form using iframe
  const showForm = async (form: any) => {
    if (cikStr) {
      try {
        const response = await fetchSECForm(form, cikStr);

        // immutable large HTML text data object
        const blob = new Blob([response], { type: "text/html" });

        // url that represents the blob object
        const blobUrl = URL.createObjectURL(blob);

        setSelectedPdfUrl(blobUrl);
        setView(View.PDF);
        setActiveTable(ActiveTable.FINANCIALS);
      } catch (error) {
        console.error("Error fetching the SEC form:", error);
      }
    }
  };

  const toggleMenu = (command: string): void => {
    setMenuVisible(command === "show");
  };

  const setPosition = ({ top, left }: { top: number; left: number }): void => {
    setMenuPosition({ top, left });
    toggleMenu("show");
  };

  const handleIframeLoad = () => {
    setIframeLoaded(true);
    // Ensure the iframe is fully loaded before attaching the event listener
    const iframeDoc =
      iframeRef.current?.contentDocument ||
      // cross origin frame error for src pdfUrl -> fixed
      iframeRef.current?.contentWindow?.document;

    // Attach the event listener for text selection
    const onMouseUp = () => {
      const selected = getSelectedText("frameId");

      // can use this selected text for backend scripts in the future
      setSelectedText(selected);

      if (selected.trim() !== "") {
        highlightSelectedText("frameId");
      }
    };

    // const handleRightClick = (e: MouseEvent) => {
    //   e.preventDefault();
    // };

    iframeDoc?.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      setPosition({ top: e.pageY, left: e.pageX });
      return false;
    });

    window.addEventListener("click", (e) => {
      if (menuVisible) toggleMenu("hide");
    });

    iframeDoc?.addEventListener("mouseup", onMouseUp);
    // iframeDoc?.addEventListener("contextmenu", handleRightClick);

    // Clean up the event listener when the component unmounts or the iframe reloads
    return () => {
      iframeDoc?.removeEventListener("mouseup", onMouseUp);
      // iframeDoc?.removeEventListener("contextmenu", handleRightClick);
    };
  };

  const [loaderRef, scrollerRef] = useInfiniteScroll({
    hasMore: hasNextPage ?? false,
    onLoadMore: fetchNextPage,
  });

  const sortTranscripts = (transcripts: Transcripts) => {
    transcripts.sort((a, b) => {
      // Get integer value for year of the transcript from file name
      const yearA = parseInt(parseFileDate(a.name));
      const yearB = parseInt(parseFileDate(b.name));

      // If the year is different
      if (yearA !== yearB) {
        // Sort by descending order by year
        return yearB - yearA;
      } else {
        // If the year is same, sort by descending order by quarter
        const quarterA = parseFileName(a.name);
        const quarterB = parseFileName(b.name);

        // localeCompare is used to sort by descending order since Q# is a non-ASCII character
        return quarterB.localeCompare(quarterA);
      }
    });
  };

  const getEarningsCallTranscripts = async (ticker: string) => {
    const url = `/api/getTranscriptsByTicker/${ticker}`;
    try {
      const data = await fetch(url, {
        method: "GET",
      }).then((response) => response.json());
      sortTranscripts(data.data);
      setTranscripts(data.data);
    } catch (error) {
      console.error("error getting transcripts", error);
    }
  };

  const formatTranscriptToHTML = (transcript: string) => {
    // Format the transcript text so the speakers are bolded
    return transcript
      .replace(/(^|\n)([A-Za-z\s\-]+)(\n|$)/g, "$1<b>$2</b><b>:</b><br/><br/>")
      .replace(/(\.|\!|\?)\s*$/gm, "$1<br/><br/>");
  };

  // Show transcript using iframe
  const showTranscript = async (form: any) => {
    const response = await fetch(form.publicURL);
    const transcriptText = await response.text();
    const correctedText = transcriptText.replace(/�/g, "’");
    const formattedHTML = formatTranscriptToHTML(correctedText);
    setSelectedPdfUrl(formattedHTML);
    setView(View.TRANSCRIPT);
    setActiveTable(ActiveTable.TRANSCRIPTS);
  };

  const handle10QKButtonClick = () => {
    setView(View.PDF);
    setActiveTable(ActiveTable.FINANCIALS);
  };

  const handleTranscriptsButtonClick = () => {
    // When user clicks on TRANSCRIPTS button, set the list view to w-2/6
    setView(View.TRANSCRIPT);
    setActiveTable(ActiveTable.TRANSCRIPTS);

    // Reset the source that's shown on iframe
    setSelectedPdfUrl("");
  };

  return (
    <div className="flex flex-col items-center bg-white h-screen">
      <div
        className={`w-full flex flex-row mb-5 ${
          !companyName && "justify-center"
        }`}
      >
        {companyName ? (
          <div className="w-1/3 text-left m-5 ml-6 mt-6">
            <h1 className="text-xl font-semibold text-black">{companyName}</h1>
            <h3 className="text-sm text-zinc-500">
              {"Nasdaq: " + ticker?.toUpperCase()}
            </h3>
          </div>
        ) : null}
        <div className="w-2/3 m-5">
          <form onSubmit={handleSearch}>
            <Input
              label="Search"
              isClearable
              radius="lg"
              value={searchTerm}
              onChange={handleChange}
              onClear={clearData}
              classNames={{
                label: "text-black/50 dark:text-white/90",
                input: [
                  "bg-transparent",
                  "text-black/90 dark:text-white/90",
                  "placeholder:text-default-700/50 dark:placeholder:text-white/60",
                ],
                innerWrapper: "bg-transparent justify-end",
                inputWrapper: [
                  "shadow-xl",
                  "bg-default-200/50",
                  "dark:bg-default/60",
                  "backdrop-blur-xl",
                  "backdrop-saturate-200",
                  "hover:bg-default-200/70",
                  "dark:hover:bg-default/70",
                  "group-data-[focused=true]:bg-default-200/50",
                  "dark:group-data-[focused=true]:bg-default/60",
                  "!cursor-text",
                ],
              }}
              placeholder="Type to search..."
            />
          </form>
        </div>
      </div>
      <div className="flex flex-wrap md:flex-nowrap md:flex-row w-full mt-3 items-stretch">
        <div
          className={`p-3 ${
            view === View.LIST
              ? "w-full w-1/2 pl-8 pr-8 mt-10"
              : activeTable === ActiveTable.FINANCIALS
                ? "w-2/6 pl-3"
                : view === View.TRANSCRIPT
                  ? "hidden"
                  : ""
          }`}
        >
          {view === View.LIST && (
            <h1 className="m-1 text-black font-semibold mb-4">Financials</h1>
          )}
          {false && (view === View.PDF || view === View.TRANSCRIPT) && (
            <>
              <div className="flex flex-row mb-2 gap-x-1.5">
                <div className="font-semibold">
                  <Button variant="flat" onClick={handle10QKButtonClick}>
                    10-Q/K
                  </Button>
                </div>
                <div className="">
                  <Button variant="flat" onClick={handleTranscriptsButtonClick}>
                    TRANSCRIPTS
                  </Button>
                </div>
              </div>
            </>
          )}
          <Table
            baseRef={scrollerRef}
            aria-label="Financials Table"
            classNames={{
              base: `${MAX_HEIGHT} overflow-hidden`,
              table: "min-h-[470px] text-black",
            }}
            className="shadow-md rounded-xl mt-8"
            bottomContent={
              hasNextPage ? (
                <div className="flex w-full justify-center">
                  <Spinner ref={loaderRef} color="white" />
                </div>
              ) : null
            }
          >
            <TableHeader>
              <TableColumn key="form">Form</TableColumn>
              <TableColumn key="name">Name</TableColumn>
              <TableColumn key="filingDate">Date</TableColumn>
            </TableHeader>
            <TableBody
              emptyContent={isLoadingFilings ? "" : "No rows to display."}
              isLoading={isLoadingFilings}
              loadingContent={<Spinner label="Loading..." />}
            >
              {recentFilings.map((form: FilteredForm) => (
                <TableRow
                  key={form.filingDate}
                  onClick={() => showForm(form)}
                  className="clickable-row cursor-pointer hover:bg-gray-200"
                >
                  <TableCell>{form.form}</TableCell>
                  <TableCell>
                    {form.form === "10-Q"
                      ? "Quarterly Report"
                      : form.form === "10-K"
                        ? "Annual Report"
                        : ""}
                  </TableCell>
                  <TableCell>{formatDate(form.filingDate)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {/* )} */}

        <div
          className={`p-3 ${
            view === View.LIST
              ? "w-full w-1/2 pl-8 pr-8 mt-10"
              : activeTable === ActiveTable.TRANSCRIPTS
                ? "w-2/6 pl-3"
                : view === View.PDF
                  ? "hidden"
                  : ""
          }`}
        >
          {view === View.LIST && (
            <h1 className="m-1 text-black font-semibold mb-4">Transcripts</h1>
          )}
          {(view === View.PDF || view === View.TRANSCRIPT) && (
            <>
              <div className="flex flex-row mb-2 gap-x-1.5">
                <div className="font-semibold">
                  <Button variant="flat" onClick={handle10QKButtonClick}>
                    10-Q/K
                  </Button>
                </div>
                <div className="">
                  <Button variant="flat" onClick={handleTranscriptsButtonClick}>
                    TRANSCRIPTS
                  </Button>
                </div>
              </div>
            </>
          )}
          <Table
            aria-label="Financials Table"
            classNames={{
              base: `${MAX_HEIGHT} overflow-hidden`,
              table: "min-h-[470px] text-black",
            }}
            className="shadow-md rounded-xl mt-8"
          >
            <TableHeader>
              <TableColumn>Form</TableColumn>
              <TableColumn>Name</TableColumn>
              <TableColumn>Date</TableColumn>
            </TableHeader>
            <TableBody emptyContent={"No rows to display."}>
              {transcripts.map(
                (form: { name: string; publicURL: string }, index: number) => (
                  <TableRow
                    key={index}
                    onClick={() => showTranscript(form)}
                    className="clickable-row cursor-pointer hover:bg-gray-200"
                  >
                    <TableCell>TRNSC</TableCell>
                    <TableCell>
                      Earnings Call {parseFileName(form.name)}
                    </TableCell>
                    <TableCell>{parseFileDate(form.name)}</TableCell>
                  </TableRow>
                ),
              )}
            </TableBody>
          </Table>
        </div>

        <CustomContextMenu
          visible={menuVisible}
          top={menuPosition.top}
          left={menuPosition.left}
          onOptionClick={() => console.log("Explore option clicked")}
        />

        {view !== View.LIST && (
          <div
            className={`mr-3 mt-1 ml-1 mb-3 bg-white text-black left-shadow`}
          >
            {(view === View.PDF || view === View.TRANSCRIPT) && (
              <div className="p-2 w-3/4 ms-3">
                <iframe
                  id="frameId"
                  ref={iframeRef}
                  src={view === View.PDF ? selectedPdfUrl : undefined}
                  srcDoc={view === View.TRANSCRIPT ? selectedPdfUrl : undefined}
                  width="870"
                  height="615"
                  onLoad={handleIframeLoad}
                  style={{ display: iframeLoaded ? "block" : "hidden" }}
                ></iframe>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
