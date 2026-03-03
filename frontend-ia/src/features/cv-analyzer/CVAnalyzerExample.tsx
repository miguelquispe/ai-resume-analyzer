import { CVAnalyzer } from "./CVAnalyzer";

/**
 * Example demonstrating the CV Analyzer component
 *
 * This component uses the combined /cv/analyze endpoint which is more efficient
 * than calling /cv/technologies and /cv/personal-info separately.
 *
 * Benefits:
 * - Single file upload
 * - Parallel processing
 * - Faster results
 * - Better UX
 */
export function CVAnalyzerExample() {
  return (
    <div className="example-container">
      <h1>CV Analyzer Example</h1>
      <CVAnalyzer />

      <div className="example-info">
        <h3>How it works:</h3>
        <ol>
          <li>Upload a PDF CV using drag & drop or file picker</li>
          <li>Backend loads the PDF once and analyzes it in parallel</li>
          <li>Results display both personal info and technologies</li>
        </ol>

        <h3>Available Hooks:</h3>
        <ul>
          <li>
            <code>useAnalyzeCv()</code> - Complete analysis (recommended)
          </li>
          <li>
            <code>useExtractTechnologies()</code> - Technologies only
          </li>
          <li>
            <code>useExtractPersonalInfo()</code> - Personal info only
          </li>
        </ul>
      </div>
    </div>
  );
}
