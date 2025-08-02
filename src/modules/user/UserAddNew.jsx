import { useForm } from "react-hook-form";
import DashboardHeading from "../dashboard/DashboardHeading";
import { Field, FieldCheckboxes } from "../../components/field";
import { Label } from "../../components/label";
import { Radio } from "../../components/checkbox";
import { Button } from "../../components/button";
import { Input, InputPasswordToggle, Textarea } from "../../components/input";
import ImageUpload from "../../components/image/ImageUpload";
import useFirebaseImage from "../../hooks/useFirebaseImage";
import { statusUser, userRole } from "../../utils/constants";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase/firebase-config";
import { doc, setDoc, Timestamp } from "firebase/firestore";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect } from "react";
import { toast } from "react-toastify";
import slugify from "slugify";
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
const UserAddNew = () => {
  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    watch,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
    defaultValues: {
      status: statusUser.ACTIVE,
      role: userRole.USER,
    },
  });
  const watchStatus = watch("status");
  const watchRole = watch("role");
  const {
    progress,
    image,
    nodeRef,
    handleSelectImage,
    handleDeleteImage,
    handleResetImage,
  } = useFirebaseImage({ setValue, getValues });

  const handleCreateUser = async (values) => {
    if (!isValid) return;
    try {
      const cred = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );
      await setDoc(doc(db, "users", cred.user.uid), {
        ...values,
        avatar: image,
        username: slugify(values.username || values.fullname, {
          lower: true,
          replacement: "",
          trim: true,
        }),
        status: Number(values.status),
        role: Number(values.role),
        createdAt: Timestamp.fromDate(new Date()),
      });
      await handleResetImage();
      reset({
        fullname: "",
        username: "",
        email: "",
        password: "",
        status: statusUser.ACTIVE,
        role: userRole.USER,
      });
      toast.success(
        `Create new user with email: ${values.email} successfully!`,
        {
          hideProgressBar: true,
          pauseOnHover: false,
          autoClose: 1500,
        }
      );
    } catch (error) {
      toast.error("Create new user is error", {
        pauseOnHover: false,
        autoClose: 2000,
        hideProgressBar: true,
      });
      console.error(error.message);
    }
  };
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
    document.title = "Monkey Blogging - Add new user";
  }, []);
  return (
    <div>
      <DashboardHeading
        title="New user"
        desc="Add new user to system"
      ></DashboardHeading>
      <form onSubmit={handleSubmit(handleCreateUser)} autoComplete="off">
        <div className="mb-[2.6rem] flex justify-center">
          <ImageUpload
            className="!size-[20rem] rounded-full"
            name={"image"}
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
              name="email"
              placeholder="Enter your email"
              control={control}
              type="email"
            ></Input>
          </Field>
          <Field>
            <Label>Password</Label>
            <InputPasswordToggle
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
          <div className="form-layout">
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
        <Button
          type="submit"
          width={"25%"}
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          Add new user
        </Button>
      </form>
    </div>
  );
};

export default UserAddNew;
