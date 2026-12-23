export function ArticleLockedPreview() {
  return (
    <section className="not-prose my-8 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
      <div className="relative min-h-[230px] overflow-hidden p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none space-y-4 blur-[6px]"
        >
          <div className="h-5 w-full rounded-full bg-slate-300" />
          <div className="h-5 w-[94%] rounded-full bg-slate-300" />
          <div className="h-5 w-[82%] rounded-full bg-slate-300" />
          <div className="h-6 w-[46%] rounded-full bg-slate-400" />
          <div className="h-5 w-full rounded-full bg-slate-300" />
          <div className="h-5 w-[89%] rounded-full bg-slate-300" />
          <div className="h-5 w-[76%] rounded-full bg-slate-300" />
        </div>

        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-white/20 via-white/75 to-white px-5">
          <div className="max-w-md rounded-[1.5rem] border border-white bg-white/95 p-6 text-center shadow-xl backdrop-blur">
            <span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="5"
                  y="10"
                  width="14"
                  height="11"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="2"
                />

                <path
                  d="M8 10V7a4 4 0 0 1 8 0v3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>

            <h3 className="mt-4 text-lg font-black text-slate-950">
              Jawaban berikutnya tidak ditampilkan
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Pesan pembahasan lanjutan melalui tombol WhatsApp
              di bawah.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}