import { ArrowRight, FileSpreadsheet } from "lucide-react";

export function EmptyState({ title, body, action }: { title: string; body: string; action?: string }) {
  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-graphite text-ash">
        <FileSpreadsheet size={18} />
      </span>
      <h3 className="mt-4 text-[13px] font-medium text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-[11px] leading-5 text-fog">{body}</p>
      {action ? <span className="button-ghost mt-5 min-h-9 text-[10px]">{action} <ArrowRight size={12} /></span> : null}
    </div>
  );
}
