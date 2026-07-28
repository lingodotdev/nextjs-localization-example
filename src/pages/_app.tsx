import type { AppProps } from "next/app";
import { withLingoApp, LingoHead } from "@lingo.dev/react-next/pages/client";

// withLingoApp wires LingoProvider from the router locale and page messages.
// LingoHead adds hreflang tags for the current route.
export default withLingoApp(function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <LingoHead />
      <Component {...pageProps} />
    </>
  );
});
