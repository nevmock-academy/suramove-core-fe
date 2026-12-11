
"use client";

export default function CctvGrid({ data = [] }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-800">
          Monitoring CCTV
        </h2>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-md border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
        >
          ↓ Export Laporan
        </button>
      </div>

      {data.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {data.map((cctv) => (
            <div
              key={cctv.id}
              className="min-w-0"
            >
              <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                {cctv.image ? (
                  <img
                    src={cctv.image}
                    alt={cctv.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="text-center text-gray-400">
                    <div className="mb-2 text-3xl">
                      📹
                    </div>
                    <p className="text-xs">
                      Preview CCTV
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-2 text-center">
                <p className="text-xs font-semibold text-gray-700">
                  {cctv.name}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {cctv.date || "-"}
                </p>
              </div>

            </div>
          ))}

        </div>
      ) : (

        <div className="flex min-h-[350px] flex-col items-center justify-center text-center">

          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <span className="text-3xl">📹</span>
          </div>

          <h3 className="text-sm font-semibold text-gray-700">
            Belum Ada Data CCTV
          </h3>

          <p className="mt-2 max-w-xs text-xs text-gray-400">
            Silakan pilih CCTV melalui opsi filter
            untuk menampilkan monitoring.
          </p>

        </div>

      )}

    </div>
  );
}
