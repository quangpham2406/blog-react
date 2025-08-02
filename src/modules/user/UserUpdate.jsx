import { useNavigate, useSearchParams } from "react-router-dom";
import DashboardHeading from "../dashboard/DashboardHeading";
import { useForm } from "react-hook-form";
import { Field, FieldCheckboxes } from "../../components/field";
import { Label } from "../../components/label";
import { Input, InputPasswordToggle, Textarea } from "../../components/input";
import { Radio } from "../../components/checkbox";
import { statusUser, userRole } from "../../utils/constants";
import { Button } from "../../components/button";
import ImageUpload from "../../components/image/ImageUpload";
import { useEffect, useState } from "react";
import { doc, getDoc, Timestamp, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/firebase-config";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import slugify from "slugify";
import { toast } from "react-toastify";
import useFirebaseImage from "../../hooks/useFirebaseImage";

const schema = Yup.object({
  fullname: Yup.string().required("Please enter your fullname"),
  email: Yup.string()
    .required("Please enter your email")
    .email("Must be a valid your email"),
  password: Yup.string()
    .required("Please enter your password")
    .min(8, "Your password must be at least 8 characters or greater")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Your password must have at least 1 uppercase, 1 lowercase, 1 special character"
    ),
}).required();
const UserUpdate = () => {
  const [param] = useSearchParams();
  const userId = param.get("id");
  const [isUserInfo, setIsUserInfo] = useState(false);
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    watch,
    formState: { isValid, isSubmitting },
    reset,
    setValue,
    getValues,
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });
  const watchRole = watch("role");
  const watchStatus = watch("status");
  const {
    progress,
    image,
    nodeRef,
    handleSelectImage,
    handleDeleteImage,
    setImage,
    handleResetImage,
  } = useFirebaseImage({
    setValue,
    getValues,
    cb: deleteAvatar,
    folderName: "avatar",
  });
  const handleUpdateUser = async (values) => {
    if (!isValid) return;
    try {
      await updateDoc(doc(db, "users", userId), {
        fullname: values.fullname.trim(),
        username: slugify(values.username || values.fullname, {
          lower: true,
          replacement: "",
          trim: true,
        }),
        description: values.description,
        avatar: image,
        image_name: values.image_name,
        status: Number(values.status),
        role: Number(values.role),
        updatedAt: Timestamp.fromDate(new Date()),
      });
      await handleResetImage();
      navigate("/manage/user");
      toast.success("Update user successfully!", {
        hideProgressBar: true,
        pauseOnHover: false,
        autoClose: 1500,
      });
    } catch (error) {
      toast.error("Update user failed!", {
        hideProgressBar: true,
        pauseOnHover: false,
        autoClose: 1500,
      });
      console.error(error);
    }
  };
  async function deleteAvatar() {
    const singleRef = doc(db, "users", userId);
    await updateDoc(singleRef, {
      avatar: "",
      image_name: "",
    }).then(() => setValue("avatar", ""));
  }
  useEffect(() => {
    async function getUserCategory() {
      if (!userId) return;
      const singleRef = doc(db, "users", userId);
      await getDoc(singleRef).then((doc) => {
        if (!doc.data()) return;
        setIsUserInfo(true);
        setImage(doc.data().avatar);
        reset(doc.data());
      });
    }
    getUserCategory();
  }, [reset, setImage, userId]);
  if (!isUserInfo || !userId) return;
  return (
    <div>
      <DashboardHeading
        title="Update user"
        desc={`Update user id: ${param.get("id")}`}
      ></DashboardHeading>
      <form onSubmit={handleSubmit(handleUpdateUser)} autoComplete="off">
        <div className="mb-[2.6rem] flex justify-center">
          <ImageUpload
            className="!size-[20rem] rounded-full"
            name="image"
            onChange={handleSelectImage}
            progress={progress}
            image={image}
            handleDeleteImage={handleDeleteImage}
            ref={nodeRef}
          />
        </div>
        <div className="form-layout">
          <Field>
            <Label>Fullname</Label>
            <Input
              name="fullname"
              placeholder="Enter your fullname"
              control={control}
            ></Input>
          </Field>
          <Field>
            <Label>Username</Label>
            <Input
              name="username"
              placeholder="Enter your username"
              control={control}
            ></Input>
          </Field>
        </div>
        <div className="form-layout">
          <Field>
            <Label>Email</Label>
            <Input
              disabled={true}
              name="email"
              placeholder="Enter your email"
              control={control}
              type="email"
            ></Input>
          </Field>
          <Field>
            <Label>Password</Label>
            <InputPasswordToggle
              disabled={true}
              name="password"
              placeholder="Enter your password"
              control={control}
            ></InputPasswordToggle>
          </Field>
        </div>
        <div className="form-layout">
          <Field>
            <Label>Description</Label>
            <Textarea
              name="description"
              placeholder="Enter your description"
              control={control}
              maxLength={250}
            ></Textarea>
          </Field>
          <div>
            <Field>
              <Label>Status</Label>
              <FieldCheckboxes>
                <Radio
                  name="status"
                  id="active"
                  control={control}
                  checked={Number(watchStatus) === statusUser.ACTIVE}
                  value={statusUser.ACTIVE}
                >
                  Active
                </Radio>
                <Radio
                  name="status"
                  id="pending"
                  control={control}
                  checked={Number(watchStatus) === statusUser.PENDING}
                  value={statusUser.PENDING}
                >
                  Pending
                </Radio>
                <Radio
                  name="status"
                  id="banned"
                  control={control}
                  checked={Number(watchStatus) === statusUser.BAN}
                  value={statusUser.BAN}
                >
                  Banned
                </Radio>
              </FieldCheckboxes>
            </Field>
            <Field>
              <Label>Role</Label>
              <FieldCheckboxes>
                <Radio
                  name="role"
                  id="admin"
                  control={control}
                  checked={Number(watchRole) === userRole.ADMIN}
                  value={userRole.ADMIN}
                >
                  Admin
                </Radio>
                <Radio
                  name="role"
                  id="moderator"
                  control={control}
                  checked={Number(watchRole) === userRole.MOD}
                  value={userRole.MOD}
                >
                  Moderator
                </Radio>
                <Radio
                  name="role"
                  id="user"
                  control={control}
                  checked={Number(watchRole) === userRole.USER}
                  value={userRole.USER}
                >
                  User
                </Radio>
              </FieldCheckboxes>
            </Field>
          </div>
        </div>
        <div className="form-layout">
          <Field></Field>
        </div>
        <Button
          type="submit"
          width={"20%"}
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          Update user
        </Button>
      </form>
    </div>
  );
};

export default UserUpdate;
