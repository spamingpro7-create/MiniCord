import logo from "../assets/discord_logo.svg";
import { MenuIcon } from "@heroicons/react/outline";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, provider } from "../firebase";
import { useHistory } from "react-router-dom";

const Header = () => {
    const [user] = useAuthState(auth);
    const history = useHistory();

    const signIn = (e) => {
        e.preventDefault();
        // For now, we bypass actual login so you can see your app
        history.push("/channels");
    };

    return (
        <header className='flex items-center justify-between py-4 px-6 bg-discord_blue'>
            <a href='/'>
                <h1 className='text-white font-bold text-2xl tracking-tight'>
                    Mini<span className='text-[#5865F2]'>Cord</span>
                </h1>
            </a>

            <div className='hidden mt-4 lg:flex space-x-6 text-white'>
                <a href='#' className='link'>Download</a>
                <a href='#' className='link'>Nitro</a>
                <a href='#' className='link'>Safety</a>
                <a href='#' className='link'>Support</a>
            </div>

            <div className='flex space-x-4'>
                <button
                    className='bg-white p-2 rounded-full text-xs md:text-sm px-5 focus:outline-none hover:shadow-2xl hover:text-discord_blurple transition duration-200 ease-in-out whitespace-nowrap font-medium'
                    onClick={signIn}
                >
                    {!user ? "Login" : "Open MiniCord"}
                </button>
                <MenuIcon className='h-9 text-white cursor-pointer lg:hidden' />
            </div>
        </header>
    );
};

export default Header;