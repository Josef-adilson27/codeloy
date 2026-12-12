"use client";

import { useState, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import { FiCheck, FiCopy } from "react-icons/fi";

interface CodeBlockProps {
  children: ReactNode;
  language?: string;
}

const CodeBlock = ({ children, language }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const rawCode =
    typeof children === "string"
      ? children
      : Array.isArray(children)
        ? children.join("")
        : String(children ?? "");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode.replace(/\n$/, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Игнорируем отказ буфера обмена
    }
  };

  return (
    <div className="my-4 rounded-xl overflow-hidden border border-white/[0.08] bg-[#0d1117]">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/[0.06] bg-white/[0.03] text-xs text-gray-400">
        <span className="font-mono text-[11px] text-gray-400">
          {language || "code"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-[11px] text-gray-400 hover:text-white transition cursor-pointer"
        >
          {copied ? (
            <>
              <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Скопировано</span>
            </>
          ) : (
            <>
              <FiCopy className="w-3.5 h-3.5" />
              <span>Копировать</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto custom-scroll text-xs sm:text-[13px] leading-relaxed font-mono text-gray-200">
        {children}
      </pre>
    </div>
  );
};

const safeMarkdownUrl = (
  rawUrl: string | undefined,
  options: { allowMailto?: boolean; allowHash?: boolean } = {},
): string | undefined => {
  if (!rawUrl || typeof rawUrl !== "string") return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  if (options.allowHash && trimmed.startsWith("#")) {
    return trimmed;
  }

  if (/^\/(?!\/)/.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.href;
    }
    if (options.allowMailto && parsed.protocol === "mailto:") {
      return parsed.href;
    }
    return undefined;
  } catch {
    return undefined;
  }
};

interface MarkdownContentProps {
  content: string;
  className?: string;
}

export const MarkdownContent = ({
  content,
  className = "",
}: MarkdownContentProps) => {
  return (
    <div className={`text-sm sm:text-[15px] text-gray-200 leading-relaxed space-y-4 ${className}`}>
      <ReactMarkdown
        urlTransform={(url) =>
          safeMarkdownUrl(url, { allowMailto: true, allowHash: true }) ?? ""
        }
        components={{
          h1: ({ children }) => (
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-6 mb-3 first:mt-0">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight mt-6 mb-2.5 pb-2 border-b border-white/[0.08] first:mt-0">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-lg font-semibold text-gray-100 mt-5 mb-2 first:mt-0">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="text-base font-semibold text-gray-200 mt-4 mb-1.5">
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="text-gray-300 leading-7 break-words">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="list-disc pl-6 space-y-1.5 text-gray-300">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-6 space-y-1.5 text-gray-300">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-7">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="my-4 rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-gray-300 italic">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="my-6 border-white/[0.08]" />,
          a: ({ href, children }) => {
            const safeHref = safeMarkdownUrl(href, {
              allowMailto: true,
              allowHash: true,
            });
            if (!safeHref) {
              return <span className="text-gray-300">{children}</span>;
            }
            const isExternal =
              safeHref.startsWith("http://") || safeHref.startsWith("https://");
            return (
              <a
                href={safeHref}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition"
              >
                {children}
              </a>
            );
          },
          strong: ({ children }) => (
            <strong className="font-semibold text-white">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="italic text-gray-200">{children}</em>
          ),
          img: ({ src, alt }) => {
            const safeSrc = safeMarkdownUrl(
              typeof src === "string" ? src : undefined,
            );
            if (!safeSrc) return null;
            return (
              <img
                src={safeSrc}
                alt={alt || "Иллюстрация к статье"}
                referrerPolicy="no-referrer"
                className="my-4 max-w-full rounded-xl border border-white/[0.08] object-contain"
              />
            );
          },
          pre: ({ children }) => <>{children}</>,
          code: ({ className: codeClassName, children }) => {
            const match = /language-(\w+)/.exec(codeClassName || "");
            const isBlock = Boolean(match) || String(children).includes("\n");

            if (isBlock) {
              return (
                <CodeBlock language={match?.[1]}>
                  <code>{children}</code>
                </CodeBlock>
              );
            }

            return (
              <code className="px-1.5 py-0.5 rounded-md bg-white/[0.08] text-sky-300 font-mono text-[0.875em]">
                {children}
              </code>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
