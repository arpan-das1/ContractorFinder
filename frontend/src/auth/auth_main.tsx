import { useState } from 'react'
import './auth_main.css'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Login from './login';
import SignUp from './sign_up';



const Auth = () => {
    const [inLogin, setInLogIn] = useState(true);
    const navigate = useNavigate();
    return (
        <>
            <div className='auth_bg_pl' />
            <div className='auth_root'>
                <div className='auth_box'>
                    <div className='auth_box_pl'>
                        <div className='auth_box_sideNav'>
                            <div className='auth_box_pl_d0' />
                            <div className='auth_box_pl_d1'>
                                <div className={`auth_box_pl_d11 ${(inLogin) ? 'auth_box_pl_d11_active' : ''}`} />
                                <div className={`auth_box_sideNav_button ${(inLogin) ? 'auth_box_sideNav_button_active' : ''}`}
                                    onClick={() => {
                                        setInLogIn(true);
                                        navigate('/auth/login');
                                    }}>LOGIN</div>
                                <div className={`auth_box_pl_d12 ${(inLogin) ? 'auth_box_pl_d12_active_l' : 'auth_box_pl_d12_active_s'}`}></div>
                                <div className={`auth_box_sideNav_button ${(inLogin) ? '' : 'auth_box_sideNav_button_active'}`}
                                    onClick={() => {
                                        setInLogIn(false);
                                        navigate('/auth/sign_up');
                                    }}>SIGN UP</div>
                                <div className={`auth_box_pl_d13 ${(inLogin) ? '' : 'auth_box_pl_d13_active'}`} />
                            </div>
                        </div>
                    </div>
                    <div className='auth_box_pr'>
                        <div className='auth_box_pr_subBox'>
                            <div className='auth_emptyBox_0' />
                            <div className='auth_emptyBox_1' />
                            <div className='auth_emptyBox_2' />
                            <div className='auth_emptyBox_3' />
                            <Routes>
                                <Route path='/' element={<Navigate to={'/auth/login'} replace />} />
                                <Route path='login' element={<Login />} />
                                <Route path='sign_up' element={<SignUp />} />
                            </Routes>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Auth