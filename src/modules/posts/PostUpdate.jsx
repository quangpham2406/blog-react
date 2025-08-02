import { useNavigate, useSearchParams } from "react-router-dom";
import DashboardHeading from "../dashboard/DashboardHeading";
import { Button } from "../../components/button";
import { Field } from "../../components/field";
import { Label } from "../../components/label";
import { Input } from "../../components/input";
import { Dropdown } from "../../components/dropdown";
import ImageUpload from "../../components/image/ImageUpload";
import { Radio } from "../../components/checkbox";
import { statusPost } from "../../utils/constants";
import { Toggle } from "../../components/toggle";
import { useForm } from "react-hook-form";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../../firebase/firebase-config";
import useFirebaseImage from "../../hooks/useFirebaseImage";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import slugify from "slugify";
import { imgbbAPI } from "../../config/config";
import ReactQuill, { Quill } from "react-quill";
import "react-quill/dist/quill.snow.css";
import ImageUploader from "quill-image-uploader";
import "quill-image-uploader/dist/quill.imageUploader.min.css";
import axios from "axios";

const schema = Yup.object({
  title: Yup.string().required("Please enter title of the post."),
  categories: Yup.array(Yup.object())
    .min(1, "Please select category.")
    .required("Please select category."),
  image_name: Yup.string().required("Please select a image."),
  image_url: Yup.string().required("Image is loading!"),
}).required();
Quill.register("modules/imageUploader", ImageUploader);

