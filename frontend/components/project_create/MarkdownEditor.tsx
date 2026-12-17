"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  FiAlertCircle,
  FiColumns,
  FiEdit3,
  FiEye,
  FiFileText,
  FiMaximize2,
  FiMinimize2,
} from "react-icons/fi";

import SkeletonFactory from "@/components/skeletons/SkeletonFactory";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), {
  ssr: false,
  loading: () => (
    <SkeletonFactory type="editor.markdown"  />
  ),
});

const DEFAULT_PROJECT_TEMPLATE = `## О проекте

Кратко опишите идею, проблему и целевую аудиторию проекта.

## Ключевой функционал

- Основная возможность 1
- Основная возможность 2
- Основная возможность 3

## Ожидаемый результат

Опишите, какой MVP или итоговый результат планируется получить вместе с командой.
`;

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
}

export function MarkdownEditor({
  value,
  onChange,
  label,
  error,
  placeholder = "Опишите идею проекта, цели, архитектуру и задачи в формате Markdown...",
  required = false,
  maxLength = 500,
}: MarkdownEditorProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [viewMode, setViewMode] = useState<"live" | "edit" | "preview">("edit");

  useEffect(() => {
    if (!isExpanded) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsExpanded(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isExpanded]);

  const handleChange = (nextValue?: string) => {
    const raw = nextValue ?? "";
    onChange(raw.length > maxLength ? raw.slice(0, maxLength) : raw);
  };

  return (
    <div className="flex flex-col w-full gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {label ? (
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-300">
              {label} {required && <span className="text-rose-400">*</span>}
            </label>
            <span className="text-xs text-gray-500">Markdown</span>
          </div>
        ) : (
          <span className="text-xs text-gray-500">Markdown</span>
        )}

        <div className="flex flex-wrap items-center gap-2">
          {!value.trim() && (
            <button
              type="button"
              onClick={() => onChange(DEFAULT_PROJECT_TEMPLATE.slice(0, maxLength))}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-gray-300 bg-white/[0.04] border border-white/10 hover:text-white hover:border-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <FiFileText className="w-3.5 h-3.5 text-blue-400" />
              <span>Шаблон</span>
            </button>
          )}

          <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-black/30 border border-white/10">
            <button
              type="button"
              onClick={() => setViewMode("edit")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === "edit"
                  ? "bg-blue-600/25 text-blue-300"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <FiEdit3 className="w-3.5 h-3.5" />
              <span>Редактор</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("live")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 max-sm:hidden ${
                viewMode === "live"
                  ? "bg-blue-600/25 text-blue-300"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <FiColumns className="w-3.5 h-3.5" />
              <span>Сплит</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("preview")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === "preview"
                  ? "bg-blue-600/25 text-blue-300"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <FiEye className="w-3.5 h-3.5" />
              <span>Превью</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            title={isExpanded ? "Свернуть редактор" : "Развернуть на весь экран"}
            aria-label={isExpanded ? "Свернуть редактор" : "Развернуть на весь экран"}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-gray-400 bg-black/30 border border-white/10 hover:text-white hover:border-white/20 transition-colors cursor-pointer shrink-0"
          >
            {isExpanded ? (
              <FiMinimize2 className="w-3.5 h-3.5" />
            ) : (
              <FiMaximize2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      <div
        className={isExpanded ? "fixed inset-4 sm:inset-8 z-50 flex flex-col" : "relative"}
        data-color-mode="dark"
      >
        {isExpanded && (
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40"
            onClick={() => setIsExpanded(false)}
          />
        )}

        <div
          className={`relative z-50 rounded-xl overflow-hidden ${
            isExpanded ? "flex-1 flex flex-col bg-[#0d1117] border border-white/15 p-3 gap-2" : ""
          }`}
        >
          {isExpanded && (
            <div className="flex items-center justify-between px-1 pb-1 border-b border-white/10">
              <span className="text-sm font-medium text-white">
                {label || "Описание проекта"} (Markdown)
              </span>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs text-gray-300 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <FiMinimize2 className="w-3.5 h-3.5" />
                <span>Свернуть</span>
              </button>
            </div>
          )}

          <MDEditor
            value={value}
            onChange={handleChange}
            height={isExpanded ? "calc(100vh - 140px)" : 320}
            preview={viewMode}
            hideToolbar={false}
            visibleDragbar={false}
            textareaProps={{
              placeholder,
              maxLength,
            }}
            className={`
              !bg-black/30 !border rounded-xl
              ${error ? "!border-rose-500/70" : "!border-white/10"}
              [&_.w-md-editor-toolbar]:!bg-gray-900/90 [&_.w-md-editor-toolbar]:!border-white/10
              [&_.w-md-editor-toolbar_button]:!text-gray-400 [&_.w-md-editor-toolbar_button:hover]:!text-white
              [&_.w-md-editor-toolbar_button.active]:!text-blue-400
              [&_.w-md-editor-text]:!bg-transparent
              [&_.w-md-editor-text-input]:!text-gray-100 [&_.w-md-editor-text-input]:!bg-transparent
              [&_.w-md-editor-preview]:!bg-black/20 [&_.w-md-editor-preview]:!text-gray-200
              [&_.wmde-markdown]:!bg-transparent [&_.wmde-markdown]:!text-gray-200
              [&_.wmde-markdown_h1]:!text-white [&_.wmde-markdown_h2]:!text-white
              [&_.wmde-markdown_h3]:!text-gray-100
              [&_.wmde-markdown_a]:!text-blue-400
              [&_.wmde-markdown_code]:!bg-white/10 [&_.wmde-markdown_code]:!text-sky-300
              [&_.wmde-markdown_pre]:!bg-[#0d1117]
            `}
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 text-[11px]">
        {error ? (
          <p className="text-rose-400 flex items-center gap-1">
            <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{error}</span>
          </p>
        ) : (
          <span className="text-gray-500">
            Поддерживаются заголовки, списки, ссылки и блоки кода
          </span>
        )}
        <span className="text-gray-500 tabular-nums shrink-0">
          {value.length} / {maxLength}
        </span>
      </div>
    </div>
  );
}