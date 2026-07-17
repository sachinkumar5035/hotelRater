interface ErrorStateProps {
  title: string;
  description: string;
}

export default function ErrorState({ title, description }: ErrorStateProps) {
  return (
    <div className="rounded-[24px] border border-red-200 bg-red-50 p-8 text-center text-red-700">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm">{description}</p>
    </div>
  );
}
