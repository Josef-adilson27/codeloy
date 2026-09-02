// components/MarkdownEditor.tsx
"use client";
import MDEditor from "@uiw/react-md-editor";
import { useState } from "react";
import { FiAlertCircle } from "react-icons/fi";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  placeholder?: string;
  required?: boolean;
}

export function MarkdownEditor({
  value,
  onChange,
  label,
  error,
  placeholder,
  required = false,
}: MarkdownEditorProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [viewMode, setViewMode] = useState<"live" | "edit" | "preview">("live");

  return (
    <div className="flex flex-col w-full gap-2">
      {label && (
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">
            {label} {required && <span className="text-red-400">*</span>}
          </label>
        </div>
      )}

      {/* Редактор */}
      <div
        className={`
          ${isExpanded ? "fixed inset-4 z-50" : "relative"}
          transition-all duration-300
        `}
        data-color-mode="dark"
      >
        {isExpanded && (
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            onClick={() => setIsExpanded(false)}
          />
        )}

        <div
          className={`
          relative z-50 rounded-xl overflow-hidden
          ${isExpanded ? "h-full" : ""}
        `}
        >
          <MDEditor
            value={value}
            onChange={(val) => onChange(val || "")}
            height={isExpanded ? "calc(100vh - 100px)" : 350}
            preview={viewMode}
            hideToolbar={false}
            visibleDragbar={!isExpanded}
            className={`
              !bg-gray-900/50 !border !border-gray-700 rounded-xl
              [&_.w-md-editor-toolbar]:!bg-gray-800/80 [&_.w-md-editor-toolbar]:!border-gray-700
              [&_.w-md-editor-toolbar_button]:!text-gray-400 [&_.w-md-editor-toolbar_button:hover]:!text-white
              [&_.w-md-editor-toolbar_button.active]:!text-blue-400
              [&_.w-md-editor-text]:!bg-gray-900/30
              [&_.w-md-editor-text_input]:!text-gray-200 [&_.w-md-editor-text_input]:!bg-transparent
              [&_.w-md-editor-preview]:!bg-gray-900/30 [&_.w-md-editor-preview]:!text-gray-300
              [&_.wmde-markdown]:!bg-transparent [&_.wmde-markdown]:!text-gray-300
              [&_.wmde-markdown h1]:!text-white [&_.wmde-markdown h2]:!text-gray-200
              [&_.wmde-markdown h3]:!text-gray-200
              [&_.wmde-markdown a]:!text-blue-400
              [&_.wmde-markdown code]:!bg-gray-800 [&_.wmde-markdown code]:!text-pink-300
              [&_.wmde-markdown pre]:!bg-gray-800/50
              ${error ? "[&_.w-md-editor]:!border-red-500" : ""}
            `}
          />
        </div>
      </div>

      {error && (
        <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
          <FiAlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
}
