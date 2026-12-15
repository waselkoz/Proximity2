// Shown while a page is loading during navigation (for example home to a case study).
// Mirrors the page shape: heading, two lines of text, then two project images.
export default function Loading() {
  return (
    <div role="status" className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 sm:px-8 sm:pt-40">
      <span className="sr-only">Loading</span>
      <div aria-hidden>
        <div className="skeleton h-4 w-28 rounded-full" />
        <div className="skeleton mt-6 h-14 w-[min(640px,92%)] rounded-2xl sm:h-20" />
        <div className="skeleton mt-6 h-4 w-[min(520px,84%)] rounded-full" />
        <div className="skeleton mt-3 h-4 w-[min(420px,68%)] rounded-full" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 sm:mt-16">
          <div className="skeleton aspect-[16/10] rounded-[28px]" />
          <div className="skeleton aspect-[16/10] rounded-[28px] max-md:hidden" />
        </div>
      </div>
    </div>
  );
}
