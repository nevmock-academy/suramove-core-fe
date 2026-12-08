"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { UserRound, Pencil, Save } from "lucide-react"
import { getUser, clearAuthSession } from "@/lib/auth-session"

export default function ProfilPage() {
    const router = useRouter()

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [isEditing, setIsEditing] = useState(false)
    const [error, setError] = useState("")
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

    useEffect(() => {
        const user = getUser()
        
        if (user) {
            setEmail(user.email || "")
            setUsername(user.name || user.username || "")
        }
    }, [])

    const handleChange = (e) => {
        setUsername(e.target.value)
        if (error) setError("")
    }

    const handleEdit = () => {
        setError("")
        setIsEditing(true)
    }

    const handleSave = () => {
        if (!username.trim()) {
            setError("Nama pengguna tidak boleh kosong!")
            return
        }

        const user = getUser()
        if (user) {
            const updatedUser = { ...user, name: username.trim() }
            localStorage.setItem("user", JSON.stringify(updatedUser))
        }

        setError("")
        setIsEditing(false)
    }

    const handleLogout = () => {
        setShowLogoutConfirm(true)
    }

    const handleConfirmLogout = () => {
        clearAuthSession()
        
        window.location.href = "/login"
    }

    const handleCancelLogout = () => {
        setShowLogoutConfirm(false) 
    }

    const handleBack = () => {
        router.replace("/dashboard")
    }

    return (
        <div className="flex h-full min-h-0 items-center justify-center bg-slate-50 p-6">
            <div className="relative w-full max-w-md pt-15">

                {/* Foto Profil */}
                <div className="absolute top-0 left-1/2 z-10 flex h-30 w-30 -translate-x-1/2 items-center justify-center rounded-full border-[5px] border-[#090e9b] bg-[#f5f5ff]">
                    <UserRound
                        size={48}
                        strokeWidth={2}
                        className="text-[#21134d]"
                    />
                </div>

                {/* Form Profil */}
                <div className="w-full rounded-2xl bg-[#090e9b] px-5 pt-16 pb-8 shadow-lg shadow-black/30 sm:px-8">

                    <div className="w-full space-y-4">

                        {/* USERNAME */}
                        <div>
                            <label
                                htmlFor="username"
                                className="mb-2 block font-bold text-white"
                            >
                                Nama Pengguna
                            </label>

                            <div className="relative">
                                <input
                                    type="text"
                                    id="username"
                                    name="username"
                                    placeholder="Masukkan nama pengguna"
                                    value={username}
                                    onChange={handleChange}
                                    readOnly={!isEditing}
                                    aria-invalid={!!error}
                                    aria-describedby={error ? "username-error" : undefined}
                                    className={`block h-12 w-full rounded-xl bg-[#f5f5ff] px-4 pr-14 text-[#21134d] shadow-lg shadow-black/20 transition focus:outline-none ${
                                        error
                                            ? "border-2 border-red-400 ring-2 ring-red-300"
                                            : isEditing
                                            ? "border-2 border-[#00b4ff] ring-2 ring-[#00b4ff]/40"
                                            : "border border-[#21134d]"
                                    }`}
                                />

                                {/* BUTTON EDIT / SAVE */}
                                <button
                                    type="button"
                                    onClick={isEditing ? handleSave : handleEdit}
                                    className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-lg p-2 text-[#21134d] transition hover:bg-[#dadaff]"
                                    aria-label={
                                        isEditing ? "Simpan username" : "Edit username"
                                    }
                                >
                                    {isEditing ? (
                                        <Save size={20} />
                                    ) : (
                                        <Pencil size={20} />
                                    )}
                                </button>
                            </div>

                            {/* PESAN ERROR */}
                            {error && (
                                <p
                                    id="username-error"
                                    role="alert"
                                    className="mt-2 text-sm font-medium text-red-200"
                                >
                                    {error}
                                </p>
                            )}
                        </div>

                        {/* EMAIL */}
                        <div>
                            <p className="mb-2 block font-bold text-white">Email</p>

                            <div className="flex h-12 w-full items-center rounded-xl border border-[#21134d] bg-gray-200 px-4 text-gray-500 shadow-lg shadow-black/20">
                                <span className="truncate" title={email}>
                                    {email || "-"}
                                </span>
                            </div>
                        </div>

                    </div>

                    {/* TOMBOL */}
                    <div className="mt-4 flex justify-between">
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="mt-4 rounded-lg bg-[#f5f5ff] px-4 py-2 font-bold text-[#21134d] shadow-lg shadow-black/20 transition duration-300 hover:bg-[#0000f0] hover:text-white"
                        >
                            Keluar
                        </button>

                        <button
                            type="button"
                            onClick={handleBack}
                            className="mt-4 rounded-lg bg-[#f5f5ff] px-4 py-2 font-bold text-[#21134d] shadow-lg shadow-black/20 transition duration-300 hover:bg-[#0000f0] hover:text-white"
                        >
                            Kembali
                        </button>
                    </div>

                </div>
            </div>

            {/* KONFIRMASI KELUAR */}
            {showLogoutConfirm && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                    onClick={handleCancelLogout}
                    onKeyDown={(e) => e.key === "Escape" && handleCancelLogout()}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="logout-title"
                        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2
                            id="logout-title"
                            className="text-lg font-bold text-[#21134d]"
                        >
                            Keluar dari akun?
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Anda perlu masuk kembali untuk mengakses akun ini.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={handleCancelLogout}
                                autoFocus
                                className="rounded-lg bg-[#f5f5ff] px-4 py-2 font-bold text-[#21134d] transition hover:bg-[#dadaff]"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                onClick={handleConfirmLogout}
                                className="rounded-lg bg-red-600 px-4 py-2 font-bold text-white transition hover:bg-red-700"
                            >
                                Keluar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}