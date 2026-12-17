
import { useState } from "react";
import { Link } from "react-router-dom";
import { House, Mail, LockKeyhole, Eye, EyeOff, ArrowRight } from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 sm:p-6">

      <div className="w-full max-w-3xl min-h-[500px] bg-white rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SIDE */}
        <div
          className="relative bg-primary text-white flex flex-col justify-between p-8 sm:p-12 overflow-hidden min-h-[280px] md:min-h-full"
          
        >



        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white-600 flex items-center justify-center p-6 sm:p-10 md:p-12">

          <div className="w-full max-w-md" >



          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
