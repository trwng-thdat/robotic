'use client';

import React, { useEffect, useState } from 'react';
import { ChevronDown, BookOpen } from 'lucide-react';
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
        // Auto expand first stage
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
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-8 h-8 text-emerald-600" />
          <h2 className="text-4xl font-bold">Thể Lệ Thi Đấu</h2>
        </div>
        <p className="text-slate-600 mb-12 max-w-2xl">
          Luật lệ chi tiết cho từng vòng thi. Hãy đọc kỹ các yêu cầu trước khi
          bắt đầu lập trình.
        </p>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20" />
            ))}
          </div>
        ) : rules.length === 0 ? (
          <div className="bg-slate-50 p-12 rounded-lg text-center">
            <p className="text-slate-600">
              Chưa có luật lệ nào cho bảng này
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {stages.map((stage) => (
              <div
                key={stage}
                className="border-2 border-slate-200 rounded-lg overflow-hidden hover:border-emerald-600 transition"
              >
                <button
                  onClick={() =>
                    setExpandedStage(expandedStage === stage ? null : stage)
                  }
                  className="w-full flex items-center justify-between p-6 bg-slate-50 hover:bg-slate-100 transition"
                >
                  <h3 className="text-xl font-bold text-foreground text-left">
                    {stage}
                  </h3>
                  <ChevronDown
                    className={`w-6 h-6 text-slate-600 transition ${
                      expandedStage === stage ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expandedStage === stage && (
                  <div className="border-t-2 border-slate-200 p-6 bg-white">
                    {groupedByStage[stage].map((rule, idx) => (
                      <div
                        key={rule.id}
                        className={`${idx > 0 ? 'mt-6 pt-6 border-t' : ''}`}
                      >
                        <div
                          className="prose prose-sm max-w-none dark:prose-invert text-foreground"
                          dangerouslySetInnerHTML={{
                            __html: rule.html_content,
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
