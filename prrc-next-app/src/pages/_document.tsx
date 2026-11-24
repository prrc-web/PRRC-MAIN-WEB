import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";

import { PREPAINT_SCRIPT } from "../lib/a11yPrefs";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/*
          Applies saved accessibility preferences — theme, reduced motion and
          text size — to <html> before the first paint. strategy
          "beforeInteractive" puts it in <head> and runs it ahead of the page
          bundle, so there is no flash of the wrong theme or a jump in type
          size (FOUC). beforeInteractive scripts must live in _document, not
          _app.

          dangerouslySetInnerHTML rather than a text child: the script body
          contains quotes and braces that React would otherwise HTML-escape,
          which corrupts inline JS.
        */}
        <Script
          id="a11y-preferences"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: PREPAINT_SCRIPT }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
