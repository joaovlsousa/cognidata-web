import { Skeleton } from '@/components/ui/skeleton'

export function ProfileDetailsSkeleton() {
  return (
    <div className="mx-auto w-full space-y-10 md:max-w-2/3">
      <div className="grid place-items-center">
        <Skeleton className="size-32 rounded-full" />
      </div>

      <div className="space-y-7">
        <Skeleton className="w-full h-10" />

        <div className="flex flex-col gap-7 md:flex-row md:items-center">
          <Skeleton className="h-10 w-full md:flex-1" />
          <Skeleton className="h-10 w-full md:w-1/4" />
        </div>

        <Skeleton className="w-1/3 h-10" />
      </div>
    </div>
  )
}
