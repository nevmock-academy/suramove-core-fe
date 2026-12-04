import { api } from "@/lib/axios"

export async function getCctvList(params) {
  const response = await api.get("/v1/cctv", { params })
  return response.data
}

export async function getAllCctv() {
  const allCctv = []
  let page = 1
  let totalPages = 1

  do {
    const result = await getCctvList({ page, limit: 100 })
    allCctv.push(...result.data)
    totalPages = result.pagination?.totalPages ?? 1
    page += 1
  } while (page <= totalPages)

  return allCctv
}
