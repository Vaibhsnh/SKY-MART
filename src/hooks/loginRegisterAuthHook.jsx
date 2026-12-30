import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Auth } from "../context/AuthContext";
import { toast } from "react-toastify";

export const loginRegisterAuthHook = () => {
  let { loggedInUser, setLoggedInUser, registeredUsers, setRegisteredUsers } =
    useContext(Auth);
  let navigate = useNavigate();
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  let onLoginFormSubmit = (data) => {
    let user = registeredUsers.find((val) => {
      return val.email === data.email && val.password === data.password;
    });

    if (!user) {
      toast.error("Invalid Credentials");
      reset();
      return;
    }

    console.log("LoginedUser->", user);
    setLoggedInUser(user);
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    toast.success("LoggedIn Successfully");
    navigate("/trendora");
    reset();
  };

  let onRegisterFormSubmit = (data) => {
    console.log("RegisteredUser->", data);
    let users = [...registeredUsers, data];
    setRegisteredUsers(users);
    localStorage.setItem("registeredUsers", JSON.stringify(users));
    toast.success("User Registered Successfully. Please Login.");
    navigate("/");
    reset();
  };

  let onLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
    navigate("/");
  };
  
  return {
    navigate,
    register,
    handleSubmit,
    reset,
    errors,
    onLoginFormSubmit,
    onRegisterFormSubmit,
    onLogout,
  };
};
