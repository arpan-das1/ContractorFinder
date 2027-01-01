import './login.css'
import web_logo from '../assets/web_logo.png';

const Login = () => {
    return (
        <>
            <div className='login_mainBox'>
                <div className='login_main_top_box'>
                    <img src={web_logo} alt='web_logo' />
                    <h1>Welcome Back!</h1>
                    <h3>Nice to see you again! Log in and get back to work.</h3>
                </div>

                <form id='login_form'>
                    <div className='login_form_input_box'>
                        <label htmlFor='email'>Email address</label>
                        <input id='email' type='email' placeholder='example@mail.com' autoComplete='on' autoFocus />
                    </div>
                    <div className='login_form_input_box'>
                        <label htmlFor='pass'>Password</label>
                        <input id='pass' type='password' placeholder='----------' autoComplete='on' minLength={8} maxLength={16} />
                    </div>
                    <div className='login_form_submit_box'>
                        <input type='submit' value={'Login'}></input>
                    </div>

                </form>
                <div className='login_mainBox_textBox_bottom'>
                    <h4>Don't have an account yet? <span>Sign up</span> and join the community!</h4>
                </div>
            </div>
        </>
    )
}

export default Login