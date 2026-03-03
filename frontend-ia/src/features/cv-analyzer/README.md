# CV Analyzer Feature

A comprehensive CV analysis component that extracts both personal information and technologies from uploaded CVs in a single, optimized request.

## Features

- **Complete CV Analysis**: Extracts personal info and technologies in one API call
- **Drag & Drop Upload**: Easy file upload with visual feedback
- **Parallel Processing**: Backend processes both extractions simultaneously for better performance
- **Responsive Design**: Works on desktop and mobile devices

## Usage

```tsx
import { CVAnalyzer } from "./features/cv-analyzer";

function App() {
  return (
    <div>
      <CVAnalyzer />
    </div>
  );
}
```

## API Endpoint

This component uses the `/cv/analyze` endpoint which returns:

```json
{
  "personal_info": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "profession": "Software Engineer",
    "urls": ["https://linkedin.com/in/johndoe"]
  },
  "technologies": [
    { "name": "Python" },
    { "name": "FastAPI" },
    { "name": "React" }
  ]
}
```

## Related Hooks

- `useAnalyzeCv()` - Main hook for complete CV analysis
- `useExtractTechnologies()` - Extract only technologies
- `useExtractPersonalInfo()` - Extract only personal information

## Performance

The combined endpoint is more efficient than calling separate endpoints because:

- PDF is loaded only once
- Both LLM calls run in parallel
- Reduced network overhead
- Faster overall processing time
