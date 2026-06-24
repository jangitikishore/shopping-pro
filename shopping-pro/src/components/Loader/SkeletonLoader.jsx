import React from 'react';

// Single Product Card Skeleton
export const ProductCardSkeleton = () => {
  return (
    <div className="glass-card rounded-2xl p-4 overflow-hidden flex flex-col h-[380px] justify-between">
      <div className="w-full h-48 rounded-xl bg-white/5 dark:bg-white/5 skeleton-shimmer" />
      <div className="mt-4 space-y-3">
        <div className="w-1/3 h-4 rounded bg-white/5 skeleton-shimmer" />
        <div className="w-3/4 h-5 rounded bg-white/5 skeleton-shimmer" />
        <div className="flex items-center gap-2">
          <div className="w-16 h-4 rounded bg-white/5 skeleton-shimmer" />
          <div className="w-8 h-4 rounded bg-white/5 skeleton-shimmer" />
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="w-1/3 h-6 rounded bg-white/5 skeleton-shimmer" />
        <div className="w-10 h-10 rounded-full bg-white/5 skeleton-shimmer" />
      </div>
    </div>
  );
};

// Grid of Product Skeletons
export const ProductGridSkeleton = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
};

// Product Details View Skeleton
export const ProductDetailsSkeleton = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square w-full rounded-2xl bg-white/5 skeleton-shimmer" />
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-xl bg-white/5 skeleton-shimmer" />
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-6">
          <div className="w-1/4 h-6 rounded bg-white/5 skeleton-shimmer" />
          <div className="w-3/4 h-8 rounded bg-white/5 skeleton-shimmer" />
          <div className="w-1/3 h-5 rounded bg-white/5 skeleton-shimmer" />
          
          <hr className="border-white/5" />
          
          <div className="w-1/4 h-7 rounded bg-white/5 skeleton-shimmer" />
          
          <div className="space-y-2">
            <div className="w-full h-4 rounded bg-white/5 skeleton-shimmer" />
            <div className="w-full h-4 rounded bg-white/5 skeleton-shimmer" />
            <div className="w-5/6 h-4 rounded bg-white/5 skeleton-shimmer" />
          </div>

          <hr className="border-white/5" />

          {/* Color Skeletons */}
          <div className="space-y-3">
            <div className="w-20 h-4 rounded bg-white/5 skeleton-shimmer" />
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-white/5 skeleton-shimmer" />
              <div className="w-8 h-8 rounded-full bg-white/5 skeleton-shimmer" />
              <div className="w-8 h-8 rounded-full bg-white/5 skeleton-shimmer" />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <div className="flex-1 h-12 rounded-xl bg-white/5 skeleton-shimmer" />
            <div className="flex-1 h-12 rounded-xl bg-white/5 skeleton-shimmer" />
            <div className="w-12 h-12 rounded-xl bg-white/5 skeleton-shimmer" />
          </div>
        </div>
      </div>
    </div>
  );
};
