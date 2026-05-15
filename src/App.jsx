import { useState, useEffect } from 'react';
import elements from './elements.js';
import categoryInfo from './categoryInfo.js';
import Atom3D from './Atom3D.jsx';
import './App.css';

const categoryColors = {
  "Alkalimetall": "#ff6161",
  "Erdalkalimetall": "#ffa64d",
  "Übergangsmetall": "#ffd54f",
  "Lanthanoid": "#69f0ae",
  "Actinoid": "#40c4ff",
  "Metall": "#b2ff59",
  "Halbmetall": "#48cfad",
  "Nichtmetall": "#4fc3f7",
  "Halogen": "#81d4fa",
  "Edelgas": "#ce93d8",
};

const categoryColorsDark = {
  "Alkalimetall": "#d32f2f",
  "Erdalkalimetall": "#e65100",
  "Übergangsmetall": "#f9a825",
  "Lanthanoid": "#2e7d32",
  "Actinoid": "#1565c0",
  "Metall": "#558b2f",
  "Halbmetall": "#00695c",
  "Nichtmetall": "#0277bd",
  "Halogen": "#0288d1",
  "Edelgas": "#7b1fa2",
};

const groups = {
  "Alkalimetall": "Alkalimetalle",
  "Erdalkalimetall": "Erdalkalimetalle",
  "Übergangsmetall": "Übergangsmetalle",
  "Lanthanoid": "Lanthanoide",
  "Actinoid": "Actinoide",
  "Metall": "Sonstige Metalle",
  "Halbmetall": "Halbmetalle",
  "Nichtmetall": "Nichtmetalle",
  "Halogen": "Halogene",
  "Edelgas": "Edelgase",
};

