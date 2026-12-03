
import React, { useState } from "react";
import InputField from "../shared/InputField";
import { AiOutlineEye, AiOutlineLogin } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import Spinners from "../shared/Spinners";
import {
  authenticateLoginUser,
  authenticateGoogleLoginUser,
} from "../../store/actions";
import toast from "react-hot-toast";
import { GoogleLogin } from "@react-oauth/google";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loader, setLoader] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(
    () => Boolean(localStorage.getItem("rememberedUsername")),
  );

  const togglePassword = () => setShowPassword(!showPassword);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      username: localStorage.getItem("rememberedUsername") || "",
    },
  });

  const loginHandler = async (data) => {
    if (rememberMe) {
      localStorage.setItem("rememberedUsername", data.username);
    } else {
      localStorage.removeItem("rememberedUsername");
    }
    dispatch(authenticateLoginUser(data, toast, reset, navigate, setLoader));
  };


  return (
    <div className="min-h-[calc(100vh-80px)] flex justify-center items-center text-gray-900 bg-gray-50/50 font-bodyFont py-12 px-6 sm:px-12">
      <form
        onSubmit={handleSubmit(loginHandler)}
        autoComplete="on"
        className="w-full max-w-[440px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100/80 py-10 px-8 sm:px-10 rounded-[32px] bg-white"
      >
        {/* HEADER */}
        <div className="flex flex-col space-y-1 mb-6">
          <h1 className="text-[#111] text-4xl md:text-5xl font-bold tracking-tight">
            Welcome !
          </h1>
          <h2 className="text-[#111] text-2xl md:text-3xl font-bold tracking-tight pb-5">
            Log into your account
          </h2>

          <GoogleLogin
            onSuccess={(credentialResponse) => {
              dispatch(
                authenticateGoogleLoginUser(
                  credentialResponse.credential,
                  toast,
                  navigate,
                  setLoader
                )
              );
            }}
            onError={() => toast.error("Google sign-in failed. Please try again.")}
            useOneTap={false}
            width="100%"
          />
        </div>

        <div className="relative flex py-4 items-center">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="shrink-0 px-4 text-gray-400 text-sm font-semibold">
            or continue with email
          </span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        {/* INPUTS */}
        <div className="flex flex-col gap-4 mt-1">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="username"
              className="text-base font-bold text-[#111]"
            >
              Username or Email <span className="text-red-500">*</span>
            </label>
            <input
              {...register("username", { required: true })}
              id="username"
              type="text"
              autoComplete="username"
              placeholder="Enter your username or email"
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 outline-none focus:border-blue-600 transition-colors placeholder:text-gray-400 text-base"
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-0.5">
                *Username is required
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1 relative">
            <label
              htmlFor="password"
              className="text-base font-bold text-[#111]"
            >
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                {...register("password", { required: true })}
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-md px-4 py-2.5 outline-none focus:border-blue-600 transition-colors placeholder:text-gray-400 text-base"
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
              >
                <AiOutlineEye className="text-xl" />
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-0.5">
                *Password is required
              </p>
            )}
          </div>

          <div className="flex w-full mt-1 items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="h-4 w-4 accent-blue-600"
              />
              Remember me
            </label>
            <a
              href="#"
              className="text-blue-600 text-[15px] font-bold hover:underline"
            >
              Forgot password ?
            </a>
          </div>
        </div>

        {/* BUTTON */}
        <button
          disabled={loader}
          type="submit"
          className="mt-5 bg-[#2563EB] hover:bg-blue-700 flex gap-2 justify-center items-center text-white text-lg font-bold w-full py-3 rounded-full shadow-md transition-colors"
        >
          {loader ? (
            <>
              <Spinners />
              Logging in...
            </>
          ) : (
            "Log in"
          )}
        </button>

        {/* FOOTER */}
        <p className="text-gray-500 text-center mt-5 text-base font-medium">
          Don't you have an account?{" "}
          <Link
            className="text-[#2563EB] text-base font-bold hover:underline"
            to="/register"
          >
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
