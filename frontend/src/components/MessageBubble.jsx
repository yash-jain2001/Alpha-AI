import {
  Check,
  CircleX,
  Copy,
  Cross,
  CrossIcon,
  ExternalLink,
  X,
} from "lucide-react";
import React from "react";
import { useState } from "react";
import MarkDown from "react-markdown";
import remarkGfm from "remark-gfm";
import {Prism as SyntaxHighlighter} from 'react-syntax-highlighter'
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const MessageBubble = ({ role, content, images }) => {
  const isUser = role === "user";

  const [lightBox, setLigtBox] = useState(null);
  const [copyCode, setCopyCode] = useState("");

  const copyCodebtn = async (code) => {
    await navigator.clipboard.writeText(code);
    setCopyCode(code);
    setTimeout(() => {
      setCopyCode("");
    }, 5000);
  };

  return (
    <div className={`flex ${isUser ? " justify-end" : " justify-start"}`}>
      <div
        className={`w-fit max-w-[92vw] md:max-w-[72%] px-4 py-2.5 rounded-2xl wrap-break-word overflow-hidden leading-relaxed ${isUser ? "bg-gradient-to-br from-indigo-500 to-violet-700 text-white rounded-tr-sm" : "text-slate-200 rounded-tl-sm"} `}
      >
        {images.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-4">
            {images.map((img, idx) => (
              <img
                src={img}
                key={idx}
                loading="lazy"
                onClick={() => setLigtBox(img)}
                onError={(e) => e.currentTarget.remove()}
                className="w-40 h-28 rounded-xl object-cover border border-white/10 cursor-zoom-in hover:opacity-80 transition"
              />
            ))}
          </div>
        )}
        <MarkDown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h1 className="text-2xl font-bold mt-5 mb-3">{children}</h1>
            ),
            h2: ({ children }) => (
              <h2 className="text-xl font-semibold mt-4 mb-2">{children}</h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-lg font-semibold mt-3 mb-1">{children}</h3>
            ),
            p: ({ children }) => (
              <p className=" whitespace-pre-wrap wrap-break-word">{children}</p>
            ),
            ul: ({ children }) => (
              <ul className="list-disc pl-5 space-y-1 my-2">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal pl-5 space-y-1 my-2">{children}</ol>
            ),
            table: ({ children }) => (
              <div className="overflow-x-auto my-4">
                <table className="min-w-full border border-white/10">
                  {children}
                </table>
              </div>
            ),
            th: ({ children }) => (
              <th className="border border-white/10 bg-white/5 px-3 py-2 text-left">
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td className="border border-white/10 px-3 py-2">{children}</td>
            ),
            img:({src})=>{
              if(!src)return null
              return(
                <img src={src}
                loading="lazy"
                onClick={() => setLigtBox(src)}
                onError={(e) => e.currentTarget.remove()}
                className="w-48 h-60 rounded-xl object-cover border border-white/10 cursor-zoom-in hover:opacity-80 transition"
               />
              )
            },
            a: ({ href, children }) => (
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-blue-500 underline inline-flex items-center gap-1"
              >
                {children}
                <ExternalLink size={14} />
              </a>
            ),
            code: ({ className, children }) => {
              const value = String(children).trim();
              if (!className) {
                return (
                  <code className="px-1.5 py-0.5 rounded bg-white/10 text-indigo-300">
                    {value}
                  </code>
                );
              }
              const language = className?.replace("language-", "");
              return (
                <div className=" my-4 overflow-hidden rounded-xl border border-white/10 bg-[#111318]">
                  <div className="flex items-center justify-between bg-[#1b1d24] border-b border-white/10 px-4 py-2">
                    <span className="uppercase text-xs to-slate-400">
                      {language}
                    </span>
                    <button onClick={()=>copyCodebtn(value)} className="flex items-center gap-1 text-xs">
                      {copyCode === value ? (
                        <div className="flex gap-2 items-center text-sm">
                          <Check size={14}/>
                          Copied
                        </div>
                      ) : (
                        <div className="flex gap-2 items-center text-sm">
                          <Copy size={14}/>
                          Copy
                        </div>
                      )}
                    </button>
                  </div>
                  <SyntaxHighlighter language={language} style={oneDark} wrapLongLines showLineNumbers customStyle={{
                    margin: 0,
                    padding: "16px",
                    background: "#0d1117",
                    fontSize: "13px"
                  }}>
                    {value}
                  </SyntaxHighlighter>
                </div>
              );
            },
          }}
        >
          {content}
        </MarkDown>
      </div>
      {lightBox && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6">
          <button
            onClick={() => setLigtBox(null)}
            className="absolute cursor-pointer top-5 right-5 text-white/80 hover:text-white bg-white/10 rounded-full p-2"
          >
            <X />
          </button>
          <img
            src={lightBox}
            className="max-w-[90vw] max-h-[85vh] rounded-2xl border border-white/10 shadow-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
