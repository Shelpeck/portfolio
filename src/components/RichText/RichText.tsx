import { Fragment } from "react";

/**
 * Renders a translation string with light inline markup:
 * **bold** → <strong>, `code` → <code>. Everything else is plain text.
 */
const RichText = ({ text }: { text: string }) => {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-medium text-slate-200">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={i}
              className="rounded-md border border-white/8 bg-white/5 px-1.5 py-0.5 font-mono text-[12.5px] text-[#a9cdff]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
};

export default RichText;
