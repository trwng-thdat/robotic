'use client';

import React, { useEffect, useState } from 'react';
import { ChevronDown, BookOpen, FileText } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

interface StageRule {
  id: string;
  stage: string;
  group: string;
  html_content: string;
  created_at: string;
  updated_at: string;
}

interface StageRulesDisplayProps {
  group: 'A' | 'B' | 'C';
}

export function StageRulesDisplay({ group }: StageRulesDisplayProps) {
  const [rules, setRules] = useState<StageRule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedStage, setExpandedStage] = useState<string | null>(null);

  useEffect(() => {
    const fetchRules = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/stage-rules/by-group?group=${group}`);
        if (!res.ok) {
          throw new Error('Failed to fetch rules');
        }
        const data = await res.json();
        setRules(Array.isArray(data) ? data : []);
        if (data.length > 0) {
          setExpandedStage(data[0].stage);
        }
      } catch (error) {
        console.error('Error fetching stage rules:', error);
        toast.error('Không thể tải luật lệ');
        setRules([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRules();
  }, [group]);

  const groupedByStage = rules.reduce(
    (acc, rule) => {
      if (!acc[rule.stage]) {
        acc[rule.stage] = [];
      }
      acc[rule.stage].push(rule);
      return acc;
    },
    {} as Record<string, StageRule[]>
  );

  const stages = Object.keys(groupedByStage).sort();

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">Thể Lệ Thi Đấu</h2>
        </div>
        <p className="text-slate-500 mb-10 max-w-2xl">
          Luật lệ chi tiết cho từng vòng thi. Hãy đọc kỹ các yêu cầu trước khi bắt đầu lập trình.
        </p>

        {/* Loading */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 rounded-xl" />
            ))}
          </div>
        ) : rules.length === 0 ? (
          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 font-medium">Chưa có luật lệ nào cho bảng này</p>
            <p className="text-slate-400 text-sm mt-1">Vui lòng quay lại sau</p>
          </div>
        ) : (
          <div className="space-y-3">
            {stages.map((stage) => {
              const isOpen = expandedStage === stage;
              return (
                <div
                  key={stage}
                  className={`rounded-2xl border-2 overflow-hidden transition-all duration-200 ${
                    isOpen
                      ? 'border-primary/40 shadow-md shadow-primary/5'
                      : 'border-slate-200 hover:border-primary/30'
                  }`}
                >
                  {/* Accordion trigger */}
                  <button
                    onClick={() => setExpandedStage(isOpen ? null : stage)}
                    className={`w-full flex items-center justify-between px-6 py-4 transition-colors duration-200 ${
                      isOpen ? 'bg-primary/5' : 'bg-white hover:bg-slate-50'
                    }`}
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-200 ${isOpen ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600'}`}>
                        {stages.indexOf(stage) + 1}
                      </div>
                      <h3 className={`text-lg font-bold text-left transition-colors duration-200 ${isOpen ? 'text-primary' : 'text-foreground'}`}>
                        {stage}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </button>

                  {/* Accordion content */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-[9999px]' : 'max-h-0'
                    }`}
                  >
                    <div className="border-t border-slate-200 px-6 py-6 bg-white">
                      {groupedByStage[stage].map((rule, idx) => (
                        <div
                          key={rule.id}
                          className={idx > 0 ? 'mt-6 pt-6 border-t border-slate-100' : ''}
                        >
                          <div
                            className="prose prose-sm max-w-none text-foreground prose-headings:font-bold prose-a:text-primary"
                            dangerouslySetInnerHTML={{ __html: rule.html_content }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
