import {
  Code2,
  FileText,
  Globe,
  ImageIcon,
  MessageSquare,
  Mic,
  Paperclip,
  SendHorizontal,
  Zap,
} from "lucide-react";
import React, { useState } from "react";
import sendMessage from "../features/sendMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage, setArtifacts } from "../redux/messageSlice";
import { updateConversation } from "../features/updateConversation";
import { setConversationTitle } from "../redux/conversationSlice";

const ChatInput = () => {
  const { selectedConversation } = useSelector((state) => state.conversations);

  const dispatch = useDispatch();

  const [value, setValue] = useState("");
  const [selectedAgent, setSelectedAgent] = useState("Auto");

  const handleSendMessage = async () => {
    const promptText = value.trim();
    if (!promptText || !selectedConversation?._id) return;

    dispatch(addMessage({ role: "user", content: promptText }));
    setValue("");

    // If this is a New Chat, update the title to the first prompt
    if (selectedConversation.title === "New Chat") {
      const title =
        promptText.length > 30 ? promptText.slice(0, 30) + "..." : promptText;

      updateConversation({
        id: selectedConversation._id,
        title,
      });

      dispatch(
        setConversationTitle({
          conversationId: selectedConversation._id,
          title,
        }),
      );
    }

    const payload = {
      prompt: promptText,
      conversationId: selectedConversation._id,
      agent:selectedAgent.toLowerCase()
    };
    const data = await sendMessage(payload);
    if (!data) return;

    dispatch(
      addMessage({
        role: "assistant",
        content: typeof data === "string" ? data : data?.answer,
        images: data?.images || [],
      }), 
    );
    dispatch(setArtifacts(data?.artifacts || []))
    console.log(data);
  };

  const agents = [
    {
      id: "auto",
      icon: Zap,
      label: "Auto",
    },
    {
      id: "chat",
      icon: MessageSquare,
      label: "Chat",
    },
    {
      id: "coding",
      icon: Code2,
      label: "Coding",
    },
    {
      id: "ppt",
      icon: FileText,
      label: "PPT",
    },
    {
      id: "pdf",
      icon: FileText,
      label: "PDF",
    },
    {
      id: "vision",
      icon: ImageIcon,
      label: "Vision",
    },
    {
      id: "search",
      icon: Globe,
      label: "Search",
    },
  ];

  return (
    <div className="w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/6 bg-[#0d0f14]">
      <div className="flex flex-col gap-2 bg-white/3 border border-white/7 rounded-xl px-4 pt-3 pb-3">
        <div className="flex w-[80%] gap-2 pr-2 flex-wrap">
          {agents.map((agent) => {
            const isActive = selectedAgent === agent.label;
            const Icon = agent.icon;
            return (
              <div
                onClick={() => setSelectedAgent(agent.label)}
                className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${isActive ? "bg-linear-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99,102,241,0.35)]" : "bg-white/3 text-slate-400 border-white/6 hover:bg-white/7"}`}
              >
                <Icon
                  size={14}
                  className={isActive ? "text-white" : "text-slate-500"}
                />
                {agent.label}
              </div>
            );
          })}
        </div>
        <textarea
          onChange={(e) => setValue(e.target.value)}
          value={value}
          placeholder="Ask anything..."
          className="w-full bg-transparent outline-none resize-none text-[14px] text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50"
        ></textarea>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button className="flex items-center justify-center p-1 rounded-lg text-slate-600 hover:to-slate-400 hover:bg-white/5 border border-transparent hover:border-white/6 transition-all duration-150 bg-transparent cursor-pointer">
              <Paperclip size={16} />
            </button>
            <button className="flex items-center justify-center p-1 rounded-lg text-slate-600 hover:to-slate-400 hover:bg-white/5 border border-transparent hover:border-white/6 transition-all duration-150 bg-transparent cursor-pointer">
              <Mic size={16} />
            </button>
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!value}
            className={`flex items-center justify-center p-2 rounded-lg border-none transition-all duration-150 ${value.trim() ? "bg-linear-to-br from-indigo-600 to-violet-700 cursor-pointer hover:opacity-80 text-white" : "bg-white/5 text-slate-600 cursor-not-allowed"}`}
          >
            <SendHorizontal size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
