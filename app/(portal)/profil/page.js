"use client"

import {useState} from "react"
import {UserRound} from "lucide-react"

export default function ProfilPage() {
    const [form, setForm] = useState({
        Username: "Nama Pengguna",
        email: "user@gmail.com",
    })

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        
    }
    //API

    return (
        <div className="flex h-full min-h-0 flex items-center justify-center bg-slate-50 p-6 ">
            <div className="relative w-full max-w-md pt-15">
                <div className="absolute -top-0 left-1/2 -translate-x-1/2 z-10 w-30 h-30 rounded-full border-[5px] border-[#090e9b] bg-[#f5f5ff] flex items-center justify-center">
                    <UserRound size={48} strokeWidth={2} className="text-[#21134d]"/>
                </div>
                <div className="w-full bg-[#090e9b] rounded-2xl shadow-lg shadow-[#000000]/30 px-5 sm:px-8 pt-16 pb-8">
                    <form onSubmit={handleSubmit}>
                        <div className="w-full space-y-4">
                            <label htmlFor="username" className="block text-white font-bold mb-2">
                                Username
                            </label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                value={form.Username}
                                onChange={handleChange}
                                className="block w-full box-border h-12 bg-[#f5f5ff] text-[#21134d] border border-[#21134d] rounded-xl shadow-lg shadow-[#000000]/20 px-4 text-left focus:outline-none focus:ring-2 focus:ring-blue-300"
                            />
                        </div>
                        
                        <div className="w-full mt-4">
                            <label htmlFor="email" className="block text-white font-bold mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                className="block w-full box-border h-12 bg-[#f5f5ff] text-[#21134d] border border-[#21134d] rounded-xl shadow-lg shadow-[#000000]/20 px-4 text-left focus:outline-none focus:ring-2 focus:ring-blue-300"
                            />
                        </div>
                        <div className="w-full flex justify-between mt-4">
                        <button
                            type="logout"
                            className="bg-[#f5f5ff] text-[#21134d] font-bold shadow-lg shadow-[#000000]/20 py-2 px-4 rounded-lg hover:bg-[#0000f0] hover:text-white transition duration=300 mt-4"
                        >
                            Logout
                        </button>
                         <button
                            type="back"
                            className="bg-[#f5f5ff] text-[#21134d] font-bold shadow-lg shadow-[#000000]/20 py-2 px-4 rounded-lg hover:bg-[#0000f0] hover:text-white transition duration=300 mt-4"
                        >
                            Kembali
                        </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
