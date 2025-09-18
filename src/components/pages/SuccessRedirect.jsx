import React, { useEffect, useState } from "react";

export default function SuccessRedirect() {
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const countdownTimer = setInterval(() => {
      setCountdown((prev) => {
        if (prev === 1) {
          window.opener?.postMessage({ type: "login-success" }, "*"); // ✅ Notify original tab
          window.close(); // ✅ Close this tab
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdownTimer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white w-[400px] rounded-lg shadow-lg px-8 py-6 text-center">
        <h2 className="text-2xl font-semibold mb-2">Success ✅</h2>
        <p className="text-gray-700 mb-4">
          You have successfully logged in. This window will close automatically in{" "}
          <strong>{countdown}</strong> second{countdown !== 1 && "s"}.
        </p>
        <div className="text-sm text-gray-500">POWERGRID India</div>
      </div>
    </div>
  );
}
