import { DraftNotice } from "./DraftBadge";

export interface AnswerTable {
  caption: string;
  head: string[];
  rows: string[][];
}

interface AnswerBlockProps {
  id: string;
  /** The question patients ask; becomes the section's H2. */
  question: string;
  /** A self-contained answer that names the clinic, written to be quoted on its own. */
  answer: string;
  table?: { title: string } & AnswerTable;
  list?: { title: string; items: string[]; ordered?: boolean };
  /** What the physician still has to confirm in this block. */
  draftNote?: string;
  tone?: "light" | "white";
}

// Answer-block pattern: question heading, direct answer, then a table and/or list.
// Keep the wording to claims the page already makes; the draft note says what is not.
export default function AnswerBlock({ id, question, answer, table, list, draftNote, tone = "light" }: AnswerBlockProps) {
  const ListTag = list?.ordered ? "ol" : "ul";
  return (
    <section id={`${id}-answer`} aria-labelledby={`${id}-answer-h`} className={`py-20 ${tone === "white" ? "bg-white" : "bg-slate-50"}`}>
      <div className="container mx-auto px-4 max-w-3xl">
        {draftNote && <DraftNotice>{draftNote}</DraftNotice>}
        <h2 id={`${id}-answer-h`} className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
          {question}
        </h2>
        <p className="text-lg text-slate-700 leading-relaxed mb-10">{answer}</p>

        {table && (
          <>
            <h3 className="text-xl font-bold text-slate-800 mb-3">{table.title}</h3>
            <div className="overflow-x-auto mb-10">
              <table className="w-full text-left text-slate-600 bg-white rounded-xl overflow-hidden">
                <caption className="sr-only">{table.caption}</caption>
                <thead className="bg-slate-100 text-slate-800">
                  <tr>{table.head.map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {table.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, i) => (
                        <td key={i} className={`p-3 ${i === 0 ? "font-semibold" : ""}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {list && (
          <>
            <h3 className="text-xl font-bold text-slate-800 mb-3">{list.title}</h3>
            <ListTag className={`${list.ordered ? "list-decimal" : "list-disc"} pl-5 space-y-2 text-slate-600`}>
              {list.items.map((item) => <li key={item}>{item}</li>)}
            </ListTag>
          </>
        )}
      </div>
    </section>
  );
}
