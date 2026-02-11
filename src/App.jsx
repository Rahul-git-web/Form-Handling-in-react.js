import "./App.css";
import Problem1 from "./FormHandlingProblems/Problem1";
import Problem2 from "./FormHandlingProblems/Problem2";
import Problem3 from "./FormHandlingProblems/Problem3";
import Problem4 from "./FormHandlingProblems/Problem4";

// This is the main App component that renders the form and the Problem1 component. The form in this component is a simple form that logs "Form Submitted" to the console when submitted. The Problem1 component is imported and rendered below the form, which contains a more complex form handling logic using useState to manage form data.
function App() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted");
  };

  return (
    <>
      <div>
        <form
          onSubmit={(e) => {
            handleSubmit(e);
          }}
        >
          <input type="text" placeholder="Enter your name" />
          <button>Submit</button>
        </form>
      </div>
      <Problem1 />
      <Problem2 />
      <Problem3 />
      <Problem4 />
    </>
  );
}

export default App;
