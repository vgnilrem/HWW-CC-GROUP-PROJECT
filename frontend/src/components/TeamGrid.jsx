"use client";

import { useState } from "react";
import { team } from "@/data/team";

export default function TeamGrid() {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <>
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 justify-items-center mt-16">
          {team.map((member, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div
                className="w-60 h-60 cursor-pointer relative group"
                onClick={() => setSelectedMember(member)}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover rounded-full"
                />
                <div className="absolute inset-0 bg-black/70 rounded-full flex items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-xs leading-relaxed line-clamp-5">
                    {member.bio}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-black font-medium">
                {member.name} – {member.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {selectedMember && (
        <div
          className="fixed inset-0 bg-black/70 flex items-end justify-center pb-10 z-50"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="bg-black text-white rounded-full w-[500px] h-[500px] p-10 flex items-center justify-center text-center overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-bold mb-3 text-lg">
                {selectedMember.name} – {selectedMember.title}
              </h3>
              <p className="text-sm leading-relaxed">
                {selectedMember.bio}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
