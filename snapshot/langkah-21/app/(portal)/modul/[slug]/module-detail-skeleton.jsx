import { Skeleton } from "@/components/ui/skeleton"

export function ModuleDetailSkeleton() {
  return (
    <>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-5 w-96" />
      </div>
      <Skeleton className="h-48 w-full rounded-xl" />
    </>
  )
}
