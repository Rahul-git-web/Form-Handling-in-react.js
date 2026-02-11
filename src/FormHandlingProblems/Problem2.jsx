import { useRef } from "react";

const Problem2 = () => {
  const emailRef = useRef();
  const passwordRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", emailRef.current.value);
    console.log("Password:", passwordRef.current.value);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Enter your email" ref={emailRef} />
        <input
          type="password"
          placeholder="Enter your password"
          ref={passwordRef}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Problem2;
