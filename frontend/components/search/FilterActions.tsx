// // components/filters/FilterActions.tsx
// import { memo } from 'react';
// import { FiSearch } from 'react-icons/fi';
// import { PrimaryButton } from '../ui/PrimaryButton';

// interface FilterActionsProps {
//   onApply: () => void;
//   onClear?: () => void;
//   isLoading: boolean;
//   hasActiveFilters?: boolean;
// }

// export const FilterActions = memo(({ 
//   onApply, 
//   isLoading,
// }: FilterActionsProps) => {
//   return (
//     <div className="pt-4 border-t border-white/[0.08]">
//       <PrimaryButton
//         onClick={onApply}
//         loading={isLoading}
//         variant="primary"
//         size="lg"
//         fullWidth
//         className="rounded-xl text-sm font-semibold"
//       >
//         <FiSearch className="w-4 h-4 shrink-0" />
//         <span>Найти</span>
//       </PrimaryButton>
//     </div>
//   );
// });

// FilterActions.displayName = 'FilterActions';