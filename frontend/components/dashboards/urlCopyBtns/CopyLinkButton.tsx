// components/CopyLinkButton.tsx
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useState } from "react";
import { FiLink, FiCheck } from "react-icons/fi";

interface CopyLinkButtonProps {
  url: string;
  label?: string;
}

export const CopyLinkButton = ({
  url,
  label = "Скопировать ссылку",
}: CopyLinkButtonProps) => {
  const [copied, setCopied] = useState(false);

  const buildProjectUrl = (projectId: string) =>
    `${window.location.origin}/profile/search/project/${projectId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildProjectUrl(url));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      console.error("Не удалось скопировать:", e);
    }
  };

  return (
    <PrimaryButton
      onClick={handleCopy}
      className=""
      variant="gray_800"
    >
      {copied ? (
        <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
      ) : (
        <FiLink className="w-3.5 h-3.5" />
      )}
      {copied ? "Скопировано" : label}
    </PrimaryButton>
  );
};
