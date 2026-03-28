"use client";
import React, { SyntheticEvent, useState } from "react";

function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
  e.preventDefault();
  console.log("you clicked submit!");
}
function Form() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <form
      onSubmit={handleSubmit}
      className=" p-14 flex flex-col gap-4 rounded-[30px] bg-white/80 shadow-md"
    >
      <div className="flex justify-around">
        <label htmlFor="fname">First Name: </label>
        <input
          className="bg-gray-200 px-4 py-2 ml-2 rounded-md"
          value={firstName}
          type="text"
          id="fname"
          placeholder="olyad"
          required
          onChange={(e) => {
            setFirstName(e.target.value);
          }}
        />
      </div>
      <div className="flex justify-around">
        <label htmlFor="lname">Last Name: </label>
        <input
          className="bg-gray-200 px-4 py-2 ml-2 rounded-md"
          value={lastName}
          type="text"
          id="lname"
          placeholder="negero"
          required
          onChange={(e) => {
            setLastName(e.target.value);
          }}
        />
      </div>
      <div className="flex justify-around">
        <label htmlFor="email">Email: </label>
        <input
          className="bg-gray-200 px-4 py-2 ml-2 rounded-md"
          value={email}
          type="text"
          id="email"
          placeholder="olyadnegero@gmail.com"
          required
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
      </div>
      <div className="flex justify-around">
        <label htmlFor="phone">Phone: </label>
        <input
          className="bg-gray-200 px-4 py-2 ml-2 rounded-md"
          value={phone}
          type="number"
          id="phone"
          placeholder="+251935033357 (optional)"
          onChange={(e) => {
            setPhone(e.target.value);
          }}
        />
      </div>
      <button
        className=" capitalize  mx-auto m-4 py-1 px-4 rounded bg-(--accent-5) "
        type="submit"
      >
        register
      </button>
    </form>
  );
}

export default Form;
