import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Mail, UserPlus, LogIn } from "lucide-react";
import { registerUser, loginUser } from "../firebase";
import toast from "react-hot-toast";

interface AuthPageProps {
  onLoginSuccess?: () => void; // callback to switch tab after login
}

export default function AuthPage({ onLoginSuccess }: AuthPageProps) {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isSignup) {
        await registerUser(email, password);
        toast.success("✅ Account created successfully!");
      } else {
        await loginUser(email, password);
        toast.success("✅ Logged in successfully!");
      }

      // Call the callback to switch tab (e.g., to generate/current learning)
      onLoginSuccess?.();
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl w-full max-w-md p-8"
      >
        <div className="flex flex-col items-center mb-6">
          <div className="bg-orange-500/10 p-3 rounded-xl mb-3">
            <Lock className="w-8 h-8 text-orange-500" />
          </div>
          <h2 className="text-2xl font-bold text-white">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            {isSignup ? "Sign up to start learning" : "Login to continue your journey"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-zinc-400 text-sm mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 w-5 h-5 text-zinc-500" />
              <input
                type="email"
                required
                className="w-full bg-zinc-800 text-white pl-10 pr-3 py-2 rounded-lg border border-zinc-700 focus:border-orange-500 outline-none transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-400 text-sm mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 w-5 h-5 text-zinc-500" />
              <input
                type="password"
                required
                className="w-full bg-zinc-800 text-white pl-10 pr-3 py-2 rounded-lg border border-zinc-700 focus:border-orange-500 outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white py-2.5 rounded-lg font-medium transition-all disabled:opacity-70"
          >
            {loading ? (
              <span className="animate-pulse">Processing...</span>
            ) : isSignup ? (
              <>
                <UserPlus className="w-4 h-4" />
                <span>Sign Up</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </>
            )}
          </motion.button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-zinc-400 text-sm">
            {isSignup ? "Already have an account?" : "Don’t have an account?"}
          </p>
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="text-orange-500 text-sm font-medium mt-1 hover:underline transition-all"
          >
            {isSignup ? "Login instead" : "Create one"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
