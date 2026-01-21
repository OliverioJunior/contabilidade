"use client";

import * as React from "react";
import { CloudUpload, File, X, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onChange?: (files: File[]) => void;
  maxFiles?: number;
  accept?: string;
  description?: string;
}

export function FileUpload({
  onChange,
  maxFiles = 5,
  accept = "*",
  description,
}: FileUploadProps) {
  const [dragActive, setDragActive] = React.useState(false);
  const [files, setFiles] = React.useState<File[]>([]);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (newFiles: File[]) => {
    const updatedFiles = [...files, ...newFiles].slice(0, maxFiles);
    setFiles(updatedFiles);
    if (onChange) {
      onChange(updatedFiles);
    }
  };

  const removeFile = (idx: number) => {
    const newFiles = [...files];
    newFiles.splice(idx, 1);
    setFiles(newFiles);
    if (onChange) {
      onChange(newFiles);
    }
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="mx-auto w-full max-w-xl space-y-4">
      <div
        className={cn(
          "group relative flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed backdrop-blur-sm transition-all duration-300 ease-in-out",
          dragActive
            ? "border-primary bg-primary/10 shadow-primary/20 scale-[1.02] shadow-xl"
            : "border-muted-foreground/25 bg-background/40 hover:bg-muted/30 hover:border-primary/50"
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
      >
        <input
          ref={inputRef}
          className="hidden"
          type="file"
          multiple
          accept={accept}
          onChange={handleChange}
        />

        <div className="relative z-10 flex flex-col items-center gap-4 p-6 text-center transition-transform duration-300 group-hover:scale-105">
          <div className="relative">
            <div className="bg-primary/20 absolute -inset-4 rounded-full opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
            <div className="bg-background/50 border-border/50 rounded-full border p-4 shadow-sm ring-1 ring-white/10">
              <CloudUpload className="text-primary h-8 w-8" />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold tracking-tight">
              Arraste seus arquivos aqui
            </h3>
            <p className="text-muted-foreground mx-auto max-w-xs text-sm">
              ou clique para selecionar do seu computador
            </p>
          </div>

          {description && (
            <div className="bg-primary/5 border-primary/10 text-primary/80 rounded-full border px-3 py-1 text-xs font-medium">
              {description}
            </div>
          )}
        </div>
      </div>

      {files.length > 0 && (
        <div className="animate-in fade-in slide-in-from-bottom-4 grid gap-3 duration-500">
          <div className="flex items-center justify-between px-1">
            <span className="text-muted-foreground text-sm font-medium">
              Arquivos selecionados ({files.length})
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setFiles([]);
                if (onChange) onChange([]);
              }}
              className="text-destructive text-xs hover:underline"
            >
              Limpar tudo
            </button>
          </div>
          {files.map((file, idx) => (
            <div
              key={`${file.name}-${idx}`}
              className="group border-border/50 bg-background/40 hover:bg-accent/40 relative flex items-center gap-4 overflow-hidden rounded-xl border p-3 transition-all duration-200"
            >
              <div className="bg-primary/10 text-primary rounded-lg p-2.5">
                <File className="h-5 w-5" />
              </div>

              <div className="grid min-w-0 flex-1 gap-0.5">
                <p className="truncate pr-4 text-sm font-medium">{file.name}</p>
                <p className="text-muted-foreground text-xs">
                  {formatFileSize(file.size)}
                </p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(idx);
                }}
                className="hover:bg-destructive/10 hover:text-destructive mr-1 rounded-lg p-2 opacity-0 transition-all group-hover:opacity-100"
                title="Remover arquivo"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
