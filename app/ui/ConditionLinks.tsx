import Link from "next/link";
import { conditionPath, publishedConditions } from "@/app/lib/conditions";

/** Links from a clinic page to its published condition guides; renders nothing if there are none. */
export default function ConditionLinks({ clinicPath, title }: { clinicPath: string; title: string }) {
  const items = publishedConditions().filter((c) => c.clinic.path === clinicPath);
  if (!items.length) return null;
  return (
    <nav aria-label={title} className="py-16 bg-slate-50">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6 text-center">{title}</h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {items.map((c) => (
            <li key={c.slug}>
              <Link
                href={conditionPath(c.slug)}
                className="inline-block rounded-full border border-slate-300 bg-white px-5 py-2 font-semibold text-primary hover:border-primary hover:underline"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
