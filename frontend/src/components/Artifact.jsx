import React from "react";
import { Code2, CodeIcon, PanelRightClose } from "lucide-react";
import { useSelector } from "react-redux";

const Artifact = () => {
  const { artifacts } = useSelector((state) => state.messages);
  return (
    <div className="hidden lg:flex h-full border border-white/[0.06] w-[250px] flex-col overflow-hidden shrink-0">
      <div className="flex flex-col h-full bg-[#0d0f14]">
        <div className="h-15 px-3 flex items-center gap-2.5 border-b border-white/6 bg-[#0d0f14] shrink-0">
          <button className="flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/5 transition-colors duration-150 bg-transparent border-none cursor-pointer shrink-0">
            <PanelRightClose size={22} />
          </button>
          <div className="flex items-center gap-2 flex-1 min-w-0" >
            <div className="flex items-center justify-center w-6 h-6 rounded-md bg-indigo-500/10 border border-indigo-500/20 shrink-0">
              <Code2 size={18} className="text-indigo-400 shrink-0" />
            </div>
            <div className="text-sm font-medium text-slate-200 truncate">
              {artifacts?.[0]?.title || "Artifacts"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Artifact;
