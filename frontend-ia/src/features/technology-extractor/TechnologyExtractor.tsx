import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useExtractTechnologies } from "../../hooks/queries/useCvQueries";
import { TechnologyList } from "./TechnologyList";

export function TechnologyExtractor() {
  const { mutate, data, isPending, error, isSuccess } =
    useExtractTechnologies();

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
      // "application/msword": [".doc"],
      // "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      //   [".docx"],
      // "text/plain": [".txt"],
    },
    maxFiles: 1,
    disabled: isPending,
  });

  return (
    <div className="technology-extractor">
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
              <span className="file-types">Supported: PDF, DOC, DOCX, TXT</span>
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
          <h3>Technologies Found:</h3>
          <TechnologyList technologies={data.technologies} />
        </div>
      )}
    </div>
  );
}
