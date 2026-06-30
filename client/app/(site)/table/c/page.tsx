'use client';

import React, { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';

const isHtmlEmpty = (html: string | null | undefined) => {
  if (!html) return true;
  const trimmed = html.trim();
  return (
    trimmed === '' ||
    trimmed === '<p></p>' ||
    trimmed === '<p><br></p>' ||
    trimmed === '<p>&nbsp;</p>'
  );
};

export default function TableCDetail() {
  const [table, setTable] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [expandedSection, setExpandedSection] = useState<number | null>(0);

  useEffect(() => {
    async function fetchTable() {
      try {
        const res = await fetch('/api/tables/name/c');
        if (res.ok) {
          const result = await res.json();
          if (result) {
            setTable(result);
          }
        }
      } catch (error) {
        console.error('Failed to fetch table C:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchTable();
  }, []);

  return (
    <div className="bg-white text-foreground min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="text-center md:text-left flex-1">
              <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest">
                Bảng Thi Nâng Cao
              </span>
              <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-4">
                BẢNG <span className="text-emerald-600">C</span>
              </h1>
            </div>
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-500 p-1">
              <div className="w-full h-full rounded-3xl bg-white flex items-center justify-center text-emerald-600 text-8xl font-black">
                C
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Thể Lệ Chi Tiết
          </h2>

          {table?.html && !isHtmlEmpty(table.html) && (
            <div className="mx-auto max-w-5xl mb-12 rounded-2xl border border-border bg-white p-6 shadow-md md:p-10">
              <article
                className="prose prose-zinc max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-6 prose-h2:text-2xl prose-h3:mt-4 prose-h3:text-xl prose-p:my-4 prose-p:leading-7 prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-blockquote:rounded-r-lg prose-blockquote:border-l-4 prose-blockquote:border-primary/60 prose-blockquote:bg-primary/5 prose-blockquote:px-4 prose-blockquote:py-3 prose-figure:my-6 prose-img:rounded-xl prose-img:border prose-img:border-border prose-table:block prose-table:w-full prose-table:overflow-x-auto prose-th:bg-muted/60 prose-th:px-3 prose-th:py-2 prose-td:px-3 prose-td:py-2"
                dangerouslySetInnerHTML={{ __html: table.html }}
              />
            </div>
          )}

          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl md:text-2xl font-bold">
              Tài Liệu Thể Lệ PDF
            </h3>
            {!isLoading && (
              <a
                href={table?.pdf_url || '/tableC.pdf'}
                target="_blank"
                rel="noopener noreferrer"
                title="Mở trong tab mới"
                className="inline-flex items-center justify-center w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full hover:bg-emerald-600 hover:text-white transition-colors duration-200 shrink-0"
              >
                <ExternalLink size={20} />
              </a>
            )}
          </div>
          <div className="w-full h-[80vh] rounded-2xl overflow-hidden border border-border bg-white shadow relative">
            {isLoading ? (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
              </div>
            ) : (
              <iframe
                src={table?.pdf_url || '/tableC.pdf'}
                className="w-full h-full"
                title="Table C Rules PDF"
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
