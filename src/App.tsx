import { useState } from 'react'
import type { FormEvent } from 'react'
import logoLogin from './assets/logo-login.png'
import logoDashboard from './assets/logo.png'
import {
  LayoutDashboard,
  Briefcase,
  MonitorPlay,
  User,
  CreditCard,
  Search,
  Bell,
  TrendingUp,
  TrendingDown,
  ChevronRight,
  MapPin,
  Star
} from 'lucide-react'
import './App.css'

const DUMMY_USER = 'admin'
const DUMMY_PASSWORD = 'admin123'

function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const isFormValid = username.trim().length > 0 && password.length > 0

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    setError('')

    if (username.trim() === DUMMY_USER && password === DUMMY_PASSWORD) {
      setIsLoggedIn(true)
      return
    }

    setError('Invalid user ID or password')
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUsername('')
    setPassword('')
    setSubmitted(false)
    setError('')
  }

  return (
    <div className="w-full h-full text-left">
      {!isLoggedIn ? (
        <main className="min-h-[100svh] bg-[#001A41] flex flex-col items-center justify-center p-6 font-sans">
          <div className="flex items-center justify-center mb-10">
            <img src={logoLogin} alt="Servix logo" className="h-[42px] object-contain" />
          </div>

          <div className="bg-white w-full max-w-[420px] rounded-[32px] p-8 md:p-10 shadow-2xl text-left">
            <h1 className="text-[#000000] text-xl font-bold text-center mb-8 mt-0 tracking-tight">Log In</h1>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
              <div className="flex flex-col gap-2.5">
                <label htmlFor="userId" className="text-[#1A1A1A] font-bold text-[15px] m-0 block">User ID</label>
                <input
                  id="userId"
                  name="userId"
                  type="text"
                  placeholder="Enter User ID"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  className="w-full bg-[#F2F2F2] border-none rounded-2xl px-5 py-4 text-[#1A1A1A] font-medium placeholder:font-normal placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition-all"
                  aria-invalid={submitted && username.trim() === ''}
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <label htmlFor="password" className="text-[#1A1A1A] font-bold text-[15px] m-0 block">Password</label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="********"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full bg-[#F2F2F2] border-none rounded-2xl pl-5 pr-14 py-4 text-[#1A1A1A] font-medium placeholder:font-normal placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition-all"
                    aria-invalid={submitted && password === ''}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-5 flex items-center text-[#9CA3AF] hover:text-[#6B7280] transition-colors bg-transparent border-none outline-none cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><line x1="2" x2="22" y1="2" y2="22" /></svg>
                    )}
                  </button>
                </div>
              </div>

              {error && <p className="text-red-500 text-[14px] font-medium m-0">{error}</p>}

              <button
                className="w-full bg-[#001A41] text-white font-bold text-[16px] rounded-2xl py-[18px] mt-2 mb-2 hover:bg-opacity-90 transition-all border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
                disabled={!isFormValid}
              >
                Log In
              </button>
            </form>
          </div>
        </main>
      ) : (
        <main className="flex h-screen bg-[#F8F9FA] overflow-hidden text-left font-sans text-[#1A1A1A]">
          {/* Sidebar */}
          <aside className="w-[280px] bg-[#001A41] flex flex-col h-full flex-shrink-0">
            <div className="p-8 pb-10">
              <img src={logoDashboard} alt="Servix logo" className="h-[36px] object-contain" />
            </div>

            <nav className="flex-1 px-4 flex flex-col gap-2">
              <a href="#" className="flex items-center gap-3 px-4 py-3.5 bg-white rounded-xl text-[#001A41] font-semibold text-[15px] shadow-sm">
                <LayoutDashboard className="w-5 h-5 text-[#FFC107]" />
                Dashboard
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3.5 text-white/70 hover:text-white hover:bg-white/10 rounded-xl font-medium text-[15px] transition-colors">
                <Briefcase className="w-5 h-5" />
                Jobs
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3.5 text-white/70 hover:text-white hover:bg-white/10 rounded-xl font-medium text-[15px] transition-colors">
                <MonitorPlay className="w-5 h-5" />
                Live Monitor
              </a>
              <a href="#" className="flex items-center justify-between px-4 py-3.5 text-white/70 hover:text-white hover:bg-white/10 rounded-xl font-medium text-[15px] transition-colors">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5" />
                  User
                </div>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3.5 text-white/70 hover:text-white hover:bg-white/10 rounded-xl font-medium text-[15px] transition-colors">
                <CreditCard className="w-5 h-5" />
                Payment
              </a>
            </nav>
            <div className="p-6">
              <button onClick={handleLogout} className="flex items-center gap-3 text-white/50 hover:text-white transition-colors text-sm font-medium">Log out</button>
            </div>
          </aside>

          {/* Main Dashboard Area */}
          <section className="flex-1 flex flex-col h-full overflow-hidden">
            {/* Header */}
            <header className="h-[90px] flex items-center justify-between px-8 bg-white border-b border-gray-100 flex-shrink-0">
              <h1 className="text-2xl font-bold m-0">Dashboard</h1>

              <div className="flex items-center gap-6">
                <div className="relative w-[360px]">
                  <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search....."
                    className="w-full bg-[#F8F9FA] border-none rounded-full py-3.5 pl-12 pr-4 text-[14px] outline-none focus:ring-2 focus:ring-[#FFC107] font-medium placeholder-gray-400"
                  />
                </div>

                <button className="relative p-2.5 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors bg-white cursor-pointer">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <img src={logoLogin} alt="Admin" className="w-[42px] h-[42px] rounded-full object-cover border-2 border-white shadow-sm bg-gray-100" />
              </div>
            </header>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-auto p-8 flex flex-col gap-8 bg-[#F8F9FA]">

              {/* Stat Cards */}
              <div className="grid grid-cols-3 gap-6">
                {/* Card 1 */}
                <div className="bg-white rounded-[24px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[#666666] font-medium text-[15px]">Pending Request</span>
                      <div className="flex items-center gap-1 text-xs font-semibold px-2 py-1 bg-white border border-gray-100 rounded-lg shadow-sm">
                        <TrendingUp className="w-3 h-3 text-black" />
                        <span>+20.5%</span>
                      </div>
                    </div>
                    <div className="text-[44px] font-bold leading-none mb-6">35</div>
                  </div>
                  <div className="mt-auto">
                    <a href="#" className="text-[#0084FF] text-sm font-medium flex items-center justify-end gap-1 hover:underline">
                      See Details <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-[24px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[#666666] font-medium text-[15px]">Pending Users</span>
                      <div className="flex items-center gap-1 text-xs font-semibold px-2 py-1 bg-white border border-gray-100 rounded-lg shadow-sm">
                        <TrendingUp className="w-3 h-3 text-black" />
                        <span>+10.0%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-end mb-6">
                      <div className="text-[44px] font-bold leading-none">43</div>
                      <div className="text-right text-[12px] text-gray-500 leading-tight font-medium">
                        <div>Employer <span className="text-gray-900 ml-1">21</span></div>
                        <div className="mt-0.5">Contractor <span className="text-gray-900 ml-1">22</span></div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-auto">
                    <a href="#" className="text-[#0084FF] text-sm font-medium flex items-center justify-end gap-1 hover:underline">
                      See Details <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-[24px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[#666666] font-medium text-[15px]">Active Accounts</span>
                      <div className="flex items-center gap-1 text-xs font-semibold px-2 py-1 bg-white border border-gray-100 rounded-lg shadow-sm">
                        <TrendingDown className="w-3 h-3 text-gray-400" />
                        <span className="text-gray-500">-5.0%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-end mb-6">
                      <div className="text-[44px] font-bold leading-none">264</div>
                      <div className="text-right text-[12px] text-gray-500 leading-tight font-medium">
                        <div>Employer <span className="text-gray-900 ml-1">154</span></div>
                        <div className="mt-0.5">Contractor <span className="text-gray-900 ml-1">110</span></div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-auto">
                    <a href="#" className="text-[#0084FF] text-sm font-medium flex items-center justify-end gap-1 hover:underline">
                      See Details <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom 2 Columns layout */}
              <div className="grid grid-cols-12 gap-8 flex-1 min-h-0">
                {/* Ongoing Jobs */}
                <div className="col-span-5 bg-white rounded-[24px] p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col pl-8">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-[18px] m-0">Ongoing Jobs</h3>
                    <div className="flex items-center gap-1 text-xs font-semibold px-2 py-1 bg-white border border-gray-100 rounded-lg shadow-sm">
                      <TrendingUp className="w-3 h-3 text-black" />
                      <span>+20.5%</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-baseline mb-6 border-b border-gray-100 pb-6">
                    <div className="text-[48px] font-bold leading-none">12</div>
                    <div className="text-[13px] text-gray-500 font-medium tracking-wide">01.06.2023</div>
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="grid grid-cols-2 text-[12px] text-gray-400 font-bold tracking-widest uppercase mb-5 pr-4">
                        <div>Name</div>
                        <div className="text-right">Job No</div>
                      </div>

                      <div className="flex flex-col gap-6">
                        {[
                          { name: "Arlo Morgan", id: "SERJ0005646" },
                          { name: "Ashton Russell", id: "SERJ0004821" },
                          { name: "Sebastian Reid", id: "SERJ0006472" },
                          { name: "Jonathan Ronin", id: "SERJ0003581" },
                          { name: "Sebastian Reid", id: "SERJ0006472" },
                          { name: "Jonathan Ronin", id: "SERJ0003581" }
                        ].map((item, i) => (
                          <div key={i} className="grid grid-cols-2 items-center pr-4">
                            <div className="font-semibold text-[14px] text-[#1A1A1A]">{item.name}</div>
                            <div className="text-right font-medium text-[14px] text-gray-500">{item.id}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 pt-6">
                      <a href="#" className="text-[#0084FF] text-sm font-medium flex items-center justify-end gap-1 hover:underline">
                        See Details <ChevronRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Job Request Approval */}
                <div className="col-span-7 bg-white rounded-[24px] p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col">
                  <h3 className="font-bold text-[18px] m-0 mb-6">Job Request Approval</h3>

                  <div className="border border-gray-100 rounded-[20px] bg-white p-2 pl-4 py-4 pr-6 flex justify-between items-center mb-6 shadow-sm shadow-gray-100/50">
                    <div className="flex items-center gap-4">
                      <div className="w-[52px] h-[52px] rounded-full bg-gray-200 overflow-hidden shrink-0">
                        <img src={logoLogin} alt="Applicant" className="w-full h-full object-cover scale-150" />
                      </div>
                      <div className="flex flex-col">
                        <div className="font-bold text-[16px] text-[#1A1A1A] mb-1">Welder</div>
                        <div className="text-[12px] text-gray-500 font-medium">Neo Kevin | SERJ000256</div>
                        <div className="flex text-[#FFC107] text-[10px] mt-1.5 items-center">
                          <Star className="w-3 h-3 fill-current" />
                          <Star className="w-3 h-3 fill-current" />
                          <Star className="w-3 h-3 fill-current" />
                          <Star className="w-3 h-3 fill-current" />
                          <Star className="w-3 h-3 text-gray-300 fill-current" />
                          <span className="text-gray-400 ml-1.5 font-medium text-[11px]">(250)</span>
                        </div>
                      </div>
                    </div>
                    <button className="px-6 py-2.5 rounded-full border border-gray-300 bg-white text-[14px] font-semibold hover:bg-gray-50 transition-colors flex items-center gap-1.5 text-[#1A1A1A] cursor-pointer shadow-sm">
                      Approve <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>

                  <div className="flex-1 bg-[#FAFAFA] rounded-[24px] p-8 border border-gray-100">
                    <div className="text-[13px] text-[#1A1A1A] font-bold mb-4">was request approve for</div>

                    <div className="flex items-center justify-between mb-8 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                      <div className="flex items-center gap-3.5">
                        <div className="w-[44px] h-[44px] rounded-full overflow-hidden bg-gray-100">
                          <img src={logoLogin} alt="User" className="w-full h-full object-cover scale-150" />
                        </div>
                        <div>
                          <div className="font-bold text-[15px] text-[#1A1A1A]">Hasith J Wickramasinghe</div>
                          <div className="text-[12px] text-gray-400 font-medium mt-0.5">SEREMP00045</div>
                        </div>
                      </div>
                      <a href="#" className="text-[#0084FF] text-[13px] font-semibold hover:underline">See Bio+</a>
                    </div>

                    <div className="mb-6">
                      <div className="text-[12px] text-gray-400 font-bold uppercase tracking-widest mb-4">Job Details</div>
                      <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                        <div>
                          <div className="text-[12px] text-gray-500 font-medium mb-1.5">Job Category</div>
                          <div className="font-bold text-[15px] text-[#1A1A1A]">Welder</div>
                        </div>
                        <div>
                          <div className="text-[12px] text-gray-500 font-medium mb-1.5">Budget</div>
                          <div className="font-bold text-[15px] text-[#1A1A1A]">AUD$ 40.00</div>
                        </div>
                        <div>
                          <div className="text-[12px] text-gray-500 font-medium mb-1.5">Service Frequency</div>
                          <div className="font-bold text-[15px] text-[#1A1A1A]">Aug 17 - Aug 22</div>
                        </div>
                        <div>
                          <div className="text-[12px] text-gray-500 font-medium mb-1.5">Time</div>
                          <div className="font-bold text-[15px] text-[#1A1A1A]">07.00 PM - 10.00 PM</div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 border-t border-gray-200 pt-6">
                      <div>
                        <div className="text-[12px] text-gray-500 font-medium mb-2">About Job</div>
                        <div className="text-[14px] font-medium leading-relaxed text-[#1A1A1A]">
                          I want to hire a welder for my rapir my gate.
                        </div>
                      </div>

                      <div>
                        <div className="text-[12px] text-gray-500 font-medium mb-2">Location</div>
                        <div className="relative h-[90px] rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
                          {/* Simulated Map Background */}
                          <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDEwaDQwdk0wIDIwaDQwdk0wIDMwaDQwdk0xMCAwdjQwbTIwLTQwdjQwbTEwLTQwdjQwIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIuMiIvPjwvc3ZnPg==')]"></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 shadow-sm border border-gray-100">
                              <MapPin className="w-4 h-4 text-red-500 fill-current" />
                              <span className="text-[11px] font-bold text-[#001A41]">Job ID : SERJ0004514</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

            </div>
          </section>
        </main>
      )}
    </div>
  )
}

export default App
