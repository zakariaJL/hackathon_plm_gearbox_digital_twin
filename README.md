# Gearbox Digital Twin PLM Dashboard

An interactive web application demonstrating a **Product Lifecycle Management (PLM)** environment for an automotive gearbox. This "Regulatory Digital Twin" integrates 3D visualization, component management, and regulatory compliance workflows into a single dashboard.

## Features

*   **Interactive 3D Gearbox Viewer**: Rotate, zoom, and inspect a simplified 3D model of the gearbox. Click parts to select them.
*   **Component Management**: Detailed list of components (Housing, Shafts, Gears, TCU) with status tracking.
*   **Regulatory Compliance**:
    *   **Requirements Management**: ISO 26262, UNECE R155/R156, and Functional requirements.
    *   **Functional Analysis**: Tree view of system functions.
    *   **Validation Simulation**: Run simulated tests (Bench, FEA, Software) and track results.
    *   **Compliance Dashboard**: Visual overview of project health.
*   **Role-Based Workflow**: Switch roles (Safety Engineer, Auditor, etc.) to see how actions are logged in the audit trail.

## Tech Stack

*   **Frontend**: React, TypeScript, Vite
*   **3D Engine**: Three.js, React Three Fiber, Drei
*   **Styling**: Tailwind CSS
*   **Charts**: Recharts
*   **Icons**: Lucide React

## Installation & Running

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Start development server:**
    ```bash
    npm run dev
    ```

3.  **Open browser:**
    Navigate to `http://localhost:5173` (or the URL shown in the terminal).

## Usage Guide

1.  **Explore the 3D Model:**
    *   Left Click + Drag: Rotate
    *   Right Click + Drag: Pan
    *   Scroll: Zoom
    *   Click a part: Selects it and opens details in the top-right panel.

2.  **Manage Components:**
    *   Use the top-right panel to search for components (e.g., "Gear").
    *   Click a component to see its linked requirements.

3.  **Run Validation Workflows:**
    *   Go to the **Tests & Validation** tab in the bottom-right panel.
    *   Click the **Play** button on a test case (e.g., "TCU Penetration Test").
    *   Watch the status update (Passed/Failed) and the Audit Log record your action.
    *   If a test fails, check the **Requirements** tab to see the impact on compliance status.

4.  **Change Roles:**
    *   Use the dropdown in the top header to switch between "Safety Engineer", "Auditor", etc.
    *   All actions are logged with the current active role.
