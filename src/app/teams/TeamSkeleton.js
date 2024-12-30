import React from "react";

const TeamSkeleton = () => {
  const skeletonItems = Array(8).fill(null);

  return (
    <div className="space-y-16 animate-pulse">
      {/* Section Title Skeleton */}
      <div className="flex flex-col items-center mb-12">
        <div className="w-64 h-8 bg-secondary/20 rounded-lg"></div>
        <div className="w-24 h-1 bg-secondary/20 rounded-full mt-4"></div>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skeletonItems.map((_, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-6 rounded-xl bg-background/50 border border-secondary/20"
          >
            {/* Avatar Skeleton */}
            <div className="w-48 h-48 rounded-full bg-secondary/20 mb-4"></div>

            {/* Name Skeleton */}
            <div className="w-32 h-6 bg-secondary/20 rounded mb-2"></div>
            <div className="w-24 h-4 bg-secondary/20 rounded mb-4"></div>

            {/* Social Links Skeleton */}
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-secondary/20"></div>
              <div className="w-8 h-8 rounded-full bg-secondary/20"></div>
              <div className="w-8 h-8 rounded-full bg-secondary/20"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamSkeleton;
