import axios from "axios";
import { useState } from "react";

function Ex2() {
  const [files, setFiles] = useState<FileList | null>(null);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (e.target.files) {
      setFiles(e.target.files);
    }
  };

  const handleUpload = async () => {
    if (!files || files.length === 0) {
      alert("Vui lòng chọn ít nhất 1 file");
      return;
    }

    setIsUploading(true);
    const uploadedUrls: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const formData = new FormData();
        formData.append("file", files[i]);
        formData.append("upload_preset", "ex1_upload");

        const res = await axios.post(
          "https://api.cloudinary.com/v1_1/dafii2ihs/image/upload",
          formData
        );

        uploadedUrls.push(res.data.secure_url);
      }

      setImageUrls(uploadedUrls);
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div>
      {isUploading && <div className="loader">Đang tải...</div>}
      <h3>Ảnh vừa upload</h3>
      <div>
        {imageUrls.map((url, idx) => (
          <img key={idx} src={url} alt="" width={150} height={150} />
        ))}
      </div>

      <input type="file" onChange={handleChange} multiple />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default Ex2;
