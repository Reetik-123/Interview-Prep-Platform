import React, { useState } from 'react'
import { BsRobot } from "react-icons/bs";
import { IoSparkles } from "react-icons/io5";
import { motion } from "motion/react"
import axios from 'axios';
import { ServerUrl } from '../App';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';

function Auth({isModel = false}) {
    const dispatch = useDispatch()
    const [isLogin, setIsLogin] = useState(true)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    })
    const [loading, setLoading] = useState(false)

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup'
            const payload = isLogin 
                ? { email: formData.email, password: formData.password }
                : formData

            const result = await axios.post(ServerUrl + endpoint, payload, { withCredentials: true })
            dispatch(setUserData(result.data))
        } catch (error) {
            console.log(error)
            dispatch(setUserData(null))
            alert(error.response?.data?.message || 'Authentication failed')
        } finally {
            setLoading(false)
        }
    }
  return (
    <div className={`
      w-full 
      ${isModel ? "py-4" : "min-h-screen bg-[#f3f3f3] flex items-center justify-center px-6 py-20"}
    `}>
        <motion.div 
        initial={{opacity:0 , y:-40}} 
        animate={{opacity:1 , y:0}} 
        transition={{duration:1.05}}
        className={`
        w-full 
        ${isModel ? "max-w-md p-8 rounded-3xl" : "max-w-lg p-12 rounded-[32px]"}
        bg-white shadow-2xl border border-gray-200
      `}>
            <div className='flex items-center justify-center gap-3 mb-6'>
                <div className='bg-black text-white p-2 rounded-lg'>
                    <BsRobot size={18}/>
                </div>
                <h2 className='font-semibold text-lg'>InterviewIQ.AI</h2>
            </div>

            <h1 className='text-2xl md:text-3xl font-semibold text-center leading-snug mb-4'>
                {isLogin ? 'Sign In' : 'Sign Up'} with
                <span className='bg-green-100 text-green-600 px-3 py-1 rounded-full inline-flex items-center gap-2'>
                    <IoSparkles size={16}/>
                    AI Smart Interview
                </span>
            </h1>

            <p className='text-gray-500 text-center text-sm md:text-base leading-relaxed mb-8'>
                {isLogin ? 'Sign in to start AI-powered mock interviews' : 'Create an account to start AI-powered mock interviews'},
                track your progress, and unlock detailed performance insights.
            </p>

            <form onSubmit={handleSubmit} className='space-y-4'>
                {!isLogin && (
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>Name</label>
                        <input
                            type='text'
                            name='name'
                            value={formData.name}
                            onChange={handleInputChange}
                            required={!isLogin}
                            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500'
                            placeholder='Enter your name'
                        />
                    </div>
                )}
                
                <div>
                    <label className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
                    <input
                        type='email'
                        name='email'
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500'
                        placeholder='Enter your email'
                    />
                </div>

                <div>
                    <label className='block text-sm font-medium text-gray-700 mb-1'>Password</label>
                    <input
                        type='password'
                        name='password'
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                        className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500'
                        placeholder='Enter your password'
                    />
                </div>

                <motion.button 
                type='submit'
                disabled={loading}
                whileHover={{opacity:0.9 , scale:1.03}}
                whileTap={{opacity:1 , scale:0.98}}
                className='w-full flex items-center justify-center gap-3 py-3 bg-black text-white rounded-full shadow-md disabled:opacity-50'>
                    {loading ? 'Loading...' : (isLogin ? 'Sign In' : 'Sign Up')}
                </motion.button>
            </form>

            <div className='text-center mt-4'>
                <button
                    onClick={() => setIsLogin(!isLogin)}
                    className='text-sm text-gray-600 hover:text-gray-800'
                >
                    {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
                </button>
            </div>
        </motion.div>
    </div>
  )
}

export default Auth
