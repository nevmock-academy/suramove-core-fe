"use client";

import { useState } from "react";
import FilterCctv from "@/components/contraflow/filter-cctv";
import CctvGrid from "@/components/contraflow/grid-cctv";

export default function MonitoringCctv() {
    const [filters, setFilters] = useState({
        selectedIds: [],
        period: "harian",
        startDate: "",
        endDate: "",
        month: "",
    });

    const cctvList = [];
    const filterdata = cctvList.filter((item) => {
        const matchCctv = filters.selectedIds.includes(item.id);
        let matchDate = true;
        if (filters.period === "harian") {
            if (filters.startDate && filters.endDate) {
                matchDate =
                    item.date >= filters.startDate &&
                    item.date <= filters.endDate;
            }
        }

        if (filters.period === "bulanan") {
            if (filters.month) {
                matchDate = item.date.startsWith(filters.month);
            }
        }
        return matchCctv && matchDate;
    });

    return (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[260px_minmax(0,1fr)]">
            <div>
                <FilterCctv cctvList={cctvList} onApply={setFilters} />
            </div>
            <div className="min-w-0">
                <CctvGrid data={filterdata} />
            </div>
        </div>
    );
}