// EXAMPLE USAGE COMPONENT
// This shows how to use the TanStack Query hooks with the API

import { useExtractTechnologies } from "../hooks/queries/useCvQueries";
import type { Technology } from "../api/types";

export function TechnologiesExample() {
  const { mutate, data, isPending, error } = useExtractTechnologies();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      mutate(file);
    }
  };

  return (
    <div>
      <h2>Extract Technologies from CV</h2>

      <input
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        onChange={handleFileChange}
        disabled={isPending}
      />

      {isPending && <div>Analyzing CV...</div>}
      {error && <div>Error: {error.message}</div>}

      {data && (
        <div>
          <h3>Technologies Found:</h3>
          <ul>
            {data.map((tech: Technology) => (
              <li key={tech.id || tech.name}>
                {tech.name} {tech.category && `(${tech.category})`}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// You can also use the API directly without hooks:
// import api from '../../api/api';
//
// const file = document.getElementById('file-input').files[0];
// const technologies = await api.cv.getTechnologies(file);
