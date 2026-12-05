import type { ComponentProps, ComponentType, ReactNode } from "react";
import { SkeletonBlock } from "./SkeletonBase";
import { SKELETON_REGISTRY, SkeletonKey } from "./registry";


export type SkeletonFactoryProps<K extends SkeletonKey = SkeletonKey> = {
  type: K;
  fallback?: ReactNode;
} & ComponentProps<(typeof SKELETON_REGISTRY)[K]>;

export function SkeletonFactory<K extends SkeletonKey>({
  type,
  fallback,
  ...props
}: SkeletonFactoryProps<K>) {
  const Component = SKELETON_REGISTRY[type] as
    | ComponentType<Record<string, unknown>>
    | undefined;

  if (!Component) {
    return (
      <>{fallback ?? <SkeletonBlock className="h-24 w-full" radius="xl" />}</>
    );
  }

  return <Component {...props} />;
}

export default SkeletonFactory;
