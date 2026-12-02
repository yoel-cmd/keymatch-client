import { useEffect, useState } from 'react';

function ImageUploader({ files, onFilesChange, onError }) {
  const [previews, setPreviews] = useState([]);

  useEffect(() => {
    const imagePreviews = files.map((file) => ({
      file: file,
      url: URL.createObjectURL(file)
    }));
    setPreviews(imagePreviews);
    return () => {
      imagePreviews.forEach((preview) => URL.revokeObjectURL(preview.url));
    };
  }, [files]);

  function handleChange(event) {
    const selectedFiles = Array.from(event.target.files || []);
    for (let i = 0; i < selectedFiles.length; i++) {
      if (!['image/jpeg', 'image/png'].includes(selectedFiles[i].type)) {
        onError('אפשר להעלות רק תמונה מסוג JPG או PNG');
        event.target.value = '';
        return;
      }
      if (selectedFiles[i].size > 5 * 1024 * 1024) {
        onError('הקובץ גדול מדי (עד 5MB)');
        event.target.value = '';
        return;
      }
    }
    onError('');
    onFilesChange(files.concat(selectedFiles));
    event.target.value = '';
  }

  function removeFile(fileToRemove) {
    onFilesChange(files.filter((file) => file !== fileToRemove));
  }

  return (
    <div className="image-uploader">
      <label>
        תמונות לדירה
        <input type="file" accept="image/jpeg,image/png" multiple onChange={handleChange} />
      </label>
      <div className="image-previews">
        {previews.map((preview) => (
          <div className="image-preview" key={preview.url}>
            <img src={preview.url} alt={preview.file.name} />
            <button type="button" onClick={() => removeFile(preview.file)}>הסרת תמונה</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImageUploader;
