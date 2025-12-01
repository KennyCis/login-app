import { useForm } from "react-hook-form";

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = handleSubmit((data) => {
    console.log("REGISTER DATA:", data);
  });

  return (
    <form onSubmit={onSubmit}>
      <h2>Register</h2>



      <label>Name:</label>
      <input
        type="text"
        {...register("name", {
          required: true,
          minLength: 2,
          maxLength: 20,
        })}
      />
      {errors.name && <span>Name is required</span>}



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



      <label>Repeat Password:</label>
      <input
        type="password"
        {...register("repeatpassword", { required: true })}
      />
      {errors.repeatpassword && <span>Repeat Password is required</span>}



      <label>Birthdate:</label>
      <input type="date" {...register("date", { required: true })} />
      {errors.date && <span>Date is required</span>}



      <label>Country:</label>
      <select {...register("country")}>
        <option value="co">Colombia</option>
        <option value="mx">México</option>
        <option value="ec">Ecuador</option>
      </select>



      <label>Profile photo:</label>
      <input type="file" {...register("file", { required: true })} />
      {errors.file && <span>Profile photo is required</span>}



      <label>I accept the terms and conditions</label>
      <input type="checkbox" {...register("conditions", { required: true })} />
      {errors.conditions && <span>You must accept conditions</span>}

      <button>Send</button>
    </form>
  );
}

export default Register;
