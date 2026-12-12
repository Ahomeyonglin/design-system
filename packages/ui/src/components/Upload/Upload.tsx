import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { Icon } from '../Icon/Icon.js';
import { FieldFrame } from '../../lib/field/FieldFrame.js';
import './Upload.css';

export type UploadStatus = 'uploading' | 'done' | 'error';

export type UploadStatusLabels = Record<UploadStatus, string>;

export type UploadProps = {
  label: string;
  prompt: string;
  hint?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  error?: string;
  description?: string;
  required?: boolean;
  statusLabels: UploadStatusLabels;
  onUpload: (file: File) => Promise<void>;
  onRemove?: (file: File) => void;
};

type UploadEntry = {
  id: string;
  file: File;
  status: UploadStatus;
};

export function Upload({
  label,
  prompt,
  hint,
  accept,
  multiple = false,
  disabled = false,
  error,
  description,
  required = false,
  statusLabels,
  onUpload,
  onRemove,
}: UploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [entries, setEntries] = useState<UploadEntry[]>([]);
  const [dragging, setDragging] = useState(false);

  const start = (files: FileList | null) => {
    if (!files || files.length === 0) {
      return;
    }
    const picked = Array.from(files).slice(0, multiple ? files.length : 1);
    picked.forEach((file) => {
      const id = `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      setEntries((current) => [...current, { id, file, status: 'uploading' }]);
      onUpload(file)
        .then(() => {
          setEntries((current) =>
            current.map((entry) => (entry.id === id ? { ...entry, status: 'done' } : entry)),
          );
        })
        .catch(() => {
          setEntries((current) =>
            current.map((entry) => (entry.id === id ? { ...entry, status: 'error' } : entry)),
          );
        });
    });
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    start(event.target.files);
    event.target.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setDragging(false);
    if (!disabled) {
      start(event.dataTransfer.files);
    }
  };

  return (
    <FieldFrame
      label={label}
      description={description}
      error={error}
      required={required}
    >
      {({ id: controlId, describedBy, invalid }) => (
        <>
          <input
            ref={inputRef}
            className="ds-upload__input"
            id={controlId}
            type="file"
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            onChange={handleChange}
          />
          <button
            className="ds-upload__zone"
            type="button"
            disabled={disabled}
            data-dragging={dragging || undefined}
            onClick={() => inputRef.current?.click()}
            onDragEnter={(event) => {
              event.preventDefault();
              if (!disabled) {
                setDragging(true);
              }
            }}
            onDragOver={(event) => event.preventDefault()}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
          >
            <span className="ds-upload__icon" aria-hidden="true">
              <Icon name="upload" />
            </span>
            <span className="ds-upload__prompt">{prompt}</span>
            {hint ? <span className="ds-upload__hint">{hint}</span> : null}
          </button>
          {entries.length > 0 ? (
            <ul className="ds-upload__list">
              {entries.map((entry) => (
                <li key={entry.id} className="ds-upload__item" data-status={entry.status}>
                  <span className="ds-upload__file">{entry.file.name}</span>
                  <span className="ds-upload__status">
                    <Icon
                      name={
                        entry.status === 'uploading'
                          ? 'loading'
                          : entry.status === 'done'
                            ? 'success'
                            : 'error'
                      }
                    />
                    <span>{statusLabels[entry.status]}</span>
                  </span>
                  <button
                    className="ds-upload__remove"
                    type="button"
                    aria-label={entry.file.name}
                    onClick={() => {
                      setEntries((current) => current.filter((item) => item.id !== entry.id));
                      onRemove?.(entry.file);
                    }}
                  >
                    <Icon name="close" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </>
      )}
    </FieldFrame>
  );
}
