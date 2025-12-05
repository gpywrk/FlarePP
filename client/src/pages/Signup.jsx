import { useState, useEffect } from "react";
import { CheckCircle, User, Mail, Lock, Eye, EyeOff, Loader2, Video } from "lucide-react";

export default function Signup() {
  // Normally we'd use useNavigate, but for demo we'll just show a success state
  const [registered, setRegistered] = useState(false);
  const [formData, setFormData] = useState({ role: "creator" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formValid, setFormValid] = useState(false);
  const [activeStep, setActiveStep] = useState(0); // Track form progress

  // Validation states
  const [validations, setValidations] = useState({
    fullName: { valid: false, message: "" },
    email: { valid: false, message: "" },
    password: { valid: false, message: "" },
    confirmPassword: { valid: false, message: "" }
  });

  // Clear error when form data changes
  useEffect(() => {
    if (error) {
      setError(null);
    }
    
    // Check if form is valid for enabling submit button
    const isFormValid = 
      formData.fullName?.trim() && 
      formData.email?.trim() && 
      formData.password?.trim() && 
      formData.confirmPassword?.trim() &&
      formData.password === formData.confirmPassword &&
      validations.email.valid &&
      validations.password.valid;
      
    setFormValid(isFormValid);
  }, [formData, error]);

  // Validate input as user types
  useEffect(() => {
    if (formData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setValidations(prev => ({
        ...prev,
        email: {
          valid: emailRegex.test(formData.email),
          message: emailRegex.test(formData.email) ? "" : "Please enter a valid email"
        }
      }));
    }
    
    if (formData.password) {
      const isStrongPassword = formData.password.length >= 6;
      setValidations(prev => ({
        ...prev,
        password: {
          valid: isStrongPassword,
          message: isStrongPassword ? "" : "Password must be at least 6 characters"
        }
      }));
    }
    
    if (formData.confirmPassword) {
      setValidations(prev => ({
        ...prev,
        confirmPassword: {
          valid: formData.password === formData.confirmPassword,
          message: formData.password === formData.confirmPassword ? "" : "Passwords don't match"
        }
      }));
    }
  }, [formData.email, formData.password, formData.confirmPassword]);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  }

  function handleRoleChange(role) {
    setFormData((prev) => ({ ...prev, role }));
  }

  async function handleSubmit(e) {
    if (e) e.preventDefault();

    if (!formData.password || !formData.confirmPassword || !formData.fullName || !formData.email || !formData.role) {
      setError("Fill all values");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Password didn't match");
      return;
    }

    setLoading(true);
    
    // Simulate API call with timeout
    setTimeout(() => {
      // For demo purposes show success
      setRegistered(true);
      setLoading(false);
    }, 1500);
  }

  // Success screen after registration
  if (registered) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 py-6">
        <div className="shadow-lg w-full max-w-md p-8 rounded-lg bg-white text-center">
          {/* PeerTube Logo */}
          <div className="flex justify-center items-center mb-10">
            <Video className="h-8 w-8 text-blue-600" />
            <span className="font-bold text-blue-600 ml-2">PeerTube</span>
          </div>
          
          <div className="mb-6 relative">
            <div className="absolute inset-0 rounded-full animate-ping bg-green-100 opacity-75"></div>
            <CheckCircle className="h-20 w-20 text-green-500 mx-auto relative z-10" />
          </div>
          <h1 className="text-2xl font-bold mb-2 text-gray-800">Registration Successful!</h1>
          <p className="text-gray-600 mb-6">Your PeerTube account has been created successfully.</p>
          
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <div className="flex items-center mb-3">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                <CheckCircle className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-blue-800">Account activated</p>
                <p className="text-xs text-blue-600">Welcome to the PeerTube community!</p>
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => window.location.href = "/login"} 
            className="w-full py-3 px-4 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 py-6">
      <div className="shadow-xl w-full max-w-md p-8 rounded-lg bg-white border border-blue-100 relative overflow-hidden">
        {/* Background decoration elements */}
        <div className="absolute -top-16 -right-16 w-32 h-32 bg-gradient-to-br from-blue-400 to-indigo-500 opacity-10 rounded-full"></div>
        <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-tr from-pink-400 to-purple-500 opacity-10 rounded-full"></div>
        
        {/* PeerTube Logo */}
        <div className="flex justify-center items-center mb-4">
          <Video className="h-8 w-8 text-blue-600" />
          <span className="text-2xl font-bold text-blue-600 ml-2">PeerTube</span>
        </div>
        
        {/* Progress indicator */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            {[0, 1, 2].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`flex items-center justify-center h-8 w-8 rounded-full ${
                  activeStep >= step 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-500'
                } transition-all duration-300`}>
                  {activeStep > step ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <span>{step + 1}</span>
                  )}
                </div>
                {step < 2 && (
                  <div className={`h-1 w-34 mx-1 ${
                    activeStep > step ? 'bg-blue-500' : 'bg-gray-200'
                  } transition-all duration-300`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>Account Type</span>
            <span>Your Info</span>
            <span>Finish</span>
          </div>
        </div>
        
        <div className="mb-4 text-center">
          <h1 className="text-2xl font-bold mb-2 text-gray-800">Create Account</h1>
          <p className="text-gray-500 text-sm">Join PeerTube and start sharing videos</p>
        </div>

        {/* Form content */}
        <div>
          {/* Role Toggle - Enhanced with icons and descriptions */}
          {activeStep === 0 && (
            <div className="mb-6 animate-fadeIn">
              <p className="text-sm font-medium text-gray-700 mb-3">Choose your account type:</p>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div 
                  className={`border rounded-lg p-4 cursor-pointer transition-all duration-300 ${
                    formData.role === "creator" 
                      ? "border-blue-400 bg-blue-50 ring-2 ring-blue-200" 
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => handleRoleChange("creator")}
                >
                  <div className="flex items-center mb-2">
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-2 ${
                      formData.role === "creator" ? "border-blue-500" : "border-gray-400"
                    }`}>
                      {formData.role === "creator" && (
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      )}
                    </div>
                    <span className={`font-medium ${formData.role === "creator" ? "text-blue-700" : "text-gray-700"}`}>
                      Creator
                    </span>
                  </div>
                  <div className="ml-7">
                    <p className="text-xs text-gray-600">Perfect for content creators, artists, and influencers</p>
                  </div>
                </div>
                
                <div 
                  className={`border rounded-lg p-4 cursor-pointer transition-all duration-300 ${
                    formData.role === "editor" 
                      ? "border-blue-400 bg-blue-50 ring-2 ring-blue-200" 
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => handleRoleChange("editor")}
                >
                  <div className="flex items-center mb-2">
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-2 ${
                      formData.role === "editor" ? "border-blue-500" : "border-gray-400"
                    }`}>
                      {formData.role === "editor" && (
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      )}
                    </div>
                    <span className={`font-medium ${formData.role === "editor" ? "text-blue-700" : "text-gray-700"}`}>
                      Editor
                    </span>
                  </div>
                  <div className="ml-7">
                    <p className="text-xs text-gray-600">Ideal for editing professionals and collaborators</p>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mb-4 text-center">
                Select your account type to customize your experience. You can change this later.
              </p>
              
              <div className="flex justify-end">
                <button 
                  type="button" 
                  onClick={() => setActiveStep(1)}
                  className="text-sm text-white bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition-all duration-200"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Personal Info Step */}
          {activeStep === 1 && (
            <div className="space-y-4 animate-fadeIn">
              {/* Profile photo upload mock */}
              <div className="flex justify-center mb-4">
                <div className="relative group">
                  <div className="h-24 w-24 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden border-2 border-blue-200">
                    <User className="h-12 w-12 text-blue-400" />
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <span className="text-white text-xs font-medium">Add Photo</span>
                  </div>
                </div>
              </div>
              
              {/* Full Name Input */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-gray-400" />
                  </div>
                  <input 
                    type="text" 
                    id="fullName" 
                    placeholder="John Doe" 
                    value={formData.fullName || ''}
                    onChange={handleChange} 
                    className="pl-10 w-full py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-gray-400" />
                  </div>
                  <input 
                    type="email" 
                    id="email" 
                    placeholder="you@example.com" 
                    value={formData.email || ''}
                    onChange={handleChange} 
                    className={`pl-10 w-full py-2 border ${validations.email.message && formData.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm`}
                  />
                  {validations.email.message && formData.email && (
                    <p className="mt-1 text-xs text-red-500">{validations.email.message}</p>
                  )}
                </div>
              </div>
              
              <div className="flex justify-between pt-2">
                <button 
                  type="button"
                  onClick={() => setActiveStep(0)}
                  className="text-sm text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg transition-all duration-200"
                >
                  Back
                </button>
                <button 
                  type="button"
                  onClick={() => setActiveStep(2)}
                  disabled={!formData.fullName || !formData.email || !validations.email.valid}
                  className={`text-sm text-white px-4 py-2 rounded-lg transition-all duration-200 ${
                    !formData.fullName || !formData.email || !validations.email.valid
                      ? 'bg-gray-300 cursor-not-allowed'
                      : 'bg-blue-500 hover:bg-blue-600'
                  }`}
                >
                  Continue
                </button>
              </div>
            </div>
          )}
          
          {/* Password Step */}
          {activeStep === 2 && (
            <div className="space-y-4 animate-fadeIn">
              {/* Password Input */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-gray-400" />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    id="password" 
                    placeholder="••••••••" 
                    value={formData.password || ''}
                    onChange={handleChange} 
                    className={`pl-10 pr-10 w-full py-2 border ${validations.password.message && formData.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm`}
                  />
                  <button 
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4 text-gray-400" /> : <Eye className="h-4 w-4 text-gray-400" />}
                  </button>
                </div>
                {formData.password && (
                  <div className="mt-2">
                    <div className="flex items-center">
                      <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-300 ${
                            formData.password.length < 6 ? 'w-1/4 bg-red-500' :
                            formData.password.length < 8 ? 'w-2/4 bg-yellow-500' :
                            'w-full bg-green-500'
                          }`}
                        ></div>
                      </div>
                      <span className="ml-2 text-xs text-gray-500">
                        {formData.password.length < 6 ? 'Weak' :
                         formData.password.length < 8 ? 'Good' : 'Strong'}
                      </span>
                    </div>
                    {validations.password.message && (
                      <p className="mt-1 text-xs text-red-500">{validations.password.message}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Confirm Password Input */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <CheckCircle className="h-4 w-4 text-gray-400" />
                  </div>
                  <input 
                    type={showConfirmPassword ? "text" : "password"} 
                    id="confirmPassword" 
                    placeholder="••••••••" 
                    value={formData.confirmPassword || ''}
                    onChange={handleChange} 
                    className={`pl-10 pr-10 w-full py-2 border ${validations.confirmPassword.message && formData.confirmPassword ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm`}
                  />
                  <button 
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4 text-gray-400" /> : <Eye className="h-4 w-4 text-gray-400" />}
                  </button>
                  {validations.confirmPassword.message && formData.confirmPassword && (
                    <p className="mt-1 text-xs text-red-500">{validations.confirmPassword.message}</p>
                  )}
                </div>
              </div>
              
              {/* Error message */}
              {error && (
                <div className="bg-red-50 p-3 rounded-lg border border-red-100">
                  <p className="text-xs text-red-700">{error}</p>
                </div>
              )}
              
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 mt-4">
                <p className="text-xs text-blue-700">
                  By creating an account, you agree to PeerTube's Terms of Service and Privacy Policy.
                </p>
              </div>
              
              {/* Submit Button */}
              <div className="flex flex-col space-y-4 pt-4">
                <button 
                  onClick={handleSubmit}
                  disabled={loading || !formValid} 
                  className={`w-full flex justify-center items-center py-3 px-4 rounded-lg text-sm font-medium text-white transition-all duration-300 ${
                    formValid 
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 shadow-md' 
                      : 'bg-gray-300 cursor-not-allowed'
                  }`}
                >
                  {loading ? (
                    <div className="flex items-center">
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Creating Account...
                    </div>
                  ) : (
                    "Create Account"
                  )}
                </button>
                
                <button 
                  type="button"
                  onClick={() => setActiveStep(1)}
                  className="text-sm text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg transition-all duration-200"
                >
                  Back
                </button>
              </div>
            </div>
          )}

          <div className="text-center text-sm mt-4">
            <span className="text-gray-600">Already have an account?</span>{" "}
            <a href="/login" className="text-blue-600 hover:text-blue-800 font-medium">
              Sign In
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}