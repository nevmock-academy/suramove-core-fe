"use client"

import { useQuery } from "@tanstack/react-query"

import { getAllCctv } from "@/features/cctv/api"

export function useCctvList() {
  return useQuery({
    queryKey: ["cctv", "all"],
    queryFn: getAllCctv,
    refetchInterval: 30_000,
  })
}
