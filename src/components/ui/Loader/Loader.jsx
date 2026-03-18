export const Skeleton = ({ className = '', count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`skeleton rounded ${className}`} />
      ))}
    </>
  );
};

export const ProductCardSkeleton = () => (
  <div className="bg-white overflow-hidden">
    <Skeleton className="h-72 w-full" />
    <div className="p-6 space-y-3">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-10 w-full mt-2" />
    </div>
  </div>
);

export const PageLoader = () => (
  <div className="fixed inset-0 bg-brand-footer flex items-center justify-center z-50">
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        <div className="w-16 h-16 border-2 border-brand-red/20 rounded-full" />
        <div className="absolute inset-0 w-16 h-16 border-2 border-transparent border-t-brand-red rounded-full animate-spin" />
      </div>
      <span className="font-heading text-white text-2xl tracking-widest">
        DURAVITAL
      </span>
    </div>
  </div>
);

export const SectionLoader = () => (
  <div className="flex items-center justify-center py-20">
    <div className="relative">
      <div className="w-12 h-12 border-2 border-brand-red/20 rounded-full" />
      <div className="absolute inset-0 w-12 h-12 border-2 border-transparent border-t-brand-red rounded-full animate-spin" />
    </div>
  </div>
);

export default PageLoader;
