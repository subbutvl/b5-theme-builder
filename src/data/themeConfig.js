export const defaultTheme = {
    light: {
        colors: [
            { name: 'primary', label: 'Primary', value: '#0d6efd', type: 'color' },
            { name: 'secondary', label: 'Secondary', value: '#6c757d', type: 'color' },
            { name: 'success', label: 'Success', value: '#198754', type: 'color' },
            { name: 'info', label: 'Info', value: '#0dcaf0', type: 'color' },
            { name: 'warning', label: 'Warning', value: '#ffc107', type: 'color' },
            { name: 'danger', label: 'Danger', value: '#dc3545', type: 'color' },
            { name: 'light', label: 'Light', value: '#f8f9fa', type: 'color' },
            { name: 'dark', label: 'Dark', value: '#212529', type: 'color' },
            { name: 'body-bg', label: 'Body Background', value: '#ffffff', type: 'color' },
            { name: 'body-color', label: 'Body Text', value: '#212529', type: 'color' }
        ],
        components: [
            { name: 'border-radius', label: 'Border Radius', value: '0.375', unit: 'rem', type: 'range', min: 0, max: 2, step: 0.125 },
            { name: 'border-width', label: 'Border Width', value: '1', unit: 'px', type: 'range', min: 0, max: 5, step: 1 }
        ],
        typography: [
            { name: 'font-size-base', label: 'Base Font Size', value: '1', unit: 'rem', type: 'range', min: 0.75, max: 1.5, step: 0.0625 }
        ]
    },
    dark: {
        colors: [
            { name: 'body-bg', label: 'Body Background', value: '#212529', type: 'color' }, // $gray-900
            { name: 'body-color', label: 'Body Text', value: '#dee2e6', type: 'color' }, // $gray-300
            { name: 'border-color', label: 'Border Color', value: '#495057', type: 'color' } // $gray-700
        ]
    }
};

export const variableMapping = {
    'primary': '--bs-primary',
    'secondary': '--bs-secondary',
    'success': '--bs-success',
    'info': '--bs-info',
    'warning': '--bs-warning',
    'danger': '--bs-danger',
    'light': '--bs-light',
    'dark': '--bs-dark',
    'body-bg': '--bs-body-bg',
    'body-color': '--bs-body-color',
    'border-radius': '--bs-border-radius',
    'border-width': '--bs-border-width',
    'font-size-base': '--bs-body-font-size', // Bootstrap uses --bs-body-font-size usually, or we set font-size on body
    'border-color': '--bs-border-color'
};
