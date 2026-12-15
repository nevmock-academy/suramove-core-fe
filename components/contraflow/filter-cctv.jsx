
"use client";

import { useState } from "react";

export default function FilterCctv({ cctvList = [], onApply }) {
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [showOptions, setShowOptions] = useState(false);
  const [period, setPeriod] = useState("harian");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const filteredCctv = cctvList.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) &&
    !selectedIds.includes(item.id)
  );
  const addCctv = (item) => {
    setSelectedIds((prev) => [...prev, item.id]);
    setSearch("");
    setShowOptions(false);
  };
  const removeCctv = (id) => {
    setSelectedIds((prev) =>
      prev.filter((item) => item !== id)
    );
  };
  const selectAll = () => {
    setSelectedIds(cctvList.map((item) => item.id));
  };
  const handleApply = () => {
    onApply({
      selectedIds,
      period,
      startDate,
      endDate,
      selectedMonth,
    });
  };
  return (
    <div className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h2 className="mb-5 text-lg font-bold">
        OPSI FILTER
      </h2>
      <div>
        <label className="mb-2 block text-sm font-semibold">
          Pilih CCTV
        </label>
        <div className="relative">
          <div className="flex items-center rounded-md border border-gray-300 px-3">
            <span className="text-gray-400">⌕</span>
            <input
              type="text"
              value={search}
              placeholder="Cari CCTV..."
              onFocus={() => setShowOptions(true)}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowOptions(true);
              }}
              className="w-full p-2 text-sm outline-none"
            />
          </div>

          {showOptions && (
            <div className="absolute left-0 right-0 top-full z-20 mt-1 max-h-48 overflow-y-auto rounded-md border border-gray-200 bg-white shadow-lg">
              {filteredCctv.length > 0 ? (
                filteredCctv.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => addCctv(item)}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-indigo-50"
                  >
                    <span className="text-indigo-700">+</span>
                    {item.name}
                  </button>
                ))
              ) : (
                <p className="p-3 text-center text-xs text-gray-400">
                  {cctvList.length === 0
                    ? "Belum ada data CCTV"
                    : "CCTV tidak ditemukan"}
                </p>
              )}

            </div>
          )}
        </div>

        <button
          type="button"
          onClick={selectAll}
          disabled={cctvList.length === 0}
          className="mt-2 text-xs font-medium text-indigo-700 disabled:text-gray-400"
        >
          Pilih semua CCTV
        </button>
        <div className="mt-3 max-h-40 space-y-2 overflow-y-auto">

          {selectedIds.map((id) => {
            const item = cctvList.find((cctv) => cctv.id === id);
            if (!item) return null;
            return (
              <div
                key={id}
                className="flex items-center justify-between rounded-md bg-indigo-50 px-3 py-2"
              >
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked
                    readOnly
                    className="accent-indigo-900"
                  />
                  {item.name}
                </label>
                <button
                  type="button"
                  onClick={() => removeCctv(id)}
                  className="text-gray-500 hover:text-red-500"
                >
                  x
                </button>
              </div>
            );
          })}

          {selectedIds.length === 0 && (
            <p className="py-2 text-xs text-gray-400">
              Belum ada CCTV dipilih.
            </p>
          )}

        </div>
      </div>

      <div className="mt-6">
        <h3 className="mb-3 text-sm font-semibold">
          Pilih Periode
        </h3>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="radio"
            name="period"
            checked={period === "harian"}
            onChange={() => setPeriod("harian")}
          />
          Harian
        </label>

        {period === "harian" && (
          <div className="mt-3 grid grid-cols-2 gap-2">

            <div>
              <label className="mb-1 block text-xs">
                Tanggal Awal
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-md border p-2 text-xs"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs">
                Tanggal Akhir
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full rounded-md border p-2 text-xs"
              />
            </div>

          </div>
        )}

        <label className="mt-4 flex items-center gap-2 text-sm">
          <input
            type="radio"
            name="period"
            checked={period === "bulanan"}
            onChange={() => setPeriod("bulanan")}
          />
          Bulanan
        </label>
        {period === "bulanan" && (
          <input
            type="Month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="mt-3 w-full rounded-md border p-2 text-sm"
          />
        )}
      </div>
      <div className="mt-auto pt-8">
        <button
          type="button"
          onClick={handleApply}
          className="w-full rounded-md bg-[#17053f] py-2.5 text-sm font-semibold text-white hover:bg-indigo-900"
        >
          Terapkan
        </button>
      </div>

    </div>
  );
}
