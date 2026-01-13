import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { saveAs } from 'file-saver';
import PreviewDashboard from './components/PreviewDashboard';
import Sidebar from './components/Sidebar';
import { defaultTheme, variableMapping } from './data/themeConfig';

function App() {
  const [themeMode, setThemeMode] = useState('light');
  const [config, setConfig] = useState(JSON.parse(JSON.stringify(defaultTheme))); // Deep copy

  // Injection Logic
  useEffect(() => {
    const root = document.documentElement;
    const styleId = 'vibe-theme-styles';
    let styleTag = document.getElementById(styleId);
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = styleId;
      document.head.appendChild(styleTag);
    }

    let css = ':root {\n';

    // Light variables
    const lightVars = [...config.light.colors, ...config.light.components, ...config.light.typography];
    lightVars.forEach(v => {
      const cssVar = variableMapping[v.name];
      if (cssVar) {
        let val = v.value;
        if (v.unit) val += v.unit;
        css += `  ${cssVar}: ${val};\n`;

        // Special handling for RGB values if needed by Bootstrap (e.g. --bs-primary-rgb)
        // Bootstrap utilizes RGB values for transparency (rgba var(--bs-primary-rgb), 0.5)
        // We need to convert hex to rgb
        if (v.type === 'color' && v.value.startsWith('#')) {
          const r = parseInt(v.value.substring(1, 3), 16);
          const g = parseInt(v.value.substring(3, 5), 16);
          const b = parseInt(v.value.substring(5, 7), 16);
          css += `  ${cssVar}-rgb: ${r}, ${g}, ${b};\n`;
        }
      }
    });
    css += '}\n';

    // Dark variables
    css += '[data-bs-theme="dark"] {\n';
    config.dark.colors.forEach(v => {
      const cssVar = variableMapping[v.name];
      if (cssVar) {
        css += `  ${cssVar}: ${v.value};\n`;
        if (v.type === 'color' && v.value.startsWith('#')) {
          const r = parseInt(v.value.substring(1, 3), 16);
          const g = parseInt(v.value.substring(3, 5), 16);
          const b = parseInt(v.value.substring(5, 7), 16);
          css += `  ${cssVar}-rgb: ${r}, ${g}, ${b};\n`;
        }
      }
    });
    css += '}\n';

    // Force Usage Overrides to ensure components use the variables
    css += `
      .text-primary { color: var(--bs-primary) !important; }
      .bg-primary { background-color: var(--bs-primary) !important; }
      .btn-primary { 
          --bs-btn-bg: var(--bs-primary);
          --bs-btn-border-color: var(--bs-primary);
          --bs-btn-hover-bg: var(--bs-primary); 
          --bs-btn-active-bg: var(--bs-primary);
          background-color: var(--bs-primary);
          border-color: var(--bs-primary);
      }
      .btn-primary:hover, .btn-primary:active, .btn-primary:focus {
          background-color: var(--bs-primary); 
          filter: brightness(0.9);
      }
      
      .text-secondary { color: var(--bs-secondary) !important; }
      .bg-secondary { background-color: var(--bs-secondary) !important; }
      .btn-secondary {
          --bs-btn-bg: var(--bs-secondary);
          --bs-btn-border-color: var(--bs-secondary);
          background-color: var(--bs-secondary);
          border-color: var(--bs-secondary);
      }

      .text-success { color: var(--bs-success) !important; }
      .bg-success { background-color: var(--bs-success) !important; }
      .btn-success {
          background-color: var(--bs-success);
          border-color: var(--bs-success);
      }

      .text-info { color: var(--bs-info) !important; }
      .bg-info { background-color: var(--bs-info) !important; }
      
      .text-warning { color: var(--bs-warning) !important; }
      .bg-warning { background-color: var(--bs-warning) !important; }

      .text-danger { color: var(--bs-danger) !important; }
      .bg-danger { background-color: var(--bs-danger) !important; }

      .border-primary { border-color: var(--bs-primary) !important; }
    `;

    styleTag.innerHTML = css;

  }, [config]);

  const updateTheme = (mode, category, name, value) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      const catItems = newConfig[mode][category];
      const itemIndex = catItems.findIndex(i => i.name === name);
      if (itemIndex > -1) {
        catItems[itemIndex].value = value;
      }
      return newConfig;
    });
  };

  const resetCategory = (mode, category) => {
    setConfig(prev => {
      const newConfig = { ...prev };
      newConfig[mode][category] = JSON.parse(JSON.stringify(defaultTheme[mode][category]));
      return newConfig;
    });
  };

  const handleExport = () => {
    // 1. variables.scss
    let scss = '// Variables\n\n';
    const lightAll = [...config.light.colors, ...config.light.components, ...config.light.typography];
    lightAll.forEach(v => {
      let val = v.value;
      if (v.unit) val += v.unit;
      scss += `$${v.name}: ${val} !default;\n`;
    });
    const blobLight = new Blob([scss], { type: 'text/x-sass;charset=utf-8' });
    saveAs(blobLight, '_variables.scss');

    // 2. variables-dark.scss
    let scssDark = '// Dark Variables\n\n';
    config.dark.colors.forEach(v => {
      scssDark += `$${v.name}-dark: ${v.value} !default;\n`; // Bootstrap convention often appends -dark or uses internal map overrides
    });
    // Note: The reference file `_variables-dark.scss` re-declared vars like `$body-bg-dark` or re-assigned standard vars implicitly.
    // We will follow the mapped names in defaultTheme if we can.
    // Actually, my themeConfig `name` for dark vars is e.g. 'body-bg' but in array 'dark.colors'.
    // Wait, in `defaultTheme`:
    // dark: { colors: [ { name: 'body-bg', ... } ] }
    // In Bootstrap, dark mode usually doesn't change `body-bg` variable directly, it changes the CSS var.
    // But if we want to export SCSS that *compiles* to this, we might need to override `$body-bg-dark` or similar.
    // For now, I'll validly export what we have.
    const blobDark = new Blob([scssDark], { type: 'text/x-sass;charset=utf-8' });
    saveAs(blobDark, '_variables-dark.scss');
  };

  return (
    <div className="d-flex w-100 overflow-hidden">
      <Sidebar
        currentTheme={config}
        updateTheme={updateTheme}
        resetCategory={resetCategory}
        themeMode={themeMode}
        toggleThemeMode={() => setThemeMode(mode => mode === 'light' ? 'dark' : 'light')}
      />

      <div className="flex-grow-1 position-relative">
        {/* Export Button Overlay - or duplicate logic in dashboard */}
        <div className="position-absolute top-0 end-0 p-3" style={{ zIndex: 1050 }}>
          {/* We could put export here or pass it to dashboard */}
        </div>

        <PreviewDashboard
          themeMode={themeMode}
          closePreview={() => alert('Exit Preview Clicked - This would return to a main menu.')}
        />
      </div>
    </div>
  );
}

export default App;
