import React, { useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../App';
import { toast } from 'react-toastify'

const Login = ({ setToken }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            const response = await axios.post(backendUrl + '/api/user/admin', { email, password });
            if (response.data.success) {
                setToken(response.data.token);                
            }else{
                toast.error(response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

  return (
    <div className='flex min-h-screen items-center justify-center w-full'>
        <div className='bg-white shadow-xl rounded-xl px-8 py-6 max-w-md'>
            <h1 className='text-2xl font-bold mb-4'>Admin Panel</h1>
            <form onSubmit={onSubmitHandler}>
                <div className='mb-4 min-w-72'>
                    <p className='text-sm font-medium text-gray-700 mb-2'>Email Address</p>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} className='w-full px-4 py-2 border border-gray-300 outline-none rounded-lg' type="email" placeholder='Enter your Email' required/>
                </div>
                <div className='mb-4 min-w-72'>
                    <p className='text-sm font-medium text-gray-700 mb-2'>Password</p>
                    <input value={password} onChange={(e) => setPassword(e.target.value)} className='w-full px-4 py-2 border border-gray-300 outline-none rounded-lg' type="password" placeholder='Enter your Password' required/>
                </div>
                <button type='submit' className='mt-4 w-full bg-black text-white py-2 px-4 rounded-lg'>Login</button>
            </form>

        </div>
    </div>
  )
}

export default Login