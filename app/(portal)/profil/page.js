"use client"

import {useState} from "react"
import Link from "next/link"
import {UserRound} from "lucide-react"

export default function ProfilPage() {
    const [form, setForm] = useState({
        name: "Nama Pengguna",
        username: "username",
        email: "email@example.com",
    })

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        

    //API

    alert("Profil berhasil diperbarui!")
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 ">
            <div className="relative w-full max-w-md pt-15">
                <div className="absolute -top-0 left-1/2 -translate-x-1/2 z-10 w-30 h-30 rounded-full border-[5px] border-[#090e9b] bg-[#f1eaff] flex items-center justify-center">
                    <UserRound size={48} strokewidth={2} ClassName="text-[#21134d]"/>
                </div>
                <div className="bg-[#090e9b] rounded-xl shadow-lg px-15 pt-17 pb-8">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-white font-bold mb-2">
                                Nama
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                className="bg-[#f1eaff] text-[#21134d] placeholder:text-[#21134d] border border-[#21134d] rounded-lg py-2 px-13  focus:outline-none focus:ring-2 focus:ring-blue-500 "
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="username" className="block text-white font-bold mb-2">
                                Username
                            </label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                value={form.username}
                                onChange={handleChange}
                                className="bg-[#f1eaff] text-[#21134d] placeholder:text-[#21134d] border border-[#21134d] rounded-lg py-2 px-13 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-white font-bold mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                className="bg-[#f1eaff] text-[#21134d] placeholder:text-[#21134d] border border-[#21134d] rounded-lg py-2 px-13 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-[#f1eaff] text-[#21134d] font-bold py-2 px-4 rounded-lg hover:bg-[#e0d0ff] transition duration=300 mt-4"
                        >
                            Simpan Perubahan
                        </button>
                         <button
                            type="logout"
                            className="bg-[#f1eaff] text-[#21134d] font-bold py-2 px-4 rounded-lg hover:bg-[#e0d0ff] transition duration=300 mt-4 ml-15"
                        >
                            Logout
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
