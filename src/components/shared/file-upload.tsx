"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Upload, File, X, FileText, Image, FileArchive } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FileUploadProps {
  onFilesChange?: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  maxSizeBytes?: number;
  maxFiles?: number;
  className?: string;
  disabled?: boolean;
}

interface FileItemProps {
  file: File;
  onRemove: () => void;
}

function getFileIcon(type: string) {
  if (type.startsWith("image/")) return <Image className="size-4 text-blue-500" />;
  if (type.includes("zip") || type.includes("archive")) return <FileArchive className="size-4 text-amber-500" />;
  if (type.includes("pdf") || type.includes("text") || type.includes("document"))
    return <FileText className="size-4 text-red-500" />;
  return <File className="size-4 text-muted-foreground" />;
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

function FileItem({ file, onRemove }: FileItemProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-background px-3 py-2">
      {getFileIcon(file.type)}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{file.name}</p>
        <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
      </div>
      <Button variant="ghost" size="icon-xs" onClick={onRemove}>
        <X className="size-3" />
      </Button>
    </div>
  );
}

export function FileUpload({
  onFilesChange,
  accept,
  multiple = false,
  maxSizeBytes = 10 * 1024 * 1024, // 10MB
  maxFiles = 5,
  className,
  disabled = false,
}: FileUploadProps) {
  const [files, setFiles] = React.useState<File[]>([]);
  const [dragOver, setDragOver] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const addFiles = (newFiles: FileList | File[]) => {
    setError(null);
    const fileArray = Array.from(newFiles);

    const oversized = fileArray.filter((f) => f.size > maxSizeBytes);
    if (oversized.length > 0) {
      setError(`Files exceed max size: ${formatFileSize(maxSizeBytes)}`);
      return;
    }

    if (!multiple && fileArray.length > 1) {
      setError("Only one file allowed");
      return;
    }

    const updated = multiple
      ? [...files, ...fileArray].slice(0, maxFiles)
      : [fileArray[0]];

    setFiles(updated);
    onFilesChange?.(updated);
  };

  const removeFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    onFilesChange?.(updated);
    setError(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (!disabled && e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  };

  const handleClick = () => {
    if (!disabled) inputRef.current?.click();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(e.target.files);
      e.target.value = "";
    }
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        className={cn(
          "flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition-colors cursor-pointer",
          dragOver && "border-primary bg-primary/5",
          !dragOver && !disabled && "border-muted-foreground/25 hover:border-muted-foreground/50 hover:bg-muted/50",
          disabled && "opacity-50 cursor-not-allowed"
        )}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") handleClick();
        }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <Upload className="size-8 text-muted-foreground mb-2" />
        <p className="text-sm font-medium">
          Drag & drop files here, or click to browse
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {multiple
            ? `Up to ${maxFiles} files, max ${formatFileSize(maxSizeBytes)} each`
            : `Max ${formatFileSize(maxSizeBytes)}`}
        </p>
      </div>

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, i) => (
            <FileItem key={`${file.name}-${i}`} file={file} onRemove={() => removeFile(i)} />
          ))}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept={accept}
        multiple={multiple}
        onChange={handleInputChange}
        disabled={disabled}
      />
    </div>
  );
}
