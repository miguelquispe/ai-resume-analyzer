import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import "./features/technology-extractor/TechnologyExtractor.css";
import { CVAnalyzer } from "./features/cv-analyzer";
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CVAnalyzer />
    </QueryClientProvider>
  );
}

export default App;
