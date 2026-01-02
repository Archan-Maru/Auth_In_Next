"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";


export default function VerifyEmailPage() {

    const [token, setToken] = useState("");
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState(false);

    const verifyUserEmail = async () => {
        try {
            await axios.post('/api/users/verifyemail', {token})
            setVerified(true);
        } catch (error:any) {
            setError(true);
            console.log(error.reponse.data);
            
        }

    }

    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        setToken(urlToken || "");
    }, []);


    useEffect(() => {
        if(token.length > 0) {
            verifyUserEmail();
        }
    }, [token]);

    return(
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-white mb-2">Verify Email</h1>
                        <p className="text-slate-300 text-sm">Confirming your email address</p>
                    </div>

                    {/* Token Display */}
                    {!verified && !error && (
                        <div className="mb-6">
                            <div className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-center">
                                <div className="animate-pulse text-slate-300">
                                    Verifying your email...
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Success State */}
                    {verified && (
                        <div className="space-y-6">
                            <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-6 text-center">
                                <div className="text-green-400 text-5xl mb-3">✓</div>
                                <h2 className="text-2xl font-bold text-green-300 mb-2">Email Verified!</h2>
                                <p className="text-green-200 text-sm">Your email has been successfully verified</p>
                            </div>
                            <Link
                                href="/login"
                                className="block w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 transform hover:scale-105 text-center"
                            >
                                Go to Login
                            </Link>
                        </div>
                    )}

                    {/* Error State */}
                    {error && (
                        <div className="space-y-6">
                            <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-6 text-center">
                                <div className="text-red-400 text-5xl mb-3">✕</div>
                                <h2 className="text-2xl font-bold text-red-300 mb-2">Verification Failed</h2>
                                <p className="text-red-200 text-sm">The verification link is invalid or has expired</p>
                            </div>
                            <Link
                                href="/signup"
                                className="block w-full bg-gradient-to-r from-slate-500 to-slate-600 hover:from-slate-600 hover:to-slate-700 text-white font-semibold py-3 rounded-lg transition duration-200 transform hover:scale-105 text-center"
                            >
                                Back to Signup
                            </Link>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <p className="text-center text-slate-400 text-xs mt-6">
                    {token ? "Processing your verification token" : "No verification token found"}
                </p>
            </div>
        </div>
    )

}