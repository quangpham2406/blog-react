import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytesResumable,
} from "firebase/storage";

import { useRef, useState } from "react";
import { storage } from "../firebase/firebase-config";

export default function useFirebaseImage({
  setValue,
  getValues,
  cb = null,
  folderName = "post",
}) {
  const [progress, setProgress] = useState(0);
  const [image, setImage] = useState("");
  const nodeRef = useRef(null);
  if (!setValue || !getValues) return;

  const handleUploadImage = (file) => {
    const storageRef = ref(storage, `images/${folderName}/` + file.name);
    const uploadTask = uploadBytesResumable(storageRef, file);
    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progressPersent =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(progressPersent);
        switch (snapshot.state) {
          case "paused":
            console.log("Upload is paused");
            break;
          case "running":
            console.log("Upload is running");
            break;
          default:
            console.log("Nothing at all");
            break;
        }
      },
      (error) => {
        console.error(error);
        setImage("");
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          console.log("🚀 ~ getDownloadURL ~ downloadURL:", downloadURL);
          setImage(downloadURL);
        });
      }
    );
  };
  const handleSelectImage = (e) => {
    const file = e.target.files[0];
    if (!file) return null;
    setValue("image_name", file.name);
    handleUploadImage(file);
    // const reader = new FileReader();
    // reader.readAsDataURL(file);
    // reader.onload = (evt) => {
    //   setImage(evt.target.result);
    // };
  };

  const handleDeleteImage = () => {
    if (getValues("image_name").length <= 0) return;
    console.log("run");
    const imageRef = ref(
      storage,
      `images/${folderName}/${getValues("image_name")}`
    );
    deleteObject(imageRef)
      .then(() => {
        // File deleted successfull
        console.log("File deleted successfully.");
        setImage("");
        setProgress(0);
        setValue("image_name", "");
        nodeRef.current && (nodeRef.current.value = "");
        cb && cb();
      })
      .catch((error) => {
        console.error(error);
        setImage("");
        setProgress(0);
        setValue("image_name", "");
        nodeRef.current && (nodeRef.current.value = "");
        cb && cb();
      });
  };
  const handleResetImage = () => {
    setImage("");
    setProgress(0);
    nodeRef.current && (nodeRef.current.value = "");
  };
  return {
    setImage,
    progress,
    image,
    nodeRef,
    handleSelectImage,
    handleDeleteImage,
    handleResetImage,
  };
}
