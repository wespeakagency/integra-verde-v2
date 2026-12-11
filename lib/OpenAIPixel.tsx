"use client"

import Script from "next/script"

const OPENAI_PIXEL_ID = process.env.NEXT_PUBLIC_OPENAI_PIXEL_ID
const OPENAI_PIXEL_DEBUG = process.env.NODE_ENV !== "production"

export default function OpenAIPixel() {
  if (!OPENAI_PIXEL_ID) {
    return null
  }

  return (
    <Script id="openai-pixel" strategy="afterInteractive">
      {`
                !function (w, d, s, u) {
                    if (w.oaiq) return;
                    var q = function () { q.q.push(arguments) };
                    q.q = [];
                    w.oaiq = q;
                    var j = d.createElement(s);
                    j.async = 1;
                    j.src = u;
                    var f = d.getElementsByTagName(s)[0];
                    f.parentNode.insertBefore(j, f);
                }(window, document, "script", "https://bzrcdn.openai.com/sdk/oaiq.min.js");

                oaiq("init", { pixelId: "${OPENAI_PIXEL_ID}", debug: ${OPENAI_PIXEL_DEBUG} });
            `}
    </Script>
  )
}
