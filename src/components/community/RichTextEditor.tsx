"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";
import {
  isRichTextEmpty,
  normalizeLinkUrl,
  serializeRichText,
} from "@/lib/community/richText";

export type RichTextEditorHandle = {
  focus: () => void;
};

type Props = {
  id: string;
  value: string;
  onChange: (serializedHtml: string) => void;
  placeholder?: string;
  labelId?: string;
  required?: boolean;
  invalid?: boolean;
  describedBy?: string;
  minHeightClassName?: string;
};

type ActiveFormats = {
  bold: boolean;
  italic: boolean;
  unorderedList: boolean;
  orderedList: boolean;
  blockquote: boolean;
  codeBlock: boolean;
};

const EMPTY_FORMATS: ActiveFormats = {
  bold: false,
  italic: false,
  unorderedList: false,
  orderedList: false,
  blockquote: false,
  codeBlock: false,
};

const toolbarBtnBase =
  "inline-flex min-h-9 min-w-9 touch-manipulation items-center justify-center rounded-md px-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300";

function toolbarBtnClass(active: boolean): string {
  return active
    ? `${toolbarBtnBase} bg-teal-700 text-white dark:bg-teal-600`
    : `${toolbarBtnBase} text-zinc-700 hover:bg-zinc-200/70 dark:text-zinc-200 dark:hover:bg-zinc-800`;
}

