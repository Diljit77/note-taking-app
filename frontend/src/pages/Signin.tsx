import { useContext, useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import sideImg from "../../public/Logo.png";
import top from "../../public/top.png";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../utils/Api";
import { Eye, EyeOff } from "lucide-react";

export default function Signin() {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"email" | "otp">("email");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showOtp, setShowOtp] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);

  const requestOtp = async () => {
    if (!email) return setError("Enter email");
    setLoading(true);
    setError(null);
    try {
      await api.post("/auth/send-otp", { email });
      setStep("otp");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Error sending OTP");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post("/auth/login-otp", { email, otp });
      if (keepLoggedIn) localStorage.setItem("token", data.token);
      setUser(data.user);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err?.response?.data?.message || "OTP invalid");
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
          <h2 className="text-2xl font-semibold mb-2">Sign in</h2>
          <p className="text-gray-500 text-sm mb-4 md:mb-6">
            Please login to continue to your account.
          </p>

          {/* Email input */}
          <div className="mb-3">
            <label className="text-sm font-medium block mb-1">Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full"
            />
          </div>

          {/* OTP input */}
          <div className="mb-2">
            <label className="text-sm font-medium block mb-1">OTP</label>
            <div className="relative">
              <Input
                type={showOtp ? "text" : "password"}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                className="w-full pr-10"
              />
              <button
                type="button"
                onClick={() => setShowOtp(!showOtp)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showOtp ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Resend OTP */}
          <div className="mb-3">
            <button
              type="button"
              onClick={requestOtp}
              className="text-blue-600 text-sm hover:underline"
            >
              Resend OTP
            </button>
          </div>

          {/* Keep me logged in */}
          <div className="flex items-center gap-2 mb-4">
            <input
              id="keep"
              type="checkbox"
              checked={keepLoggedIn}
              onChange={(e) => setKeepLoggedIn(e.target.checked)}
              className="h-4 w-4 border-gray-300"
            />
            <label htmlFor="keep" className="text-sm text-gray-700">
              Keep me logged in
            </label>
          </div>

          {/* Error */}
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

          {/* Sign in button */}
          <Button
            onClick={step === "email" ? requestOtp : verifyOtp}
            disabled={loading}
            className="w-full mb-4"
          >
            {loading ? "Please wait..." : "Sign in"}
          </Button>

          {/* Footer */}
          <p className="text-sm text-center text-gray-500">
            Need an account?{" "}
            <Link to="/signup" className="text-blue-600 font-medium">
              Create one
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