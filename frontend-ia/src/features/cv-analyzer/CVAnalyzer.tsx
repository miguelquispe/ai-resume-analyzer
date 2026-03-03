import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useAnalyzeCv } from "../../hooks/queries/useCvQueries";
import { TechnologyList } from "../technology-extractor/TechnologyList";
import "./CVAnalyzer.css";

export function CVAnalyzer() {
  const { mutate, data, isPending, error, isSuccess } = useAnalyzeCv();

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        mutate(acceptedFiles[0]);
      }
    },
    [mutate],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
    disabled: isPending,
  });

  return (
    <div className="cv-analyzer">
      <h2>CV Analyzer with Langchain</h2>
      <p className="subtitle">
        Upload your CV to extract personal information and technologies in one
        go
      </p>

      <div className="upload-section">
        <div
          {...getRootProps()}
          className={`dropzone ${isDragActive ? "active" : ""} ${
            isPending ? "disabled" : ""
          }`}
        >
          <input {...getInputProps()} />
          {isPending ? (
            <div className="dropzone-content">
              <p>Analyzing CV...</p>
              <div className="spinner"></div>
            </div>
          ) : isDragActive ? (
            <div className="dropzone-content">
              <p>Drop your CV here...</p>
            </div>
          ) : (
            <div className="dropzone-content">
              <p>Drag & drop your CV here, or click to select</p>
              <span className="file-types">Supported: PDF</span>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="error-message">
          <p>Error: {error.message}</p>
        </div>
      )}

      {isSuccess && data && (
        <div className="results-section">
          <div className="results-grid">
            {/* Personal Information */}
            <div className="personal-info-card">
              <h3>Personal Information</h3>
              <div className="info-item">
                <span className="label">Name:</span>
                <span className="value">{data.personal_info.name}</span>
              </div>
              <div className="info-item">
                <span className="label">Email:</span>
                <span className="value">{data.personal_info.email}</span>
              </div>
              <div className="info-item phone">
                <span className="label">Phone:</span>
                <span className="value">{data.personal_info.phone}</span>
              </div>
              <div className="info-item">
                <span className="label">Profession:</span>
                <span className="value">{data.personal_info.profession}</span>
              </div>
              {data.personal_info.urls.length > 0 && (
                <div className="info-item">
                  <span className="label">Links:</span>
                  <div className="urls-list">
                    {data.personal_info.urls.map((url, index) => (
                      <a
                        key={index}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="url-link"
                      >
                        {url}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Technologies */}
            <div className="technologies-card">
              {/* <h3>Technologies  Found</h3> */}
              <TechnologyList technologies={data.technologies} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