function App() {
  const [selected, setSelected] = useState(null);
  const [highlightCat, setHighlightCat] = useState(null);
  const [categoryDetail, setCategoryDetail] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setDarkMode(mq.matches);
    const handler = (e) => setDarkMode(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const getColor = (cat) => {
    const clean = cat?.replace(' (vermutet)', '');
    return darkMode ? categoryColorsDark[clean] || '#888' : categoryColors[clean] || '#aaa';
  };

  const handleSelect = (el) => {
    setSelected(prev => (prev?.number === el.number ? null : el));
    setCategoryDetail(null);
  };

  const handleLegendClick = (catClean) => {
    if (categoryDetail === catClean) {
      setCategoryDetail(null);
      setHighlightCat(null);
    } else {
      setCategoryDetail(catClean);
      setHighlightCat(catClean);
      setSelected(null);
    }
  };

  const ElementTile = ({ el, style = {} }) => {
    const catSuffix = el.category?.replace(' (vermutet)', '');
    const color = getColor(catSuffix);
    const isSelected = selected?.number === el.number;
    const isHighlighted = highlightCat === catSuffix;

    return (
      <div
        className={`element-tile ${isSelected ? 'selected' : ''} ${isHighlighted ? 'highlighted' : ''}`}
        style={{
          ...style,
          borderColor: color,
          backgroundColor: isSelected ? color + '44' : color + '22',
          opacity: highlightCat && !isHighlighted ? 0.35 : 1,
          cursor: 'pointer',
        }}
        onClick={() => handleSelect(el)}
        title={`${el.name} (${el.symbol})`}
      >
        <span className="el-number">{el.number}</span>
        <span className="el-symbol">{el.symbol}</span>
        <span className="el-name">{el.name}</span>
      </div>
    );
  };

  const lanthanoids = elements.filter(el => el.fBlock && el.period === 6);
  const actinoids = elements.filter(el => el.fBlock && el.period === 7);
  const mainElements = elements.filter(el => !el.fBlock);

  return (
    <div className="app">
      <header className="header">
        <h1>Periodensystem der Elemente</h1>
        <p className="subtitle">
          Klicke auf ein Element für Details & 3D-Atommodell &bull; Klicke auf eine Kategorie für Erklärungen
        </p>
      </header>

      {/* Legend */}
      <div className="legend">
        {Object.entries(groups).map(([cat, label]) => {
          const color = getColor(cat);
          const isActive = categoryDetail === cat;
          return (
            <button
              key={cat}
              className={`legend-item ${isActive ? 'active' : ''}`}
              style={{ borderColor: color, backgroundColor: isActive ? color + '33' : color + '15' }}
              onClick={() => handleLegendClick(cat)}
            >
              <span className="legend-dot" style={{ backgroundColor: color }}></span>
              {label}
            </button>
          );
        })}
        {categoryDetail && (
          <button
            className="legend-item legend-clear"
            onClick={() => { setCategoryDetail(null); setHighlightCat(null); }}
          >
            ✕ Alle anzeigen
          </button>
        )}
      </div>

      {/* Category Info Panel */}
      {categoryDetail && categoryInfo[categoryDetail] && (
        <div className="category-info-bar">
          <div className="category-info-content">
            <h3>{categoryInfo[categoryDetail].title}</h3>
            <p>{categoryInfo[categoryDetail].desc}</p>
            <p className="category-examples"><strong>Beispiele:</strong> {categoryInfo[categoryDetail].examples}</p>
          </div>
          <button className="close-btn" onClick={() => { setCategoryDetail(null); setHighlightCat(null); }}>
            ✕
          </button>
        </div>
      )}

      <div className="table-wrapper">
        <div className="period-labels">
          {[1,2,3,4,5,6,7].map(p => (
            <div key={p} className="period-label" style={{ gridRow: p + 1 }}>{p}</div>
          ))}
          <div className="period-label f-label" style={{ gridRow: 9 }}>6</div>
          <div className="period-label f-label" style={{ gridRow: 10 }}>7</div>
        </div>

        <div className="periodic-table">
          {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(g => (
            <div key={g} className="group-header" style={{ gridColumn: g }}>{g}</div>
          ))}
          {mainElements.map(el => (
            <ElementTile key={el.number} el={el} style={{
              gridRow: el.period + 1,
              gridColumn: el.group,
            }} />
          ))}
          <div className="f-block-label" style={{ gridRow: 9, gridColumn: '1 / 4' }}>Lanthanoide</div>
          {lanthanoids.map((el, i) => (
            <ElementTile key={el.number} el={el} style={{ gridRow: 9, gridColumn: i + 4 }} />
          ))}
          <div className="f-block-label" style={{ gridRow: 10, gridColumn: '1 / 4' }}>Actinoide</div>
          {actinoids.map((el, i) => (
            <ElementTile key={el.number} el={el} style={{ gridRow: 10, gridColumn: i + 4 }} />
          ))}
          {[{ number: 57, period: 6, group: 3 }, { number: 89, period: 7, group: 3 }].map(pos => {
            const el = elements.find(e => e.number === pos.number);
            if (!el) return null;
            return (
              <ElementTile key={`ref-${el.number}`} el={el} style={{
                gridRow: pos.period + 1,
                gridColumn: pos.group,
                fontSize: '0.65rem',
              }} />
            );
          })}
        </div>
      </div>

      {/* Detail Panel with 3D Model */}
      {selected && (
        <div className="detail-overlay" onClick={() => setSelected(null)}>
          <div className="detail-panel" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelected(null)}>✕</button>
            <div className="detail-header">
              <span className="detail-number">{selected.number}</span>
              <span className="detail-symbol">{selected.symbol}</span>
              <span className="detail-name">{selected.name}</span>
            </div>
            <div className="detail-layout">
              <div className="detail-info">
                <div className="detail-grid">
                  <div className="detail-row">
                    <span className="detail-label">Kategorie</span>
                    <span className="detail-value">{selected.category}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Atommasse</span>
                    <span className="detail-value">{selected.mass} u</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Phase (20 °C)</span>
                    <span className="detail-value">{selected.phase}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Elektronegativität</span>
                    <span className="detail-value">{selected.electronegativity ?? "—"}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Konfiguration</span>
                    <span className="detail-value mono">{selected.config}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Schmelzpunkt</span>
                    <span className="detail-value">{selected.melt}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Siedepunkt</span>
                    <span className="detail-value">{selected.boil}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Dichte</span>
                    <span className="detail-value">{selected.density}</span>
                  </div>
                  <div className="detail-row detail-row-full">
                    <span className="detail-label">Entdeckt</span>
                    <span className="detail-value">{selected.discovered}</span>
                  </div>
                </div>
                <p className="detail-desc">{selected.desc}</p>
              </div>
              <div className="detail-3d">
                <Atom3D
                  atomicNumber={selected.number}
                  categoryColor={getColor(selected.category?.replace(' (vermutet)', ''))}
                />
                <p className="model-caption">
                  Bohr-Modell mit {selected.number} Protonen und Elektronen
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