const PostUpdate = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    getValues,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "all",
    defaultValues: {
      status: 1,
      hot: false,
      categories: [],
      image_name: "",
      image_url: "",
    },
  });
  const watchStatus = watch("status");
  const watchHot = watch("hot");
  const [label, setLabel] = useState("");
  const [categories, setCategories] = useState([]);
  const [categorySelected, setCategorySelected] = useState([]);
  const {
    setImage,
    progress,
    image,
    nodeRef,
    handleSelectImage,
    handleDeleteImage,
    handleResetImage,
  } = useFirebaseImage({ setValue, getValues, cb: deleteImage });
  const navigate = useNavigate();
  const [content, setContent] = useState("");
  const reactQuillRef = useRef(null);
  useEffect(() => {
    if (!id) return;
    async function fetch() {
      await getDoc(doc(db, "posts", id))
        .then((singleRef) => {
          setContent(singleRef.data()?.content || "");
          reset({
            ...singleRef.data(),
          });
          return singleRef.data();
        })
        .then((post) => {
          if (!post) return;
          setCategorySelected(post.categories);
          setLabel(post.categories[post.categories.length - 1].name);
          setImage(post.image_url);
        });

      const queryCategory = query(
        collection(db, "categories"),
        where("status", "==", statusPost.APPROVED),
        orderBy("name")
      );
      onSnapshot(queryCategory, (snapshot) => {
        let array = [];
        snapshot.forEach((category) =>
          array.push({ id: category.id, ...category.data() })
        );
        setCategories(array);
      });
    }
    fetch();
  }, [id, reset, setImage]);
  async function deleteImage() {
    const singleRef = doc(db, "posts", id);
    await updateDoc(singleRef, {
      image_url: "",
      image_name: "",
    }).then(() => setValue("image_url", ""));
  }
  const updatePostHandler = async (values) => {
    try {
      const singleDoc = doc(db, "posts", id);
      const cloneValues = {
        ...values,
        slug: slugify(values.slug || values.title, {
          remove: /[^\w -]/g,
          lower: true,
          trim: true,
        }),
        content: content,
        image_url: image,
        updatedAt: Timestamp.fromDate(new Date()),
      };

      await updateDoc(singleDoc, {
        ...cloneValues,
      }).then(() => {
        toast.success("Update post successfully!", {
          hideProgressBar: true,
          pauseOnHover: false,
          autoClose: 1500,
        });
        reset({
          title: "",
          slug: "",
          image_name: "",
          image_url: "",
          categories: [],
          status: 1,
          hot: false,
        });
        setCategorySelected([]);
        setLabel("");
        handleResetImage();
      });
      return navigate("/manage/posts");
    } catch (error) {
      console.error(error);
      toast.error("Update post error!", {
        hideProgressBar: true,
        pauseOnHover: false,
        autoClose: 1500,
      });
    }
  };
  useEffect(() => {
    const arrayErrors = Object.values(errors) || [];
    if (arrayErrors.length > 0) {
      toast.error(`${arrayErrors[0]?.message}`, {
        hideProgressBar: true,
        pauseOnHover: false,
        autoClose: 1500,
      });
    }
  }, [errors]);
  useEffect(() => {
    if (image?.length > 0) {
      setValue("image_url", image);
    }
  }, [image, setValue]);

  const modules = useMemo(
    () => ({
      toolbar: [
        [{ header: [1, 2, 3, false] }],
        [{ header: 1 }, { header: 2 }],
        ["bold", "italic", "underline", "strike"],
        [
          { list: "ordered" },
          { list: "bullet" },
          { indent: "-1" },
          { indent: "+1" },
        ],
        [
          { align: "" },
          { align: "center" },
          { align: "right" },
          { align: "justify" },
        ],
        ["link", "image"],
        ["blockquote"],
      ],

      imageUploader: {
        upload: async (file) => {
          const formData = new FormData();
          formData.append("image", file);
          const response = axios({
            method: "POST",
            url: imgbbAPI,
            data: formData,
            headers: { "content-type": "multipart/form-data" },
          });
          return await response
            .then((result) => {
              return result.data.data.url;
            })
            .catch((error) => {
              console.error("Error:", error);
            });
        },
      },
    }),
    []
  );
  const formats = useMemo(
    () => [
      "header",
      "bold",
      "italic",
      "underline",
      "strike",
      "list",
      "indent",
      "link",
      "image",
      "blockquote",
      "imageBlot",
      "align",
    ],
    []
  );

  if (!id) return;
  return (
    <>
      <DashboardHeading title="Update post" desc={`Update post id: ${id}`} />
      <form onSubmit={handleSubmit(updatePostHandler)} autoComplete="off">
        <div className="grid grid-cols-2 mb-10 gap-x-16">
          <Field>
            <Label htmlFor="title">Title</Label>
            <Input
              type="text"
              name="title"
              control={control}
              placeholder={"Enter your title"}
            ></Input>
          </Field>

          <Field>
            <Label htmlFor="slug">Slug</Label>
            <Input
              type="text"
              name="slug"
              control={control}
              placeholder={"Enter your slug"}
            ></Input>
          </Field>
          <Field>
            <Label>Category</Label>
            <Dropdown
              label={label}
              setLabel={setLabel}
              setValue={setValue}
              setCategorySelected={setCategorySelected}
            >
              <Dropdown.Select placeholder={"enter a category"} />
              <Dropdown.List>
                {categories.length > 0 &&
                  categories.map((item) => (
                    <Dropdown.Option key={item.id} data={item}>
                      {item.name}
                    </Dropdown.Option>
                  ))}
              </Dropdown.List>
              {categorySelected?.map((item) => (
                <Dropdown.IconCheck key={item.id} data={item} />
              ))}
            </Dropdown>
          </Field>
          <Field>
            <Label>Image</Label>
            <ImageUpload
              name={"image"}
              onChange={handleSelectImage}
              progress={progress}
              image={image}
              handleDeleteImage={handleDeleteImage}
              ref={nodeRef}
            ></ImageUpload>
          </Field>
          <Field className="col-span-2">
            <Label>Content</Label>
            <div className="w-full mb-[2.6rem] entry-content">
              <ReactQuill
                theme="snow"
                modules={modules}
                ref={reactQuillRef}
                formats={formats}
                value={content}
                onChange={setContent}
              />
            </div>
          </Field>
          <Field>
            <Label>Status</Label>
            <div className="flex items-center gap-x-7">
              <Radio
                name={"status"}
                id={"approved"}
                value={statusPost.APPROVED}
                control={control}
                checked={Number(watchStatus) === statusPost.APPROVED}
              >
                Approved
              </Radio>
              <Radio
                name={"status"}
                id={"pending"}
                value={statusPost.PENDING}
                checked={Number(watchStatus) == statusPost.PENDING}
                control={control}
              >
                Pending
              </Radio>
              <Radio
                name={"status"}
                id={"rejected"}
                value={statusPost.REJECTED}
                checked={Number(watchStatus) == statusPost.REJECTED}
                control={control}
              >
                Rejected
              </Radio>
            </div>
          </Field>
          <Field>
            <Label htmlFor="feature" className={"mt-7"}>
              Feature post
            </Label>
            <Toggle
              on={watchHot === true}
              onClick={() => setValue("hot", !watchHot)}
              name="feature"
            ></Toggle>
          </Field>
        </div>

        <Button
          type="submit"
          width={"25%"}
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          Update post
        </Button>
      </form>
    </>
  );
};

export default PostUpdate;
