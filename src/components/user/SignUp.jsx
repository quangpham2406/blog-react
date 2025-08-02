import { Button } from "../button";
import { Input, InputPasswordToggle } from "../input";
import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";

import * as Yup from "yup";
import { useEffect } from "react";
import { auth, authSchemes, db } from "../../firebase/firebase-config";
import { doc, setDoc } from "firebase/firestore";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useNavigate } from "react-router-dom";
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

const SignUp = () => {
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(schema),
  });

  const handlerSignUp = async (values) => {
    if (!isValid) return;
    const cred = await createUserWithEmailAndPassword(
      auth,
      values.email,
      values.password
    ).catch(() =>
      toast.error("Email was available.", {
        hideProgressBar: true,
        pauseOnHover: false,
        autoClose: 3000,
      })
    );
    await updateProfile(auth.currentUser, {
      displayName: values.fullname,
    })
      .then(() =>
        reset({
          displayName: "",
          password: "",
          email: "",
        })
      )
      .then(() => {
        navigate("/");
        toast.success("Sign Up Successful.", {
          hideProgressBar: true,
          pauseOnHover: false,
          autoClose: 1500,
        });
      });
    const userRef = doc(db, "users", cred.user.uid);
    await setDoc(userRef, {
      ...authSchemes,
      username: slugify(values.fullname, {
        lower: true,
        trim: true,
        replacement: "",
      }),
      ...values,
    });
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
    document.title = "Register Page";
  }, []);
  return (
    <>
      <form
        autoComplete="off"
        className="form-signup"
        onSubmit={handleSubmit(handlerSignUp)}
      >
        <h1 className="heading">Create Account</h1>
        <Input
          control={control}
          type="text"
          name="fullname"
          placeholder="Name"
        />
        <Input
          control={control}
          type="email"
          name="email"
          placeholder="Email Address"
        />
        <InputPasswordToggle
          control={control}
          name="password"
          placeholder="Password"
        />

        <Button
          type="submit"
          buttonType="linearBlueToGreen"
          width="18rem"
          disabled={isSubmitting}
          isLoading={isSubmitting}
        >
          Sign Up
        </Button>
      </form>
    </>
  );
};

export default SignUp;
