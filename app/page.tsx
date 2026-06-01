"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/onboarding");
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#F0F5EC",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 32px 44px",
      }}
    >
      {/* Card */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", marginBottom: "120px" }}>
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "28px",
            padding: "40px 28px 32px",
            width: "100%",
            maxWidth: "260px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
          }}
        >
          {/* Icon */}
          <div style={{ position: "relative", marginBottom: "20px" }}>
            <div
              style={{
                width: "72px",
                height: "72px",
                background: "linear-gradient(145deg, #4A9447, #2d7a3e)",
                borderRadius: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 6px 20px rgba(45,122,62,0.3)",
                fontSize: "34px",
              }}
            >
              🌿
            </div>
            <div
              style={{
                position: "absolute",
                top: "-5px",
                right: "-7px",
                width: "22px",
                height: "22px",
                backgroundColor: "#dcf0dc",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid #ffffff",
                fontSize: "10px",
              }}
            >
              ✨
            </div>
          </div>

          {/* Title */}
          <h1
            style={{
              fontSize: "26px",
              fontWeight: 800,
              color: "#006B2E",
              marginBottom: "28px",
              letterSpacing: "-0.3px",
              whiteSpace: "nowrap",
            }}
          >
            Eco Track
          </h1>

          {/* Progress Bar */}
          <div style={{ width: "100%" }}>
            <div
              style={{
                width: "100%",
                height: "4px",
                backgroundColor: "#e0ece0",
                borderRadius: "99px",
                overflow: "hidden",
              }}
            >
              <div
                className="loading-bar"
                style={{
                  height: "100%",
                  backgroundColor: "#2d7a3e",
                  borderRadius: "99px",
                }}
              />
            </div>
            <p
              style={{
                fontSize: "9px",
                letterSpacing: "3px",
                color: "#9ab89a",
                marginTop: "8px",
                textTransform: "uppercase",
                textAlign: "center",
              }}
            >
              Memulai...
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}