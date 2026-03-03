# Technology Extractor Feature

This feature allows users to upload CV files and extract technologies from them using AI.

## Usage

```tsx
import { TechnologyExtractor } from "./features/technology-extractor";
import "./features/technology-extractor/TechnologyExtractor.css";

function App() {
  return (
    <div>
      <h1>CV Technology Extractor</h1>
      <TechnologyExtractor />
    </div>
  );
}
```

## Components

### TechnologyExtractor

Main component that handles file upload via drag & drop or file selection.

**Features:**

- Drag & drop interface using react-dropzone
- File type validation (PDF, DOC, DOCX, TXT)
- Loading state during analysis
- Error handling
- Results display

### TechnologyList

Displays the extracted technologies grouped by category.

**Props:**

- `technologies`: Array of Technology objects

## Supported File Types

- PDF (`.pdf`)
- Microsoft Word (`.doc`, `.docx`)
- Plain Text (`.txt`)

## Styling

Import the CSS file to apply default styles:

```tsx
import "./features/technology-extractor/TechnologyExtractor.css";
```

Or customize the styles by targeting these classes:

- `.technology-extractor`
- `.dropzone`
- `.technology-list`
- `.technology-item`
