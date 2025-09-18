import { Link } from "react-router";
import { Button } from "../components/ui/Button";
import { Heading } from "../components/ui/Heading";
import { Input } from "../components/ui/Input";
import { Paragraph } from "../components/ui/Paragraph";
import { useEffect, useState } from "react";

export const Login = () => {
  const [disabled, setDisabled] = useState(true);

  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  useEffect(() => {
    if (!!user && !!password && !!isEmailValid(user)) {
      setDisabled(false);
    } else {
      setDisabled(true);
    }
  }, [user, password]);
  const handleUser = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser(e.target.value);

    if (e.target.value && !isEmailValid(e.target.value)) {
      setEmailError(true);
    } else {
      setEmailError(false);
    }
  };

  const handlePass = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isEmailValid = (email: any) => emailRegex.test(email);
  const [emailError, setEmailError] = useState(false);
  return (
    <div className="px-[24px] py-[36px] gap-[24px] flex flex-col ">
      <div className="flex flex-col gap-[24px]">
        <Heading content="Signin to your PopX account" />
        <Paragraph content="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
      </div>
      <div className="flex flex-col gap-[24px]">
        <div>
          <Input
            label="Email Address"
            placeholder="Enter your Email"
            type="email"
            required={true}
            value={user}
            onChange={handleUser}
          />
          {emailError && (
            <p className="text-xs text-red-500 mt-1">Enter a valid Email</p>
          )}
        </div>
        <Input
          placeholder="Enter your password"
          label="Password"
          type="password"
          onChange={handlePass}
        />
        <Link to={"/account"}>
          <Button disabled={disabled} variant="primary" text="Login" />
        </Link>
      </div>
    </div>
  );
};
