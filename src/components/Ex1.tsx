import axios from "axios";
import type React from "react"
import { useState } from "react"

function Ex1() {
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string>("");
    const [isUploading, setIsUploading] = useState<boolean>(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    }

    const handleUpload = async () => {
        if (!file) {
            alert("Vui lòng chọn file");
            return;
        }

        const formData = new FormData();
            formData.append("file", file)
            formData.append("upload_preset", "ex1_upload")

        try {

            setIsUploading(true);

            const res = await axios.post("https://api.cloudinary.com/v1_1/dafii2ihs/image/upload", formData);
            console.log(res);

            if (res.status === 200) {
                setImageUrl(res.data.secure_url);
            }
            
        } catch (error) {
            console.log("Error", error);
            
        }finally {
            setIsUploading(false);
        }
    }

    return (
        <div>
            {
                isUploading && <div className="loader">Đang tải...</div>
            }
            <h3>Ảnh vừa upload</h3>
            <img src={imageUrl} alt="" width={200} height={200}/>
            <input type="file" onChange={handleChange}/>
            <button onClick={handleUpload}>Upload</button>
        </div>        
    )
}

export default Ex1
