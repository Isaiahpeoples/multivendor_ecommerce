"use client";

import { SendIcon } from "@/components/store/icons";
import { FormEvent, useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) {
      setMessage("Enter an email address to join the demo list.");
      return;
    }
    setMessage("Thanks. This demo store does not send newsletter emails.");
    setEmail("");
  };

  return (
    <div className="bg-gradient-to-r from-slate-500 to-slate-800 p-5">
      <div className="max-w-[1430px] mx-auto">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-y-4 xl:flex-row items-center text-white"
        >
          <div className="flex items-center xl:w-[58%]">
            <h5 className="flex items-center gap-x-2">
              <div className="scale-125 mr-2">
                <SendIcon />
              </div>
              <span className="md:text-xl">Sign up to Newsletter</span>
              <span className="ml-10">
                Demo signup only. No emails are sent.
              </span>
            </h5>
          </div>
          <div className="flex w-full xl:flex-1 flex-col gap-2">
            <div className="flex w-full">
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email address"
                aria-label="Newsletter email"
                className="w-full h-10 pl-6 bg-white text-black rounded-l-full outline-none"
              />
              <button
                type="submit"
                className="h-10 w-24 text-sm grid place-content-center rounded-r-full bg-slate-600 text-white"
              >
                Sign up
              </button>
            </div>
            {message ? <p className="text-sm">{message}</p> : null}
          </div>
        </form>
      </div>
    </div>
  );
}
