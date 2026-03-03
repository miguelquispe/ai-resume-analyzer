// Example of how to use the TechnologyExtractor in your App
import { TechnologyExtractor } from "./features/technology-extractor";
import "./features/technology-extractor/TechnologyExtractor.css";

function ExampleApp() {
  return (
    <div className="app">
      <header>
        <h1>CV Technology Extractor</h1>
        <p>Upload your CV to extract technologies automatically</p>
      </header>

      <main>
        <TechnologyExtractor />
      </main>

      <footer>
        <p>Powered by AI</p>
      </footer>
    </div>
  );
}

export default ExampleApp;
