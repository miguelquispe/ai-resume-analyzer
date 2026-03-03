import type { Technology } from "../../api/types";

interface TechnologyListProps {
  technologies: Technology[];
}

export function TechnologyList({ technologies }: TechnologyListProps) {
  if (technologies.length === 0) {
    return (
      <div className="no-technologies">
        <p>No technologies found in the CV.</p>
      </div>
    );
  }

  // Group technologies by category if available
  const groupedTechnologies = technologies.reduce(
    (acc, tech) => {
      const category = "Technologies"; // Default category since API doesn't provide it yet
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(tech);
      return acc;
    },
    {} as Record<string, Technology[]>,
  );

  return (
    <div className="technology-list">
      {Object.entries(groupedTechnologies).map(([category, techs]) => (
        <div key={category} className="technology-category">
          <h4>{category}</h4>
          <ul>
            {techs.map((tech, index) => (
              <li key={tech.name + index} className="technology-item">
                <span className="technology-name">{tech.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
