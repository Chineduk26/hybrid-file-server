import { useEffect, useState } from "react";
import api from "./service/api";

export default function App() {

  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  const fetchFiles = async () => {

    try {

      const res = await api.get("/files");

      setFiles(res.data);

    } catch (error) {

      console.error(error);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleUpload = async () => {

    if (!selectedFile) return;

    const formData = new FormData();

    formData.append("file", selectedFile);

    try {

      await api.post(
        "/files/upload",
        formData
      );

      setSelectedFile(null);

      fetchFiles();

    } catch (error) {

      console.error(error);
    }
  };

  const handleDelete = async (id) => {

    try {

      await api.delete(`/files/${id}`);

      fetchFiles();

    } catch (error) {

      console.error(error);
    }
  };

  return (

    <div className="min-h-screen bg-gray-950 text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        Hybrid File Server
      </h1>

      <div className="bg-gray-900 p-6 rounded-xl mb-8">

        <input
          type="file"
          onChange={(e) =>
            setSelectedFile(e.target.files[0])
          }
          className="mb-4"
        />

        <br />

        <button
          onClick={handleUpload}
          className="bg-blue-600 px-6 py-2 rounded-lg"
        >
          Upload
        </button>

      </div>

      <div className="grid md:grid-cols-3 gap-6">

        {files.map((file) => (

          <div
            key={file.id}
            className="bg-gray-900 p-4 rounded-xl"
          >

            <h2 className="font-bold mb-2 break-all">
              {file.originalName}
            </h2>

            <p className="text-sm text-gray-400 mb-2">
              {file.mimeType}
            </p>

            <p className="text-sm text-gray-400 mb-4">
              {(file.size / 1024).toFixed(2)} KB
            </p>

            <div className="flex gap-3">

              <a
                href={`http://localhost:5000/api/files/download/${file.id}`}
                className="bg-green-600 px-4 py-2 rounded-lg"
              >
                Download
              </a>

              <button
                onClick={() =>
                  handleDelete(file.id)
                }
                className="bg-red-600 px-4 py-2 rounded-lg"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}