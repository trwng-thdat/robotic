'use client';

import { New } from '@/app/(auth)/admin/news/page';
import { Card } from '@/components/ui/card';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';
import React, { useEffect, useRef } from 'react';

const Editor = dynamic(
  () => import('@tinymce/tinymce-react').then(mod => mod.Editor),
  { ssr: false }
);

type Props = {
  newsItem: New | null;
  onChange?: (content: string) => void;
};

const TinyMCE = ({ newsItem, onChange }: Props) => {
  const editorRef = useRef<any>(null);

  useEffect(() => {
    if (editorRef.current && newsItem?.html_content) {
      editorRef.current.setContent(newsItem.html_content);
    }
  }, [newsItem]);

  return (
    <Card className="p-6 mt-6">
      <label className="block text-sm font-semibold mb-3">
        Nội Dung <span className="text-red-500">*</span>
      </label>

      <Editor
        tinymceScriptSrc="/tinymce/tinymce.min.js"
        licenseKey="gpl"
        initialValue={newsItem?.html_content || ''}
        onInit={(_evt, editor) => (editorRef.current = editor)}
        onEditorChange={content => onChange?.(content)}
        init={{
          height: 800,
          menubar: true,

          plugins: [
            'advlist',
            'autolink',
            'lists',
            'link',
            'image',
            'charmap',
            'preview',
            'anchor',
            'searchreplace',
            'visualblocks',
            'code',
            'fullscreen',
            'insertdatetime',
            'media',
            'table',
            'help',
            'wordcount',
          ],

          toolbar:
            'undo redo | blocks | bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | image link | removeformat | help',

          automatic_uploads: true,
          file_picker_types: 'image',

          images_upload_handler: async (blobInfo: any) => {
            const formData = new FormData();
            formData.append('image', blobInfo.blob(), blobInfo.filename());

            const res = await fetch('/api/thumbnail/upload', {
              method: 'POST',
              body: formData,
            });

            const data = await res.json();

            if (!res.ok || !data.success) {
              throw new Error(data.message || 'Upload failed');
            }

            return data.url;
          },

          image_dimensions: false,

          image_class_list: [
            {
              title: 'Responsive',
              value:
                'w-full h-auto object-contain rounded-lg max-h-[600px] my-4',
            },
          ],

          setup: function (editor) {
            editor.on('NodeChange', function (e) {
              if (e.element.nodeName === 'IMG') {
                e.element.setAttribute(
                  'class',
                  'w-full h-auto object-contain rounded-lg max-h-[600px] my-4'
                );

                e.element.removeAttribute('width');
                e.element.removeAttribute('height');
              }
            });
          },

          content_style:
            'body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-size: 14px; } ' +
            'img { max-width: 100%; height: auto; border-radius: 8px; max-height: 600px; object-fit: contain; margin: 16px 0; }',
        }}
      />
    </Card>
  );
};

export default TinyMCE;
