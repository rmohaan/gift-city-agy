"use client";

import { useState, useRef } from "react";
import { UploadCloud, File as FileIcon, X, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function SecureDocumentUpload() {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFileSelection(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFileSelection(e.target.files[0]);
        }
    };

    const handleFileSelection = (selectedFile: File) => {
        setFile(selectedFile);
        setStatus("idle");
        setErrorMessage("");
    };

    const removeFile = () => {
        setFile(null);
        setStatus("idle");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setStatus("uploading");

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || "Failed to upload file");
            }

            setStatus("success");
            // Reset after success if we want they can upload another, or just show success
        } catch (error: any) {
            console.error("Upload error:", error);
            setStatus("error");
            setErrorMessage(error.message || "An error occurred during upload");
        }
    };

    return (
        <Card className={`border ${isDragging ? "border-blue-500 bg-blue-50/50" : "hover:border-slate-300 border-dashed border-slate-200"} rounded-xl shadow-sm transition-colors relative flex-1`}>
            {status === "uploading" && (
                <div className="absolute inset-0 bg-white/80 rounded-xl flex flex-col items-center justify-center z-10">
                    <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-4" />
                    <p className="text-sm font-medium text-slate-700">Uploading your document...</p>
                </div>
            )}

            {status === "success" && (
                <div className="absolute inset-0 bg-emerald-50 rounded-xl flex flex-col items-center justify-center z-10 border border-emerald-200">
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-4" />
                    <h4 className="font-semibold text-emerald-900 text-sm mb-1">Upload Complete</h4>
                    <p className="text-xs text-emerald-700 mb-6">Your document has been securely stored.</p>
                    <Button variant="outline" size="sm" onClick={removeFile} className="bg-white border-emerald-200 text-emerald-700 hover:bg-emerald-100">
                        Upload Another
                    </Button>
                </div>
            )}

            <CardContent
                className="flex flex-col items-center justify-center py-10 text-center h-full min-h-[250px]"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                />

                {!file ? (
                    <>
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-colors ${isDragging ? "bg-blue-100 text-blue-600" : "bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600"
                            }`}>
                            <UploadCloud className="w-6 h-6" />
                        </div>
                        <h4 className="font-semibold text-slate-900 text-sm mb-1">Secure Document Upload</h4>
                        <p className="text-xs text-slate-500 max-w-[200px] leading-relaxed mb-5">Drag & drop your scanned documents here or click to browse.</p>
                        <Button
                            variant="outline"
                            size="sm"
                            className="bg-white shadow-sm border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            Select File
                        </Button>
                    </>
                ) : (
                    <div className="w-full max-w-sm">
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center justify-between mb-6">
                            <div className="flex items-center space-x-3 overflow-hidden">
                                <FileIcon className="w-8 h-8 text-blue-500 flex-shrink-0" />
                                <div className="text-left overflow-hidden">
                                    <p className="text-sm font-medium text-slate-900 truncate">{file.name}</p>
                                    <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                            </div>
                            <button onClick={removeFile} className="text-slate-400 hover:text-slate-600 p-1">
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {status === "error" && (
                            <div className="flex items-center justify-center text-red-600 text-sm mb-4">
                                <AlertCircle className="w-4 h-4 mr-2" />
                                {errorMessage}
                            </div>
                        )}

                        <div className="flex gap-3 justify-center">
                            <Button
                                variant="outline"
                                onClick={removeFile}
                                className="text-slate-600"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleUpload}
                                className="bg-blue-600 hover:bg-blue-700 text-white"
                            >
                                Submit Document
                            </Button>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
