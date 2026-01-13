import React, { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { Search, RotateCcw, ChevronDown, ChevronRight, Moon, Sun } from 'lucide-react';
import { defaultTheme } from '../data/themeConfig';

const Sidebar = ({ currentTheme, updateTheme, resetCategory, themeMode, toggleThemeMode }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedCategories, setExpandedCategories] = useState({
        colors: true,
        components: true,
        typography: false
    });

    const categories = themeMode === 'light' ? ['colors', 'components', 'typography'] : ['colors'];

    const toggleCategory = (cat) => {
        setExpandedCategories(prev => ({ ...prev, [cat]: !prev[cat] }));
    };

    const handleColorChange = (category, name, value) => {
        updateTheme(themeMode, category, name, value);
    };

    const handleRangeChange = (category, name, value) => {
        updateTheme(themeMode, category, name, value);
    };

    const filterVariables = (vars) => {
        if (!searchTerm) return vars;
        return vars.filter(v => v.label.toLowerCase().includes(searchTerm.toLowerCase()) || v.name.toLowerCase().includes(searchTerm.toLowerCase()));
    };

    return (
        <div className="d-flex flex-column bg-light border-end vh-100" style={{ width: '320px', overflowY: 'auto' }}>
            <div className="p-3 border-bottom bg-white sticky-top">
                <div className="d-flex align-items-center justify-content-between mb-3">
                    <h5 className="mb-0 fw-bold">Theme Architect</h5>
                    <button className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-2" onClick={toggleThemeMode}>
                        {themeMode === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                        {themeMode === 'light' ? 'Dark Mode' : 'Light Mode'}
                    </button>
                </div>
                <div className="input-group input-group-sm">
                    <span className="input-group-text bg-transparent border-end-0">
                        <Search size={14} />
                    </span>
                    <input
                        type="text"
                        className="form-control border-start-0"
                        placeholder="Search variables..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="p-3">
                {categories.map(cat => {
                    const vars = currentTheme[themeMode][cat];
                    if (!vars) return null;
                    const filteredVars = filterVariables(vars);

                    if (filteredVars.length === 0 && searchTerm) return null;

                    return (
                        <div key={cat} className="mb-4">
                            <div className="d-flex align-items-center justify-content-between mb-2">
                                <button
                                    className="btn btn-link text-decoration-none p-0 text-dark fw-bold d-flex align-items-center gap-2"
                                    onClick={() => toggleCategory(cat)}
                                >
                                    {expandedCategories[cat] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                    {cat.charAt(0).toUpperCase() + cat.slice(1)} ({filteredVars.length})
                                </button>
                                <button
                                    className="btn btn-xs btn-link text-muted text-decoration-none"
                                    onClick={() => resetCategory(themeMode, cat)}
                                    title={`Reset ${cat} to default`}
                                >
                                    <RotateCcw size={12} /> Reset
                                </button>
                            </div>

                            {expandedCategories[cat] && (
                                <div className="d-flex flex-column gap-3 ps-2">
                                    {filteredVars.map((v) => (
                                        <div key={v.name} className="bg-white p-2 border rounded shadow-sm">
                                            <div className="d-flex justify-content-between align-items-center mb-2">
                                                <label className="small fw-semibold mb-0">{v.label}</label>
                                                <code className="small text-muted">${v.name}</code>
                                            </div>

                                            {v.type === 'color' && (
                                                <div className="d-flex gap-2 align-items-center">
                                                    <div className="position-relative">
                                                        <div
                                                            className="rounded border"
                                                            style={{
                                                                width: '36px',
                                                                height: '36px',
                                                                backgroundColor: v.value,
                                                                cursor: 'pointer'
                                                            }}
                                                        // In a real app, this would toggle a popover. 
                                                        // For simplicity here, we render the picker inline if this item is 'active' or just render unique one.
                                                        // Actually, react-colorful HexColorPicker is a block element.
                                                        ></div>
                                                    </div>
                                                    <div className="flex-grow-1">
                                                        {/* Inline color picker for demo purposes, simplified styling */}
                                                        <div style={{ position: 'relative' }}>
                                                            <input
                                                                type="color"
                                                                className="form-control form-control-color w-100"
                                                                value={v.value}
                                                                onChange={(e) => handleColorChange(cat, v.name, e.target.value)}
                                                                title="Choose your color"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {v.type === 'range' && (
                                                <div>
                                                    <input
                                                        type="range"
                                                        className="form-range"
                                                        min={v.min}
                                                        max={v.max}
                                                        step={v.step}
                                                        value={v.value}
                                                        onChange={(e) => handleRangeChange(cat, v.name, e.target.value)}
                                                    />
                                                    <div className="d-flex justify-content-between small text-muted">
                                                        <span>{v.min}{v.unit}</span>
                                                        <span className="fw-bold text-primary">{v.value}{v.unit}</span>
                                                        <span>{v.max}{v.unit}</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Sidebar;
