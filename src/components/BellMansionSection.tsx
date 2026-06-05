import React, { useState } from 'react';
import { DoorClosed, Flower2, Sun, Leaf, Snowflake } from 'lucide-react';
import { villages } from '../data';
import { cn } from './Sidebar';

const SEASON_ICONS: Record<string, React.ReactNode> = {
  Flower2: <Flower2 className="w-5 h-5 text-pink-400" />,
  Sun: <Sun className="w-5 h-5 text-orange-400" />,
  Leaf: <Leaf className="w-5 h-5 text-amber-400" />,
  Snowflake: <Snowflake className="w-5 h-5 text-sky-400" />,
};

export function BellMansionSection() {
  const [activeDoor, setActiveDoor] = useState<string>('human');

  // Find village data if not human
  const selectedVillage = villages.find(v => v.id === activeDoor);
  
  const doors = [
    { id: 'human', label: '인간계', icon: '🟢', color: 'border-emerald-500/30 text-emerald-400', activeBg: 'bg-emerald-500/10 border-emerald-500/60' },
    { id: 'floren', label: '플로렌', icon: '🌸', color: 'border-pink-500/30 text-pink-400', activeBg: 'bg-pink-500/10 border-pink-500/60' },
    { id: 'laviel', label: '라비엘', icon: '☀️', color: 'border-orange-500/30 text-orange-400', activeBg: 'bg-orange-500/10 border-orange-500/60' },
    { id: 'sepia', label: '세피아', icon: '🍂', color: 'border-amber-500/30 text-amber-400', activeBg: 'bg-amber-500/10 border-amber-500/60' },
    { id: 'rivera', label: '리베라', icon: '❄️', color: 'border-sky-500/30 text-sky-400', activeBg: 'bg-sky-500/10 border-sky-500/60' },
  ];

  return (
    <div className="space-y-12">
      <header>
        <h2 className="text-3xl font-serif text-neutral-100 border-b border-neutral-800 pb-4">벨 저택 (The Bell Mansion)</h2>
        <p className="mt-4 text-neutral-400">인간계와 네 계절 마을을 잇는 마법의 거처</p>
      </header>

      <div>
        <section className="bg-neutral-900/50 border border-neutral-800 p-6 rounded-2xl space-y-4">
          <h3 className="text-xl font-medium text-neutral-200 flex items-center space-x-2">
            <DoorClosed className="w-5 h-5 text-neutral-400" />
            <span>이동식 마법 저택</span>
          </h3>
          <p className="text-neutral-300 leading-relaxed text-sm">
            인간계에 존재하는 오래된 일반 저택입니다. 일반적인 인간들의 눈에는 그저 평범하고 고풍스러운 고급 저택으로만 보이며, 저택 자체는 인간계의 특정 위치에 고정되어 있습니다. 그러나 저택 내부에는 네 계절 마을로 이동할 수 있는 <strong className="text-neutral-100">계절의 문</strong>이 존재합니다.
          </p>
        </section>
      </div>

      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-800 pb-2">
          <h3 className="text-xl font-medium text-neutral-200 flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 inline-block"></span>
            <span>문고리 색상 시스템 (계절의 문)</span>
          </h3>
          <p className="text-xs text-neutral-500 mt-1 md:mt-0">각 문고리를 탭하여 연동된 세계의 세부 정보와 주민들을 확인해 보세요.</p>
        </div>
        
        {/* Door Knob Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {doors.map((door) => {
            const isActive = activeDoor === door.id;
            return (
              <button
                key={door.id}
                onClick={() => setActiveDoor(door.id)}
                className={cn(
                  "flex flex-col items-center justify-center p-5 rounded-xl border transition-all duration-300 hover:scale-102 focus:outline-none cursor-pointer",
                  isActive 
                    ? door.activeBg
                    : "bg-neutral-900/40 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:bg-neutral-900/60"
                )}
              >
                <span className={cn(
                  "text-3xl mb-2 transition-transform duration-300",
                  isActive ? "scale-110 rotate-6" : ""
                )}>{door.icon}</span>
                <span className="text-sm font-medium tracking-wide">{door.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Display Panel */}
        <div className="mt-8 transition-all duration-300">
          {activeDoor === 'human' ? (
            <div className="bg-neutral-900/80 border border-neutral-800 rounded-3xl p-8 space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center space-x-3 pb-4 border-b border-neutral-800/60">
                <span className="text-3xl">🟢</span>
                <div>
                  <h4 className="text-2xl font-serif text-neutral-100">인간계 (Human Realm)</h4>
                  <span className="text-xs text-neutral-500 font-mono">Status: Connected / Gateway of Mansion</span>
                </div>
              </div>

              <div className="space-y-4 max-w-3xl">
                <div>
                  <h5 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase mb-2">공간의 정의</h5>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    사계절의 조화가 완벽히 균형을 이룬 풍요로운 인간들의 세계입니다. 아벨의 주 공간인 벨 저택이 위치한 곳으로, 일반인들은 강력한 결계 마법과 짙은 안개로 인해 이 저택을 그저 낡고 오랫동안 비어 있는 옛 서양식 고저택으로만 인지합니다.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            selectedVillage && (
              <div className="bg-neutral-900/80 border border-neutral-800 rounded-3xl p-8 space-y-8 animate-in fade-in duration-300">
                <div className="flex items-center space-x-3 pb-4 border-b border-neutral-800/60">
                  <span className={cn("p-2 rounded-xl flex items-center justify-center", selectedVillage.color.split(' ')[0], selectedVillage.color.split(' ')[1])}>
                    {SEASON_ICONS[selectedVillage.icon]}
                  </span>
                  <div>
                    <h4 className="text-2xl font-serif text-neutral-100">{selectedVillage.name}의 마을</h4>
                    <span className="text-xs text-neutral-500 font-medium">{selectedVillage.season}의 파편</span>
                  </div>
                </div>

                <div className="space-y-6 max-w-3xl">
                  <div>
                    <h5 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase mb-2">마을 상징</h5>
                    <span className="inline-block px-3 py-1 bg-neutral-800 border border-neutral-700 text-neutral-200 rounded-lg text-sm font-medium">
                      {selectedVillage.symbol}
                    </span>
                  </div>

                  <div>
                    <h5 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase mb-2">지역 특징 및 설명</h5>
                    <ul className="space-y-2.5 text-sm text-neutral-300 leading-relaxed">
                      {selectedVillage.description.map((desc, i) => (
                        <li key={i} className="flex items-start">
                          <span className="mr-2 text-indigo-500 mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 inline-block bg-current"></span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
