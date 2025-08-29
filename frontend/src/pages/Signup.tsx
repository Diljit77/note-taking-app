import React, { useContext, useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import sideImg from "../../public/Logo.png";
import top from "../../public/top.png";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../utils/Api";

export default function Signup() {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const [step, setStep] = useState<"form" | "otp">("form");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", dob: "", email: "" });
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const sendOtp = async () => {
    setError(null);
    if (!form.email) return setError("Email is required");
    setLoading(true);
    try {
      await api.post("/auth/send-otp", form);
      setStep("otp");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post("/auth/verify-otp", { ...form, otp });
      localStorage.setItem("token", data.token);
      setUser(data.user);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err?.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white md:flex md:items-center md:justify-center md:p-4">
      <div className="w-full md:max-w-5xl md:grid md:grid-cols-2 md:rounded-2xl md:shadow md:border md:overflow-hidden">
        
        {/* Left form */}
        <div className="px-4 py-4 md:px-8 md:py-10">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-4 md:mb-8">
            <img src={top} alt="logo" className="h-6 w-6" />
            <span className="font-semibold text-lg">HD</span>
          </div>

          {/* Title */}
          <h2 className="text-2xl font-semibold mb-2">Sign up</h2>
          <p className="text-gray-500 text-sm mb-4 md:mb-6">
            Sign up to enjoy the features of HD.
          </p>

          {step === "form" && (
            <>
              {/* Name */}
              <div className="mb-3">
                <label className="text-sm font-medium block mb-1">Name</label>
                <Input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jonas Khanwald"
                  className="w-full"
                />
              </div>

              {/* DOB */}
              <div className="mb-3">
                <label className="text-sm font-medium block mb-1">Date of Birth</label>
                <Input
                  name="dob"
                  type="date"
                  value={form.dob}
                  onChange={handleChange}
                  className="w-full"
                />
              </div>

              {/* Email */}
              <div className="mb-4">
                <label className="text-sm font-medium block mb-1">Email</label>
                <Input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jonas_kahnwald@gmail.com"
                  className="w-full"
                />
              </div>

              {/* Error */}
              {error && <p className="text-sm text-red-500 mb-3">{error}</p>}

              {/* Button */}
              <Button onClick={sendOtp} disabled={loading} className="w-full mb-4">
                {loading ? "Sending..." : "Get OTP"}
              </Button>
            </>
          )}

          {step === "otp" && (
            <>
              <p className="text-sm text-gray-600 mb-3">
                Enter OTP sent to <strong>{form.email}</strong>
              </p>

              <div className="mb-3">
                <Input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="OTP"
                  className="w-full"
                />
              </div>

              {error && <p className="text-sm text-red-500 mb-3">{error}</p>}

              <div className="flex items-center gap-2 mb-4">
                <Button onClick={verifyOtp} disabled={loading} className="flex-1">
                  {loading ? "Verifying..." : "Verify & Sign up"}
                </Button>
                <button
                  onClick={() => setStep("form")}
                  className="text-sm text-gray-600 hover:underline px-2 py-1"
                >
                  Edit details
                </button>
              </div>
            </>
          )}

          {/* Footer */}
          <p className="text-sm text-center text-gray-500">
            Already have an account?{" "}
            <Link to="/signin" className="text-blue-600 font-medium">
              Sign in
            </Link>
          </p>
        </div>

        {/* Right image */}
        <div className="hidden md:block bg-gray-100">
          <img src={sideImg} alt="illustration" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}