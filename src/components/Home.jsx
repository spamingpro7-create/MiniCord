import {
    ChevronDownIcon,
    CogIcon,
    MicrophoneIcon,
    PhoneIcon,
    PlusIcon,
} from "@heroicons/react/outline";
import React, { useState } from "react";
import Channel from "./Channel";
import Chat from "./Chat";
import ServerIcon from "./ServerIcon";

const Home = () => {
    // Fake user data so the app doesn't crash without Firebase
    const user = {
        displayName: "MiniCord User",
        photoURL: "https://rb.gy/p0m0iz",
        uid: "123456"
    };

    // Fake channels list for now
    const [channels, setChannels] = useState([
        { id: "1", data: () => ({ channelName: "welcome" }) },
        { id: "2", data: () => ({ channelName: "general" }) },
        { id: "3", data: () => ({ channelName: "reels-chat" }) },
    ]);

    const handleAddChannel = () => {
        const name = prompt("Enter a new channel name");
        if (name) {
            setChannels([...channels, { id: Date.now().toString(), data: () => ({ channelName: name }) }]);
        }
    };

    return (
        <div className='flex h-screen'>
            {/* Server Sidebar */}
            <div className='flex flex-col space-y-3 bg-[#202225] p-3 min-w-max'>
                <div className='server-default hover:bg-[#5865F2] group transition-all duration-200'>
                    <h1 className="text-white font-bold text-xl">M</h1>
                </div>
                <hr className='border-gray-700 border w-8 mx-auto' />
                <ServerIcon image='https://rb.gy/qidcpp' />
                <ServerIcon image='https://rb.gy/zxo0lz' />
                
                <div className='server-default hover:bg-[#3ba55e] group cursor-pointer' onClick={() => alert("Add a new server!")}>
                    <PlusIcon className='text-[#3ba55e] h-7 group-hover:text-white' />
                </div>
            </div>

            {/* Channels Sidebar */}
            <div className='bg-[#2f3136] flex flex-col min-w-[240px]'>
                <h2 className='flex text-white font-bold text-sm items-center justify-between border-b border-gray-900 p-4 hover:bg-[#34373c] cursor-pointer'>
                    MiniCord Official
                    <ChevronDownIcon className='h-5 ml-2' />
                </h2>
                
                <div className='text-[#8e9297] flex-grow overflow-y-scroll scrollbar-hide'>
                    <div className='flex items-center p-2 mt-2 mb-1'>
                        <ChevronDownIcon className='h-3 mr-2' />
                        <h4 className='font-semibold text-xs uppercase'>Text Channels</h4>
                        <PlusIcon
                            onClick={handleAddChannel}
                            className='h-5 ml-auto cursor-pointer hover:text-white'
                        />
                    </div>
                    <div className='flex flex-col space-y-1 px-2'>
                        {channels.map((channel) => (
                            <Channel
                                key={channel.id}
                                id={channel.id}
                                channelName={channel.data().channelName}
                            />
                        ))}
                    </div>
                </div>

                {/* User Profile Bar */}
                <div className='bg-[#292b2f] p-2 flex justify-between items-center'>
                    <div className='flex items-center space-x-2'>
                        <img src={user.photoURL} className='h-8 w-8 rounded-full cursor-pointer hover:opacity-80' alt='' />
                        <div className="flex flex-col">
                            <h4 className='text-white text-xs font-bold leading-tight'>{user.displayName}</h4>
                            <span className='text-[#b9bbbe] text-[10px]'>#0001</span>
                        </div>
                    </div>
                    <div className='text-gray-400 flex items-center space-x-1'>
                        <MicrophoneIcon className='h-5 p-1 hover:bg-[#3a3c43] hover:text-white rounded cursor-pointer' />
                        <PhoneIcon className='h-5 p-1 hover:bg-[#3a3c43] hover:text-white rounded cursor-pointer' />
                        <CogIcon className='h-5 p-1 hover:bg-[#3a3c43] hover:text-white rounded cursor-pointer' />
                    </div>
                </div>
            </div>

            {/* Main Chat Area */}
            <div className='bg-[#36393f] flex-grow'>
                <Chat />
            </div>
        </div>
    );
};

export default Home;