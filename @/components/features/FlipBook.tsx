import { forwardRef, useRef, useState } from "react";
import type { ReactNode } from "react";
import HTMLFlipBook from "react-pageflip";

type PageProps = {
  children: ReactNode;
  density?: "soft" | "hard";
};

const Page = forwardRef<HTMLDivElement, PageProps>(function Page(
  { children, density = "soft" },
  ref
) {
  return (
    <div ref={ref} data-density={density} style={{ background: "#fff", padding: 24 }}>
      {children}
    </div>
  );
});

export default function FlipBook() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const book = useRef<any>(null);
  const [page, setPage] = useState(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <HTMLFlipBook
        ref={book}
        width={320}
        height={450}
        size="fixed"
        minWidth={320}
        maxWidth={320}
        minHeight={450}
        maxHeight={450}
        showCover
        maxShadowOpacity={0.5}
        mobileScrollSupport
        onFlip={(e) => setPage(e.data)}
        className=""
        style={{}}
        startPage={0}
        drawShadow
        flippingTime={800}
        usePortrait
        startZIndex={0}
        autoSize
        clickEventForward
        useMouseEvents
        swipeDistance={30}
        showPageCorners
        disableFlipByClick={false}
      >
        <Page density="hard">Cover</Page>
        <Page>Page 1</Page>
        <Page>Page 2</Page>
        <Page>Page 3</Page>
        <Page density="hard">Back cover</Page>
      </HTMLFlipBook>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => book.current?.pageFlip().flipPrev()}>Prev</button>
        <span>Oluwademilade {page}</span>
        <button onClick={() => book.current?.pageFlip().flipNext()}>Next</button>
      </div>
    </div>
  );
}