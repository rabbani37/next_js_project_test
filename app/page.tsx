import { Skeleton } from "@/components/ui/skeleton";


export default function Home() {
  return (
    <div className="max-h-screen max-w-7xl mx-auto ">

      <h1 className="text-xl font-medium">Hello NextJS (Updated)</h1>



      <div>

        <div className="flex items-center gap-4  bg-amber-100 rounded-2xl p-5">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2 ">
            <Skeleton className="h-10 w-3xl" />
            <Skeleton className="h-30 w-3xl" />
          </div>
        </div>
      </div>


    </div>
  );
}
