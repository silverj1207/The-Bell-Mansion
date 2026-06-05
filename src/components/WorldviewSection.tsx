import React from 'react';
import { ShieldAlert } from 'lucide-react';

export function WorldviewSection() {
  return (
    <div className="space-y-12">
      <header>
        <h2 className="text-3xl font-serif text-neutral-100 border-b border-neutral-800 pb-4">대륙 세계관 (Worldview)</h2>
        <p className="mt-4 text-neutral-400 text-sm leading-relaxed">
          과거 사계절을 다스리던 위대한 에델른 왕가의 타락 이후, 신의 형벌 격대학살에서 유일하게 생존한 아벨의 저택을 중심으로 네 계절 마을이 에너지를 이루며 기이한 침묵과 이상 현상 속에서 호흡하고 있습니다.
        </p>
      </header>

      {/* Historical World Background Info */}
      <section className="space-y-6">
        <h3 className="text-xl font-medium text-neutral-200 flex items-center space-x-2">
          <ShieldAlert className="w-5 h-5 text-indigo-400" />
          <span>에델른 왕가와 신의 심판</span>
        </h3>
        <div className="bg-neutral-900/50 border border-neutral-800 p-6 rounded-2xl text-neutral-300 leading-relaxed space-y-4">
          <p>태초부터 사계절을 다스리던 위대한 왕가.</p>
          <p>시간이 흐르며 왕가는 계절의 힘을 권력과 사치에 오남용하기 시작했습니다. 분노한 계절의 신은 에델른 왕가를 몰살하는 심판을 내렸습니다.</p>
          <p>대학살의 밤, 당시 어린아이였던 <strong className="text-neutral-100">아벨</strong>만이 유일하게 살아남았습니다. 그러나 계절의 신은 아벨의 심장을 네 조각으로 나누어 각 계절에 봉인하는 무거운 형벌을 내렸습니다.</p>
          <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 mt-4 font-mono text-xs">
            <ul className="list-disc list-inside space-y-2">
              <li className="text-neutral-400">네 조각의 심장은 각각 플로렌(봄), 라비엘(여름), 세피아(가을), 리베라(겨울) 어딘가에 봉인되어 있음.</li>
              <li className="text-neutral-400">심장의 조각이 어디에 숨겨져 있는지 주인공 아벨조차 알지 못함.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
