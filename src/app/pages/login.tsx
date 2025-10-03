'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import SimpleGlitchText from '../../components/SimpleGlitchText'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false)
      // Redirect to welcome page
      router.push('/welcome')
    }, 1000)
  }

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`)
    // Simulate social login
    setTimeout(() => {
      router.push('/welcome')
    }, 500)
  }

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Left Side - Login Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-20 xl:px-24 bg-white">
        <div className="max-w-sm w-full space-y-8">
          {/* Logo */}
          <div>
            <div className="flex items-center justify-start mb-16">
              <div className="w-7 h-7 bg-black flex items-center justify-center mr-3 rounded-sm">
                <div className="w-3 h-3 border-l-2 border-b-2 border-white transform rotate-45"></div>
              </div>
              <span className="text-xl font-semibold tracking-wide text-gray-900">SubSplit</span>
            </div>
          </div>

          {/* Sign In Header */}
          <div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-8 tracking-tight">Sign in</h2>
          </div>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-3 tracking-wide">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="block w-full pl-10 pr-4 py-3 border border-gray-100 rounded-lg placeholder-gray-400 text-sm font-medium tracking-wide bg-gray-50/30 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-200 focus:bg-white transition-all duration-300"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-3 tracking-wide">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="block w-full pl-10 pr-4 py-3 border border-gray-100 rounded-lg placeholder-gray-400 text-sm font-medium tracking-wide bg-gray-50/30 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-200 focus:bg-white transition-all duration-300"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-black focus:ring-black/20 border-gray-200 rounded-sm"
              />
              <label htmlFor="remember-me" className="ml-3 block text-sm font-medium text-gray-700 tracking-wide">
                Remember me
              </label>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold tracking-wide rounded-lg text-white bg-black hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
              >
                {isLoading ? (
                  <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : null}
                Sign in
              </button>
            </div>
          </form>

          {/* Sign up and Forgot password links */}
          <div className="text-center space-y-4">
            <div className="text-sm">
              <span className="text-gray-600 font-medium tracking-wide">Don&apos;t have an account? </span>
              <button
                onClick={() => console.log('Navigate to sign up')}
                className="text-black font-semibold tracking-wide hover:text-gray-700 transition-colors duration-300 underline-offset-4 hover:underline"
              >
                Sign up
              </button>
            </div>
            <div>
              <button
                onClick={() => console.log('Navigate to forgot password')}
                className="text-sm text-gray-600 font-medium tracking-wide hover:text-gray-800 transition-colors duration-300"
              >
                Forgot Password
              </button>
            </div>
          </div>

          {/* Social Login */}
          <div className="space-y-4">
            <div className="flex space-x-3">
              <button
                onClick={() => handleSocialLogin('Google')}
                className="flex-1 flex items-center justify-center px-3 py-2.5 border border-gray-200 rounded-md shadow-sm hover:bg-gray-50 transition-colors duration-200"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </button>

              <button
                onClick={() => handleSocialLogin('GitHub')}
                className="flex-1 flex items-center justify-center px-3 py-2.5 border border-gray-200 rounded-md shadow-sm hover:bg-gray-50 transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="#181717" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </button>

              <button
                onClick={() => handleSocialLogin('Facebook')}
                className="flex-1 flex items-center justify-center px-3 py-2.5 border border-gray-200 rounded-md shadow-sm hover:bg-gray-50 transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Welcome Content */}
      <div className="hidden lg:flex lg:flex-1 bg-black relative overflow-hidden rounded-l-[3rem] ml-8">
        <div className="relative z-10 flex flex-col justify-center px-12 text-white w-full">
          {/* Logo */}
          <div className="mb-8">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-400 flex items-center justify-center rounded">
                <div className="w-4 h-4 border-l-2 border-b-2 border-white transform rotate-45"></div>
              </div>
              <span className="ml-3 text-xl font-medium text-white">SubSplit</span>
            </div>
          </div>

          {/* Welcome Message */}
          <div className="space-y-6 mb-8">
            <div className="mb-6 overflow-hidden">
              <SimpleGlitchText className="text-left">
                Welcome to SubSplit
              </SimpleGlitchText>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              SubSplit Was Create To help People In need of Subsriptons But are struggling to Find People to Contribute.
              SubSplit Connects individuals looking to share the cost of subscriptions, making it easier and more affordable for everyone.
            </p>
            
          </div>

          {/* Call to Action Card */}
          <div className="bg-gray-800 bg-opacity-40 p-6 rounded-2xl backdrop-blur-sm border border-gray-700 border-opacity-30 max-w-sm">
            <h3 className="text-lg font-medium mb-3 text-white">
              Get Your Subscription Right Now
            </h3>
            <p className="text-gray-300 text-xs mb-4 leading-relaxed">
              Be among the first to experience the easiest way to manage and share subscriptions.
            </p>
            
            {/* Avatar Stack */}
            <div className="flex items-center">
              <div className="flex -space-x-1.5">
                <div className="w-7 h-7 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 border-2 border-gray-800"></div>
                <div className="w-7 h-7 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 border-2 border-gray-800"></div>
                <div className="w-7 h-7 rounded-full bg-gradient-to-r from-green-400 to-blue-500 border-2 border-gray-800"></div>
                <div className="w-7 h-7 rounded-full bg-gradient-to-r from-pink-400 to-red-500 border-2 border-gray-800"></div>
                <div className="w-7 h-7 rounded-full bg-gradient-to-r from-purple-400 to-indigo-500 border-2 border-gray-800 flex items-center justify-center text-xs font-medium text-white">
                  +
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-bl from-gray-600 to-transparent opacity-20 transform rotate-45"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-tl from-gray-500 to-transparent opacity-15 transform -rotate-12"></div>
      </div>
    </div>
  )
}
