import { useForm } from "react-hook-form";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onLogin = handleSubmit((data) => {
    console.log("LOGIN DATA:", data);
  });

  return (
    <form onSubmit={onLogin}>
      <h2>Login</h2>


      <label>Email:</label>
      <input
        type="email"
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
            message: "Invalid email format (must contain @ and .extension)",
          },
        })}
      />
      {errors.email && <span>{errors.email.message}</span>}



      <label>Password:</label>
      <input type="password" {...register("password", { required: true })} />
      {errors.password && <span>Password is required</span>}


      <button>Login</button>
    </form>
  );
}

export default Login;