const RichTextEditor = forwardRef<RichTextEditorHandle, Props>(
  function RichTextEditor(
    {
      id,
      value,
      onChange,
      placeholder = "Share your question or experience…",
      labelId,
      required = false,
      invalid = false,
      describedBy,
      minHeightClassName = "min-h-36",
    },
    ref,
  ) {
    const editorRef = useRef<HTMLDivElement>(null);
    const savedRangeRef = useRef<Range | null>(null);
    const [activeFormats, setActiveFormats] =
      useState<ActiveFormats>(EMPTY_FORMATS);
    const [linkOpen, setLinkOpen] = useState(false);
    const [linkUrl, setLinkUrl] = useState("");
    const [linkError, setLinkError] = useState<string | null>(null);
    const linkInputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(
      ref,
      () => ({
        focus: () => editorRef.current?.focus(),
      }),
      [],
    );

    // Sync external value resets (e.g. form reset after submit) into DOM.
    useEffect(() => {
      const el = editorRef.current;
      if (!el) return;
      if (value === "" && el.innerHTML !== "") {
        el.innerHTML = "";
        setActiveFormats(EMPTY_FORMATS);
      } else if (value && el.innerHTML === "") {
        el.innerHTML = value;
      }
    }, [value]);

    const syncChange = useCallback(() => {
      const el = editorRef.current;
      if (!el) return;
      onChange(serializeRichText(el.innerHTML));
    }, [onChange]);

    const updateActiveFormats = useCallback(() => {
      const el = editorRef.current;
      if (!el || typeof document === "undefined") return;
      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0) return;
      const anchor = selection.anchorNode;
      if (!anchor || !el.contains(anchor)) return;

      const element =
        anchor.nodeType === Node.ELEMENT_NODE
          ? (anchor as Element)
          : anchor.parentElement;

      const queryCommandState = (cmd: string) => {
        try {
          return document.queryCommandState(cmd);
        } catch {
          return false;
        }
      };

      setActiveFormats({
        bold: queryCommandState("bold"),
        italic: queryCommandState("italic"),
        unorderedList: queryCommandState("insertUnorderedList"),
        orderedList: queryCommandState("insertOrderedList"),
        blockquote: Boolean(element?.closest("blockquote")),
        codeBlock: Boolean(element?.closest("pre")),
      });
    }, []);

    function saveSelection() {
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        savedRangeRef.current = selection.getRangeAt(0).cloneRange();
      }
    }

    function restoreSelection() {
      const el = editorRef.current;
      if (!el) return;
      el.focus();
      const range = savedRangeRef.current;
      if (!range) return;
      const selection = window.getSelection();
      if (!selection) return;
      selection.removeAllRanges();
      selection.addRange(range);
    }

    function execFormat(command: string, commandValue?: string) {
      editorRef.current?.focus();
      try {
        document.execCommand(command, false, commandValue);
      } catch {
        // Fallback no-op in non-browser environments
      }
      syncChange();
      updateActiveFormats();
    }

    function toggleBlockTag(tag: "blockquote" | "pre") {
      const el = editorRef.current;
      if (!el) return;
      el.focus();
      const selection = window.getSelection();
      const anchor = selection?.anchorNode;
      const anchorEl =
        anchor?.nodeType === Node.ELEMENT_NODE
          ? (anchor as Element)
          : anchor?.parentElement;

      const existing = anchorEl?.closest(tag);
      if (existing && el.contains(existing)) {
        execFormat("formatBlock", "p");
        return;
      }

      if (tag === "pre") {
        const selectedText = selection?.toString().trim() || "code";
        const pre = document.createElement("pre");
        const code = document.createElement("code");
        code.textContent = selectedText;
        pre.appendChild(code);

        if (selection && selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          range.deleteContents();
          range.insertNode(pre);
          range.setStartAfter(pre);
          range.collapse(true);
          selection.removeAllRanges();
          selection.addRange(range);
        } else {
          el.appendChild(pre);
        }
        syncChange();
        updateActiveFormats();
        return;
      }

      execFormat("formatBlock", "blockquote");
    }

    function openLinkPrompt() {
      saveSelection();
      setLinkError(null);
      setLinkUrl("");
      setLinkOpen(true);
      requestAnimationFrame(() => linkInputRef.current?.focus());
    }

    function applyLink() {
      const normalized = normalizeLinkUrl(linkUrl);
      if (!normalized) {
        setLinkError("Enter a valid http(s) URL.");
        return;
      }
      restoreSelection();
      const selection = window.getSelection();
      if (selection && selection.toString().trim().length > 0) {
        execFormat("createLink", normalized);
      } else {
        const anchor = document.createElement("a");
        anchor.href = normalized;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.textContent = normalized;
        if (selection && selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          range.insertNode(anchor);
          range.setStartAfter(anchor);
          range.collapse(true);
          selection.removeAllRanges();
          selection.addRange(range);
        } else {
          editorRef.current?.appendChild(anchor);
        }
        syncChange();
      }
      setLinkOpen(false);
      setLinkUrl("");
      setLinkError(null);
    }

    function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
      if (!(event.metaKey || event.ctrlKey)) return;
      const key = event.key.toLowerCase();
      if (key === "b") {
        event.preventDefault();
        execFormat("bold");
      } else if (key === "i") {
        event.preventDefault();
        execFormat("italic");
      } else if (key === "k") {
        event.preventDefault();
        openLinkPrompt();
      }
    }

    function handlePaste(event: ClipboardEvent<HTMLDivElement>) {
      event.preventDefault();
      const plain = event.clipboardData.getData("text/plain");
      if (plain) {
        execFormat("insertText", plain);
      }
    }

    const empty = isRichTextEmpty(value);

    return (
      <div
        className={`overflow-hidden rounded-lg border bg-white dark:bg-zinc-900 ${
          invalid
            ? "border-red-600 dark:border-red-500"
            : "border-zinc-300 focus-within:border-teal-700 focus-within:ring-2 focus-within:ring-teal-700/20 dark:border-zinc-700 dark:focus-within:border-teal-400"
        }`}
      >
        <div
          role="toolbar"
          aria-label="Formatting options"
          className="flex flex-wrap items-center gap-1 border-b border-zinc-200 bg-zinc-50 px-2 py-1.5 dark:border-zinc-800 dark:bg-zinc-950"
        >
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => execFormat("bold")}
            aria-label="Bold"
            aria-pressed={activeFormats.bold}
            title="Bold (Ctrl+B)"
            className={toolbarBtnClass(activeFormats.bold)}
          >
            <span className="font-bold">B</span>
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => execFormat("italic")}
            aria-label="Italic"
            aria-pressed={activeFormats.italic}
            title="Italic (Ctrl+I)"
            className={toolbarBtnClass(activeFormats.italic)}
          >
            <span className="italic font-serif">I</span>
          </button>
          <span
            aria-hidden="true"
            className="mx-1 h-5 w-px bg-zinc-300 dark:bg-zinc-700"
          />
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => execFormat("insertUnorderedList")}
            aria-label="Bulleted list"
            aria-pressed={activeFormats.unorderedList}
            title="Bulleted list"
            className={toolbarBtnClass(activeFormats.unorderedList)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="h-4 w-4"
              fill="currentColor"
            >
              <circle cx="3.5" cy="5" r="1.3" />
              <rect x="6.5" y="4.2" width="11" height="1.6" rx="0.8" />
              <circle cx="3.5" cy="10" r="1.3" />
              <rect x="6.5" y="9.2" width="11" height="1.6" rx="0.8" />
              <circle cx="3.5" cy="15" r="1.3" />
              <rect x="6.5" y="14.2" width="11" height="1.6" rx="0.8" />
            </svg>
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => execFormat("insertOrderedList")}
            aria-label="Numbered list"
            aria-pressed={activeFormats.orderedList}
            title="Numbered list"
            className={toolbarBtnClass(activeFormats.orderedList)}
          >
            <span>1.</span>
          </button>
          <span
            aria-hidden="true"
            className="mx-1 h-5 w-px bg-zinc-300 dark:bg-zinc-700"
          />
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={openLinkPrompt}
            aria-label="Insert link"
            aria-expanded={linkOpen}
            title="Insert link (Ctrl+K)"
            className={toolbarBtnClass(linkOpen)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2-2a3.5 3.5 0 0 0-5-5l-1 1" />
              <path d="M11.5 8.5a3.5 3.5 0 0 0-5 0l-2 2a3.5 3.5 0 0 0 5 5l1-1" />
            </svg>
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => toggleBlockTag("pre")}
            aria-label="Code block"
            aria-pressed={activeFormats.codeBlock}
            title="Code block"
            className={toolbarBtnClass(activeFormats.codeBlock)}
          >
            <span>&lt;/&gt;</span>
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => toggleBlockTag("blockquote")}
            aria-label="Quote"
            aria-pressed={activeFormats.blockquote}
            title="Quote"
            className={toolbarBtnClass(activeFormats.blockquote)}
          >
            <span>&ldquo;&rdquo;</span>
          </button>
        </div>

        {linkOpen && (
          <div className="flex flex-col gap-2 border-b border-zinc-200 bg-zinc-50/80 p-2.5 dark:border-zinc-800 dark:bg-zinc-950/80 sm:flex-row sm:items-center">
            <input
              ref={linkInputRef}
              type="url"
              value={linkUrl}
              onChange={(e) => {
                setLinkUrl(e.target.value);
                if (linkError) setLinkError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  applyLink();
                } else if (e.key === "Escape") {
                  e.preventDefault();
                  setLinkOpen(false);
                }
              }}
              placeholder="https://example.com"
              aria-label="Link URL"
              className="w-full rounded-md border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-900 focus:border-teal-700 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={applyLink}
                className="rounded-md bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800"
              >
                Apply
              </button>
              <button
                type="button"
                onClick={() => setLinkOpen(false)}
                className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Cancel
              </button>
            </div>
            {linkError && (
              <p role="alert" className="text-xs text-red-700 dark:text-red-400">
                {linkError}
              </p>
            )}
          </div>
        )}

        <div className="relative">
          {empty && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-2.5 text-sm text-zinc-400 dark:text-zinc-500"
            >
              {placeholder}
            </span>
          )}
          <div
            ref={editorRef}
            id={id}
            role="textbox"
            contentEditable
            suppressContentEditableWarning
            aria-multiline="true"
            aria-labelledby={labelId}
            aria-required={required || undefined}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            onInput={() => {
              syncChange();
              updateActiveFormats();
            }}
            onKeyUp={updateActiveFormats}
            onMouseUp={updateActiveFormats}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            className={`${minHeightClassName} max-h-72 overflow-y-auto px-3 py-2.5 text-sm leading-6 text-zinc-950 focus:outline-none dark:text-zinc-50 [&_a]:text-teal-700 [&_a]:underline dark:[&_a]:text-teal-300 [&_blockquote]:my-2 [&_blockquote]:border-l-2 [&_blockquote]:border-teal-600 [&_blockquote]:pl-3 [&_blockquote]:italic [&_blockquote]:text-zinc-700 dark:[&_blockquote]:text-zinc-300 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_pre]:my-2 [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-zinc-100 [&_pre]:p-2.5 [&_pre]:font-mono [&_pre]:text-xs dark:[&_pre]:bg-zinc-800 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5`.trim()}
          />
        </div>
      </div>
    );
  },
);

export default RichTextEditor;
