// stats-app/src/components/ModuleSidebar.tsx
// 読書中も章→モジュールの地図が見える左レール（広い画面の左余白に固定表示）。
// 中央800pxの読書カラムには干渉せず、狭い画面では非表示（既存レイアウト不変）。
import React from 'react';
import { sitePath, spaClick } from '../utils/spaLink';
import type { Module } from '../data/modules';

interface Props {
  modules: Module[];
  activeId: string | null;
  activeTest?: number | null;
  onSelect: (id: string) => void;
  onSelectTest?: (chapter: number) => void;
  chapterNames: Record<number, string>;
  chapterColors: Record<number, { accent: string }>;
}

export const ModuleSidebar: React.FC<Props> = ({ modules, activeId, activeTest, onSelect, onSelectTest, chapterNames, chapterColors }) => {
  const chapters = [...new Set(modules.map((m) => m.chapter))].sort((a, b) => (a === 0 ? 99 : a) - (b === 0 ? 99 : b));
  return (
    <nav className="module-nav-rail" aria-label="学習モジュール一覧">
      <div className="module-nav-rail-title">学習モジュール</div>
      {chapters.map((ch) => (
        <div key={ch} className="module-nav-chapter">
          <div className="module-nav-chapter-head">
            <span className="module-nav-dot" style={{ background: chapterColors[ch]?.accent }} />
            {ch === 0 ? '付録' : `第${ch}章`} {chapterNames[ch]}
          </div>
          <ul>
            {modules
              .filter((m) => m.chapter === ch)
              .map((m) => {
                const active = m.id === activeId;
                return (
                  <li key={m.id}>
                    <a
                      className={`module-nav-link${active ? ' active' : ''}`}
                      style={active ? { borderLeftColor: chapterColors[ch]?.accent, color: chapterColors[ch]?.accent } : undefined}
                      href={sitePath(m.id)}
                      onClick={spaClick(() => onSelect(m.id))}
                      aria-current={active ? 'page' : undefined}
                    >
                      {m.title}
                    </a>
                  </li>
                );
              })}
            {onSelectTest && (
              <li>
                <button
                  className={`module-nav-link module-nav-test${activeTest === ch ? ' active' : ''}`}
                  style={activeTest === ch ? { borderLeftColor: chapterColors[ch]?.accent, color: chapterColors[ch]?.accent } : undefined}
                  onClick={() => onSelectTest(ch)}
                  aria-current={activeTest === ch ? 'true' : undefined}
                >
                  まとめテスト（10問）
                </button>
              </li>
            )}
          </ul>
        </div>
      ))}
    </nav>
  );
};
