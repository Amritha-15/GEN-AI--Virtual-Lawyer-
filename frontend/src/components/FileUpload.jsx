import React, { useState } from "react";
import axios from "axios";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [fileId, setFileId] = useState("");
  const [status, setStatus] = useState("");

  const uploadFile = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);      // MUST be "file"
    formData.append("user_id", "demo"); // optional but safe

    try {
      const res = await axios.post(
        "http://localhost:5000/api/lawyer/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setFileId(res.data.file_id);
      setStatus("Upload successful");
    } catch (err) {
      console.error(err);
      setStatus("Upload failed");
    }
  };

  return (
    <div>
      <h2>Upload Legal Document</h2>

      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <br /><br />

      <button onClick={uploadFile}>Upload</button>

      <p>{status}</p>

      {fileId && (
        <p>
          <b>File ID:</b> {fileId}
        </p>
      )}
    </div>
  );
};

export default FileUpload;
