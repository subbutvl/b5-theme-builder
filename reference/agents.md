# AGENTS.md - High-Fidelity Bootstrap Theme Architect

## 1. Vision & Reference
- **Goal**: Create a visual theme editor inspired by Bootstrap Magic but with a modern "Low-Code" UI.
- **Visual Style**: Sidebar controls like Framer/Webflow, Main view is the `PREVIEW_DASHBOARD.jsx`.
- **Reference Files**: `reference/_variables.scss` (Light) and `reference/_variables-dark.scss` (Dark).

## 2. Core Functional Modules

### A. The Variable Parser & State Manager
- Parse the SCSS files into a structured JSON object grouped by category:
    - **Colors**: Grays, Theme Colors (Primary, Secondary, etc.).
    - **Spacing**: $spacer, $spacers map.
    - **Typography**: Font families, sizes, weights.
    - **Components**: Buttons (padding, border-radius), Cards, Navbars.
- **State Logic**: Changing a "Light" variable should update the Light Theme state; changing a "Dark" variable updates the Dark Theme state.

### B. The Visual Editor Sidebar
- **Search**: A top search bar to filter variables by name (e.g., "primary").
- **Smart Inputs**:
    - Hex codes -> Color Picker (using `react-colorful` or similar).
    - Pixel/Rem/Em -> Range Sliders with unit labels.
    - Booleans ($enable-*) -> IOS-style Switches.
- **Real-time Sync**: As the user moves a slider/picker, update a `:root` style block in the document head immediately.

### C. The Preview Engine (The "Magic" Part)
- Use `PREVIEW_DASHBOARD.jsx` as the primary workspace.
- **Theme Switcher**: A floating toggle to swap between Light and Dark mode. 
- **Variable Injection**: 
    - Convert SCSS variables to CSS variables (e.g., `$primary` -> `--bs-primary`).
    - Handle the "Subtle" variants (e.g., `success-subtle` must be auto-calculated based on the new success color if the user hasn't defined it).

### D. Export System
- **Generate SCSS**: Reconstruct the SCSS file format from the current state.
- **Download**: Use `FileSaver.js` or standard browser blobs to export:
    1. `_variables.scss`
    2. `_variables-dark.scss`

## 3. Agent Execution Steps
1. **Analyze**: Read reference SCSS files to identify all available variables.
2. **Scaffold**: Install `bootstrap`, `lucide-react`, `react-colorful`, and `sass`.
3. **Build UI**: Create the two-pane layout (Sidebar + Main Preview).
4. **Vibe Code Logic**: Implement the "Live Injector" that maps React state to CSS variables.
5. **Validation**: Use Browser Agent to change the `$primary` color and verify the Dashboard's sidebar and buttons change color instantly.