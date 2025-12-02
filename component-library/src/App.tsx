
import AlertBox from "./components/AlertBox/AlertBox";
import "./App.css";
import { useState } from "react";

function App() {
  
  const [showSuccess, setShowSuccess] = useState(true);
  const [showError, setShowError] = useState(true);
  const [showWarning, setShowWarning] = useState(true);
  const [showInfo, setShowInfo] = useState(true);

  return (
    <>
      {showSuccess && (
        <AlertBox
          alertType="success"
          message="You made it to adulthood!"
          onClose={() => setShowSuccess(false)}
        >
          <p>Congratulations</p>
        </AlertBox>
      )}

      {showError && (
        <AlertBox
          alertType="error"
          message="You still live with your mama!"
          onClose={() => setShowError(false)}
        >
          <p>Get a plan going</p>
        </AlertBox>
      )}

      {showWarning && (
        <AlertBox
          alertType="warning"
          message="You're almost thirty years old!"
          onClose={() => setShowWarning(false)}
        >
          <p>Get it together</p>
        </AlertBox>
      )}

      {showInfo && (
        <AlertBox
          alertType="info"
          message="Success is proportionate to your effort"
          onClose={() => setShowInfo(false)}
        >
          <p>You're welcome</p>
        </AlertBox>
      )}
    </>
  );
}

export default App;
