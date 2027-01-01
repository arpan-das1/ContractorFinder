import './sign_up.css'
import { ChevronRight } from 'lucide-react'

const SignUp = () => {
    return (
        <>
            <div className='sign_up_mainBox'>
                <div className='sign_up_mainBox_textBox_top'>
                    <h1>Hello, There!</h1>
                    <h3>Happy to have you here. Let's get started!</h3>
                </div>
                <form id='sign_up_form' onSubmit={(e) => {
                    e.preventDefault();
                }}>
                    <div className='sign_up_form_input_box'>
                        <label htmlFor='fn'>First Name</label>
                        <input id='fn' type='text' placeholder='----------' autoComplete='on' autoFocus />
                    </div>
                    <div className='sign_up_form_input_box'>
                        <label htmlFor='ln'>Last Name</label>
                        <input id='ln' type='text' placeholder='----------' autoComplete='on' />
                    </div>
                    <div className='sign_up_form_input_box'>
                        <label htmlFor='un'>User Name</label>
                        <input id='un' type='text' placeholder='----------' autoComplete='on' />
                    </div>
                    <div className='sign_up_form_submit_box'>
                        <button type='submit'>
                            <ChevronRight size={30} />
                        </button>
                    </div>

                </form>
            </div>
        </>
    )
}

export default SignUp