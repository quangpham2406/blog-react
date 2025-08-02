import { Button } from "../button";
import { Input, InputPasswordToggle } from "../input";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { NavLink, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebase-config";

const schema = Yup.object({
  email: Yup.string()
    .email("Must be a valid your email")
    .required("Please enter your email"),
  password: Yup.string().required("Please enter your password"),
}).required();

const SignIn = () => {
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
  } = useForm({ mode: "all", resolver: yupResolver(schema) });
  const handlerSignIn = async (values) => {
    if (!isValid) return;
    await signInWithEmailAndPassword(auth, values.email, values.password)
      .then(() =>
        reset({
          email: "",
          password: "",
        })
      )
      .then(() => {
        navigate("/");
        toast.success("Sign In Successful.", {
          hideProgressBar: true,
          pauseOnHover: false,
          autoClose: 1500,
        });
      })
      .catch(() =>
        toast.error("Password or Email is wrong.", {
          position: "top-left",
          pauseOnHover: false,
          autoClose: 3000,
          hideProgressBar: true,
        })
      );
  };
  useEffect(() => {
    const arrErrors = Object.values(errors);
    if (arrErrors.length > 0) {
      toast.error(arrErrors[0]?.message, {
        position: "top-left",
        pauseOnHover: false,
        autoClose: 1500,
        hideProgressBar: true,
      });
    }
  }, [errors]);

  useEffect(() => {
    document.title = "Login Page";
  }, []);
  return (
    <>
      <form
        autoComplete="off"
        className="form-signin"
        onSubmit={handleSubmit(handlerSignIn)}
      >
        <h1>Sign In</h1>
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
        <div
          style={{
            textAlign: "right",
            paddingRight: "1rem",
            marginBottom: "2rem",
          }}
        >
          <NavLink>Forgot password?</NavLink>
        </div>
        <Button
          type="submit"
          buttonType="linearBlueToGreen"
          disabled={isSubmitting}
          isLoading={isSubmitting}
          width="18rem"
        >
          Sign In
        </Button>
      </form>
    </>
  );
};

export default SignIn;
