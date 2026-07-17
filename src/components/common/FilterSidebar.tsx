interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FilterSidebar({ isOpen, onClose }: FilterSidebarProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" onClick={onClose}>
      <aside className="h-full w-80 max-w-[85vw] bg-white p-6 shadow-xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Filters</h3>
          <button onClick={onClose} className="text-sm font-semibold text-primary">Close</button>
        </div>
        <div className="mt-6 space-y-4 text-sm text-slate-600">
          <div className="rounded-2xl bg-slate-50 p-4">Price, rating, and city controls appear on the listing page.</div>
          <div className="rounded-2xl bg-slate-50 p-4">This sidebar is ready to connect to your future API filters.</div>
        </div>
      </aside>
    </div>
  );
}
