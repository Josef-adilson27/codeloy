import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "./SkeletonBase";
import { AdminUsersSkeleton } from "./AdminUsersSkeleton";

export const AdminDashboardSkeleton = () => (
  <div aria-hidden="true" className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
    {/* Header */}
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-2">
        <SkeletonBlock className="h-8 w-64" />
        <SkeletonBlock className="h-4 w-80 opacity-65" />
      </div>
      <SkeletonBlock className="h-10 w-32 rounded-lg" />
    </div>

    {/* 4 KPI Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {[0, 1, 2, 3].map((idx) => (
        <SkeletonSurface key={idx} className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <SkeletonBlock className="h-3.5 w-28 opacity-70" />
            <SkeletonCircle className="w-8 h-8" />
          </div>
          <SkeletonBlock className="h-8 w-20" />
          <SkeletonBlock className="h-3.5 w-40 opacity-60" />
        </SkeletonSurface>
      ))}
    </div>

    {/* Tabs */}
    <div className="flex items-center gap-2">
      {[0, 1, 2, 3].map((idx) => (
        <SkeletonBlock key={idx} className="h-10 w-28 rounded-lg" />
      ))}
    </div>

    {/* Active Section */}
    <AdminUsersSkeleton rows={5} />
  </div>
);

export default AdminDashboardSkeleton;
