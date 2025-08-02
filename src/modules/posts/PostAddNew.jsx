import { useForm } from "react-hook-form";
import { Input } from "../../components/input";
import { Field } from "../../components/field";
import { Label } from "../../components/label";
import { Radio } from "../../components/checkbox/";
import { Dropdown } from "../../components/dropdown";
import { Button } from "../../components/button";
import { statusPost } from "../../utils/constants";
import { Toggle } from "../../components/toggle";
import slugify from "slugify";
import ImageUpload from "../../components/image/ImageUpload";
import useFirebaseImage from "../../hooks/useFirebaseImage";
import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { db } from "../../firebase/firebase-config";
import { useAuth } from "../../contexts/auth-context";
import { toast } from "react-toastify";
import DashboardHeading from "../dashboard/DashboardHeading";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = Yup.object({
  title: Yup.string().required("Please enter title of the post"),
  categories: Yup.array(Yup.object())
    .min(1, "Please select category")
    .required("Please select category"),
  image_name: Yup.string().required("Please select image"),
  image_url: Yup.string().required("Image is loading!"),
}).required();
const PostAddNew = () => {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
    getValues,
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    mode: "all",
    defaultValues: {
      status: 1,
      image_name: "",
      image_url: "",
      categories: [],
      hot: false,
    },
  });

  const watchStatus = watch("status");
  const watchHot = watch("hot");
  const { userInfo } = useAuth();
  const {
    progress,
    image,
    nodeRef,
    handleSelectImage,
    handleDeleteImage,
    handleResetImage,
  } = useFirebaseImage({ setValue, getValues, cb: deleteImage });

  const [label, setLabel] = useState("");
  const [categories, setCategories] = useState([]);
  const [categorySelected, setCategorySelected] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const addPostHandler = async (values) => {
    setIsLoading(true);
    return await new Promise((resolve) =>
      setTimeout(() => resolve(values), 1000)
    )
      .then((values) => {
        const clonedValues = { ...values };
        clonedValues.status = Number(values.status);
        clonedValues.slug = slugify(values.slug || values.title, {
          remove: /[^\w -]/g,
          lower: true,
          trim: true,
        });
        clonedValues.user = {
          uid: userInfo.uid,
          fullname: userInfo.fullname,
          avatar: userInfo.avatar,
        };
        addDoc(collection(db, "posts"), {
          ...clonedValues,
          createdAt: serverTimestamp(),
        });
        return clonedValues;
      })
      .then(() => {
        toast.success("Create new post successfully!", {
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
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };
  async function deleteImage() {
    setValue("image_url", "");
  }
  useEffect(() => {
    async function getData() {
      document.title = "Monkey Blogging - Add new post";
      const colRef = collection(db, "categories");
      const q = query(colRef, where("status", "==", 1), orderBy("name"));
      const querySnapshot = await getDocs(q);
      let result = [];
      querySnapshot.forEach((doc) => {
        result.push({ id: doc.id, ...doc.data() });
      });
      setCategories(result);
    }
    getData();
  }, []);
  useEffect(() => {
    const arrErrors = Object.values(errors) || [];
    if (arrErrors.length > 0) {
      toast.error(arrErrors[0]?.message, {
        pauseOnHover: false,
        autoClose: 2000,
        hideProgressBar: true,
      });
    }
  }, [errors]);
  useEffect(() => {
    if (image?.length > 0) {
      setValue("image_url", image);
    }
  }, [image, setValue]);
  return (
    <>
      <DashboardHeading title="Add new post"></DashboardHeading>
      <form onSubmit={handleSubmit(addPostHandler)} autoComplete="off">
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
            <Label htmlFor="feature" className={"mt-7"}>
              Feature post
            </Label>
            <Toggle
              on={
                Number(watchStatus) == statusPost.APPROVED
                  ? watchHot === true
                  : false
              }
              onClick={() => {
                if (Number(watchStatus) == statusPost.APPROVED)
                  return setValue("hot", !watchHot);
              }}
              name="feature"
            ></Toggle>
          </Field>
          {/* <Field>
            <Label htmlFor="author">Author</Label>
            <Input
              type="text"
              name="author"
              control={control}
              placeholder={"Find the author"}
            ></Input>
          </Field> */}
        </div>
        <Button
          type="submit"
          width={"25%"}
          isLoading={isLoading}
          disabled={isLoading}
        >
          Add post
        </Button>
      </form>
    </>
  );
};

export default PostAddNew;
