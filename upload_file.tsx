import React, { useState } from 'react';

export const IncorrectUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0] ?? null;
    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) {
      console.error('No file selected');
      return;
    }

    const formData = new FormData();
    formData.append('file', file, file.name);

    setIsUploading(true);
    try {
      const response = await fetch('https://example.com', {
        method: 'POST',
        // Note: do NOT set 'Content-Type' manually — the browser will set
        // the correct multipart/form-data header with the required boundary.
        body: formData,
      });

      if (!response.ok) {
        console.error(`Upload failed: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error('Error uploading file:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={!file || isUploading}>
        {isUploading ? 'Uploading...' : 'Upload'}
      </button>
    </div>
  );
};
