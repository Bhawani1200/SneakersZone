import { useEffect } from "react";

const GoogleCallback = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.close();
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontFamily: "sans-serif",
        color: "#555",
      }}
    >
      Signing you in…
    </div>
  );
};

export default GoogleCallback;
