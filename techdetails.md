# Technical Documentation

## 💻 Technology Stack

### Core Framework & Runtime
- **React 18**: Frontend library for building the user interface.
- **TypeScript**: Static typing for enhanced code quality and developer experience.
- **Vite**: Next-generation frontend build tool for fast development and optimized production builds.

### Styling & UI
- **Tailwind CSS**: Utility-first CSS framework for rapid styling.
- **Shadcn UI**: Reusable components built with Radix UI and Tailwind CSS (located in `src/components/ui`).
- **Framer Motion**: Production-ready animation library for React (used for transitions and feedback animations).
- **Lucide React**: Icon library for consistent visual language.

### State Management & Data
- **Zustand**: Small, fast, and scalable bearbones state-management solution.
- **TanStack Query (React Query)**: For asynchronous state management (though primarily used for Supabase or API interactions if extended).

### Utilities
- **PDF.js (`pdfjs-dist`)**: For parsing and rendering PDF files in the browser.
- **Mammoth / Text Parsing**: Custom logic for handling DOCX and TXT file extraction.
- **Supabase**: Integrated for backend/database capabilities (client initialized in `src/integrations/supabase`).

---

## 📂 File Structure & Classification

### 1. Boilerplate / Configuration Files
*Files standard to the build ecosystem and framework setup.*

- **Root Configuration**:
  - `vite.config.ts`: Vite bundler configuration.
  - `tsconfig.json` / `tsconfig.*.json`: TypeScript compiler options.
  - `tailwind.config.ts`: Tailwind CSS theme customization and plugin configuration.
  - `postcss.config.js`: CSS processing rules.
  - `eslint.config.js`: Linting rules.
  - `components.json`: Shadcn UI configuration file.
  - `package.json`: Project dependencies and scripts.

- **Entry Points**:
  - `index.html`: Main HTML entry point.
  - `src/main.tsx`: React root mounting point.
  - `src/vite-env.d.ts`: Vite type definitions.

- **UI Components (`src/components/ui/`)**:
  - *All files in this directory are boilerplate from Shadcn UI*, including:
    - `button.tsx`, `card.tsx`, `input.tsx`, `toast.tsx`, `dialog.tsx`, etc.
  - *Note*: These may have minor customizations but are structurally library code.

### 2. Custom Implementation Files
*Files containing the specific core logic and unique features of FitScore.*

#### Pages (`src/pages/`)
- **`Index.tsx`**: The main application view. Contains the primary layout, user flow (upload -> preview -> analysis), and orchestrates the UI components.
- **`NotFound.tsx`**: Custom 404 error page.

#### Components (`src/components/`)
- **`ResumeUploader.tsx`**: Handles file drag-and-drop, file type validation, and initiates parsing.
- **`ResumePreview.tsx`**: Renders a preview of the extracted text data from the uploaded resume.
- **`JobSelector.tsx`**: Complex form component for selecting target companies (FAANG, etc.) or inputting custom job descriptions.
- **`AnalysisDashboard.tsx`**: The results view. Displays the overall score and renders sub-components for detailed feedback.
- **`ScoreCard.tsx`**: Reusable component to display individual metric scores (Keywords, Formatting, etc.).
- **`SuggestionsPanel.tsx`**: Displays actionable AI-generated feedback.
- **`AnalysisLoader.tsx`**: Custom animated loading screen with "scanning" visual effects.

#### State Management (`src/store/`)
- **`useAppStore.ts`**: Global store using Zustand. Manages:
  - Uploaded file and parsed data.
  - Job target Selection.
  - Analysis status (idle, parsing, analyzing, success, error).
  - Analysis results.

#### Logic & Utilities (`src/utils/`)
- **`resumeParser.ts`**: **Core Logic**. Contains the algorithms to:
  - Extract text from PDFs using PDF.js.
  - Parse DOCX/TXT content.
  - Heuristically extract Skills, Experience, Education, and Projects from raw text using Regex and pattern matching.
- **`analyzeResume.ts`**: **Core Logic**. Mock AI scoring engine. Contains the logic to:
  - Calculate relevance scores based on keyword matching between resume and job description.
  - Generate specific feedback suggestions.
  - *Note*: This simulates backend AI processing for the frontend demo.

#### Styles
- **`src/index.css`**: Global styles. Contains:
  - Tailwind directives.
  - **Theming**: CSS variables for the Dark Mode color palette (`--background`, `--primary`, etc.).
  - Custom animations (keyframes for scanning, fading, pulsing).

#### Data (`src/data/`)
- **`companies.ts`**: Static data file containing the list of target companies (Google, Meta, etc.) and sample job descriptions associated with them.
