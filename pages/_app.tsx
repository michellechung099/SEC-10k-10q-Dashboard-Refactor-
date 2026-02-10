import { AppProps } from "next/app";
import Layout from "../components/layout";
import "../styles/globals.css";
import { NextUIProvider } from "@nextui-org/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

// create a client
const queryClient = new QueryClient();

function MyApp({ Component, pageProps, ...appProps }: AppProps) {
  const getContent = () => {
    if (appProps.router.pathname.startsWith(`/dashboard`)) {
      return (
        <NextUIProvider>
          <Layout>
            <Component {...pageProps} />{" "}
          </Layout>
        </NextUIProvider>
      );
    }

    return <Component {...pageProps} />;
  };

  return (
    <QueryClientProvider client={queryClient}>
      <main>{getContent()}</main>
      {process.env.NODE_ENV === "development" && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}

export default MyApp;
