import { ReactNode } from "react";

type CategoryCardProps = {
  icon: ReactNode;
  label: string;
};

export default function CategoryCard({ icon, label }: CategoryCardProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 sm:px-5 sm:py-3 bg-white rounded-xl border border-gray-200 
                    w-full sm:w-auto max-w-xs">
      <div className="w-5 h-5 md:w-10 md:h-10 flex items-center justify-center rounded-lg bg-green-100 text-green-700 flex-shrink-0">
        {icon}
      </div>
      <span className="font-semibold text-gray-800 truncate">
        {label}
      </span>
    </div>
  );
}
