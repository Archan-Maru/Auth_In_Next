"use client";
import axios from "axios";
import Link from "next/link";
import React, {useState} from "react";
import {toast} from "react-hot-toast";
import {useRouter} from "next/navigation";


export default function ProfilePage() {
    const router = useRouter()
    const [data, setData] = useState("nothing")
    const logout = async () => {
        try {
            await axios.get('/api/users/logout')
            toast.success('Logout successful')
            router.push('/login')
        } catch (error:any) {
            console.log(error.message);
            toast.error(error.message)
        }
    }

    const getUserDetails = async () => {
        const res = await axios.get('/api/users/me')
        console.log(res.data);
        setData(res.data.data._id)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-white mb-2">Profile</h1>
                        <p className="text-slate-300 text-sm">Manage your account</p>
                    </div>

                    {/* User ID Section */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-slate-200 mb-2">
                            User ID
                        </label>
                        <div className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white break-all">
                            {data === 'nothing' ? (
                                <span className="text-slate-400">Click "Get User Details" to load</span>
                            ) : (
                                <Link href={`/profile/${data}`} className="text-blue-400 hover:text-blue-300 transition">
                                    {data}
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="space-y-3">
                        <button
                            onClick={getUserDetails}
                            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 rounded-lg transition duration-200 transform hover:scale-105"
                        >
                            Get User Details
                        </button>

                        <button
                            onClick={logout}
                            className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-3 rounded-lg transition duration-200 transform hover:scale-105"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-slate-400 text-xs mt-6">
                    Your account is secure and protected
                </p>
            </div>
        </div>
    )
}