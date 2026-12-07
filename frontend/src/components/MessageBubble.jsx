import React from "react";
import MarkDown from "react-markdown";

const MessageBubble = ({ role, content, images }) => {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? " justify-end" : " justify-start"}`}>
      <div
        className={`max-w-[72%] px-4 py-2.5 rounded-2xl text-[13.5px] leading-relaxed ${isUser ? "bg-linear-to-br from-indigo-500 to-violet-700 text-white rounded-tr-sm" : "text-slate-200"}`}
      >
        <MarkDown>
        {content}
        </MarkDown>
      </div>
    </div>
  );
};

export default MessageBubble;
