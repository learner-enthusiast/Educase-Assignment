import { Link } from "react-router";
import { Button } from "../components/ui/Button";
import { Heading } from "../components/ui/Heading";
import { Input } from "../components/ui/Input";
import { Radio } from "../components/ui/Radio";
import { useState } from "react";

export const Signup = () => {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "No",
  });
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isEmailValid = (email: any) => emailRegex.test(email);
  const [emailError, setemailError] = useState(false);

  // Check if all required fields are filled
  const disabled =
    !form.fullName ||
    !form.phone ||
    !form.email ||
    !form.password ||
    !isEmailValid(form.email);

  return (
    <div className="px-[24px] py-[44px] h-full flex flex-col justify-between">
      <div className="flex flex-col gap-[24px]">
        <Heading content="Create your PopX Account" />
        <Input
          label="Full Name"
          placeholder="Enter your Full Name"
          type="text"
          required={true}
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />
        <Input
          label="Phone Number"
          placeholder="Enter your Phone number"
          type="number"
          required={true}
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <div>
          <Input
            label="Email Address"
            placeholder="Enter your Email"
            type="email"
            required={true}
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              if (e.target.value && !isEmailValid(e.target.value)) {
                setemailError(true);
              } else {
                setemailError(false);
              }

              setForm({ ...form, email: e.target.value });
            }}
          />
          {emailError && (
            <p className="text-xs text-red-500 mt-1">Enter a valid Email</p>
          )}
        </div>
        <Input
          label="Password"
          placeholder="Enter your Password"
          type="password"
          required={true}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <Input
          label="Company Name"
          placeholder="Enter your Company Name"
          type="text"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
        />

        <Radio
          name="agency"
          values={["Yes", "No"]}
          label="Are you an Agency?"
          value={form.agency}
          onChange={(e) => setForm({ ...form, agency: e.target.value })}
        />
      </div>
      <Link to={"/account"}>
        <Button variant="primary" text="Create Account" disabled={disabled} />
      </Link>
    </div>
  );
};
