export default function SkeletonCard() {
    return (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 animate-pulse">
            <div className="flex items-center justify-between mb-5">
                <div className="h-5 bg-zinc-200 dark:bg-zinc-800 rounded w-40" />
                <div className="h-5 bg-zinc-200 dark:bg-zinc-800 rounded w-20" />
            </div>
            <div className="space-y-3">
                <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-28 mb-2" />
                <div className="h-10 bg-zinc-100 dark:bg-zinc-800 rounded-lg" />
                <div className="h-10 bg-zinc-100 dark:bg-zinc-800 rounded-lg" />
            </div>
        </div>
    );
}
