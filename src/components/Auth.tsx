import authImage from '../assets/auth-image.png'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'

const Auth = () => {
  return (
    <div className="font-[Inter] w-full h-screen flex justify-between">
          <div className="w-1/2 flex flex-col items-center justify-center">

          <div className='border-2 border-orange-300 px-20 pt-5 pb-15 rounded-md '>
            <h1 className="text-center mt-10 text-4xl font-bold">Welcome Back</h1>
            <p className="text-gray-400 mt-2">Please login to your account</p>

            <form className="flex flex-col mt-10">
                <Label htmlFor="">Email</Label>
                <Input className="mt-2 border-2 border-orange-300" name="email" id="email" type="email" />
                <Label className="mt-3" htmlFor="">Password</Label>
                <Input className="mt-2 border-2 border-orange-300" type="password" />
                <Button className="h-10 bg-orange-300 mt-10 hover:bg-white hover:border-2 hover:border-orange-300 hover:text-orange-300">Login</Button>

            </form>
            </div>
          </div>

          <div className="w-1/2 h-full flex flex-col items-center justify-center bg-orange-300">
            <h1 className='m-10 text-white text-[70px] font-bold'>Study With Ease.</h1>
             <img className="h-96 " src={authImage} alt="auth-image" />
          </div>
    </div>
  )
}

export default Auth
