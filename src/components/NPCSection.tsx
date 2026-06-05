import React, { useState } from 'react';
import { npcs, villages } from '../data';
import { cn } from './Sidebar';
import { User, Users, Compass } from 'lucide-react';

export function NPCSection() {
  const [selectedVillage, setSelectedVillage] = useState<string>('all');

  const filteredNPCs = selectedVillage === 'all' 
    ? npcs 
    : npcs.filter(npc => npc.villageId === selectedVillage);

  return (
    <div className="space-y-12">
      <header>
        <h2 className="text-3xl font-serif text-neutral-100 border-b border-neutral-800 pb-4">등장인물 (Characters)</h2>
        <p className="mt-4 text-neutral-400">벨 저택의 주인이자 네 계절 마을에 거주하는 인물들</p>
      </header>

      {/* Section 1: Protagonist (Abel) Basic Info */}
      <section className="space-y-6">
        <h3 className="text-xl font-medium text-neutral-200 flex items-center space-x-2">
          <User className="w-5 h-5 text-indigo-400" />
          <span>주인공 (Protagonist)</span>
        </h3>

        <div className="bg-neutral-900/60 border border-neutral-800 rounded-3xl p-6 md:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <span className="text-9xl">🐆</span>
          </div>

          <div className="relative z-10 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-neutral-800/60">
              <div className="flex items-center space-x-3">
                <span className="text-3xl">🐆</span>
                <div>
                  <h4 className="text-2xl font-serif text-neutral-100">아벨 (Abel)</h4>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm mt-4">
              <div className="bg-neutral-950/40 p-4 rounded-xl border border-neutral-800">
                <span className="block text-[10px] text-neutral-500 uppercase mb-1">기본 인적</span>
                <p className="text-neutral-200 font-medium">남성 • 외관 28세</p>
                <p className="text-xs text-neutral-400 mt-1">AB형 / INFJ</p>
              </div>
              <div className="bg-neutral-950/40 p-4 rounded-xl border border-neutral-800">
                <span className="block text-[10px] text-neutral-500 uppercase mb-1">종족</span>
                <p className="text-neutral-200 font-medium">검은 재규어 수인</p>
                <p className="text-xs text-neutral-400 mt-1">검은 귀, 긴 꼬리</p>
              </div>
              <div className="bg-neutral-950/40 p-4 rounded-xl border border-neutral-800">
                <span className="block text-[10px] text-neutral-500 uppercase mb-1">신분</span>
                <p className="text-neutral-200 font-medium">에델른 왕가</p>
                <p className="text-xs text-neutral-400 mt-1">마지막 왕자</p>
              </div>
              <div className="bg-neutral-950/40 p-4 rounded-xl border border-neutral-800">
                <span className="block text-[10px] text-neutral-500 uppercase mb-1">역할</span>
                <p className="text-neutral-200 font-medium">벨 저택 주인</p>
                <p className="text-xs text-indigo-400 mt-1">계절의 문지기</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: NPCs with filtering */}
      <section className="space-y-6 pt-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-800 pb-4">
          <h3 className="text-xl font-medium text-neutral-200 flex items-center space-x-2">
            <Users className="w-5 h-5 text-indigo-400" />
            <span>네 계절 마을 주민 (NPC)</span>
          </h3>
          <p className="text-xs text-neutral-500 mt-1 md:mt-0">각 마을을 탭하여 소속 주민들을 필터링해 보세요.</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedVillage('all')}
            className={cn(
              "px-4 py-1.5 rounded-full text-xs font-medium transition-all border cursor-pointer",
              selectedVillage === 'all' 
                ? "bg-neutral-100 text-neutral-900 border-neutral-100" 
                : "bg-neutral-900 text-neutral-400 border-neutral-800 hover:bg-neutral-800"
            )}
          >
            전체
          </button>
          {villages.map(v => (
            <button
              key={v.id}
              onClick={() => setSelectedVillage(v.id)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-medium transition-all border cursor-pointer",
                selectedVillage === v.id 
                  ? v.color
                  : "bg-neutral-900 text-neutral-400 border-neutral-800 hover:bg-neutral-800"
              )}
            >
              {v.name} ({v.season})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredNPCs.map(npc => {
            const villageTheme = villages.find(v => v.id === npc.villageId)?.color || 'bg-neutral-800 text-neutral-300 border-neutral-700';
            
            return (
              <div key={npc.id} className="bg-neutral-900/40 border border-neutral-800/80 rounded-2xl overflow-hidden flex flex-col hover:border-neutral-700 transition-all">
                {/* Card Title Bar */}
                <div className={cn("px-5 py-3 border-b border-neutral-800/60 flex justify-between items-center opacity-95", villageTheme.split(' ')[0], villageTheme.split(' ')[1])}>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-base">{npc.name}</span>
                    <span className="text-xs opacity-75">({npc.species})</span>
                  </div>
                </div>

                {/* Card Contents */}
                <div className="p-5 flex-1 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="block text-[10px] tracking-wider text-neutral-500 uppercase mb-0.5">성별 / 나이</span>
                    <span className="text-neutral-200 font-medium">{npc.gender === '♀' ? '여성' : '남성'} • {npc.age}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] tracking-wider text-neutral-500 uppercase mb-0.5">혈액형</span>
                    <span className="text-neutral-200 font-medium">{npc.bloodType}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] tracking-wider text-neutral-500 uppercase mb-0.5">성향 (MBTI)</span>
                    <span className="text-neutral-200 font-medium">{npc.mbti}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] tracking-wider text-neutral-500 uppercase mb-0.5">역할</span>
                    <span className="text-indigo-400 font-semibold">{npc.role.join(', ')}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
