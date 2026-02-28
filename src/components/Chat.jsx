import {
    BellIcon,
    ChatIcon,
    EmojiHappyIcon,
    GiftIcon,
    HashtagIcon,
    InboxIcon,
    PlusCircleIcon,
    QuestionMarkCircleIcon,
    SearchIcon,
    UsersIcon,
} from "@heroicons/react/solid";
import { useState, useRef } from "react";

const Chat = () => {
    const chatRef = useRef(null);
    const [input, setInput] = useState("");
    
    // Fake data for your MiniCord demo
    const channelName = "general"; 
    const [messages, setMessages] = useState([
        {
            id: 1,
            message: "Welcome to MiniCord! This is the start of the #general channel.",
            name: "MiniCord Bot",
            photoURL: "https://rb.gy/p0m0iz",
            timestamp: "Today at 12:00 PM"
        },
        {
            id: 2,
            message: "The Reels feature is coming soon! Stay tuned.",
            name: "Developer",
            photoURL: "https://rb.gy/qidcpp",
            timestamp: "Today at 12:05 PM"
        }
    ]);

    const sendMessage = (e) => {
        e.preventDefault();
        if (input !== "") {
            setMessages([...messages, {
                id: Date.now(),
                message: input,
                name: "You (MiniCord User)",
                photoURL: "https://rb.gy/p0m0iz",
                timestamp: "Just now"
            }]);
            setInput("");
            // Auto-scroll to bottom
            chatRef.current?.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className='flex flex-col h-screen bg-[#36393f]'>
            {/* Chat Header */}
            <header className='flex items-center justify-between space-x-5 border-b border-gray-900 p-4 -mt-1 shadow-sm'>
                <div className='flex items-center space-x-1'>
                    <HashtagIcon className='h-6 text-[#72767d]' />
                    <h4 className='text-white font-bold'>{channelName}</h4>
                </div>
                <div className='flex space-x-3'>
                    <BellIcon className='icon' />
                    <ChatIcon className='icon' />
                    <UsersIcon className='icon' />
                    <div className='flex bg-[#202225] text-xs p-1 rounded-md'>
                        <input
                            type='text'
                            placeholder='Search'
                            className='bg-transparent focus:outline-none text-white pl-1 placeholder:text-[#72767d]'
                        />
                        <SearchIcon className='h-4 text-[#72767d] mr-1' />
                    </div>
                    <InboxIcon className='icon' />
                    <QuestionMarkCircleIcon className='icon' />
                </div>
            </header>

            {/* Message Area */}
            <main className='flex-grow overflow-y-scroll scrollbar-hide p-4'>
                {messages.map((msg) => (
                    <div key={msg.id} className="flex items-center p-3 hover:bg-[#32353b] group rounded-lg">
                        <img src={msg.photoURL} alt="" className="h-10 w-10 rounded-full mr-4 cursor-pointer" />
                        <div className="flex flex-col">
                            <div className="flex items-center space-x-2">
                                <h4 className="text-white font-semibold text-sm hover:underline cursor-pointer">{msg.name}</h4>
                                <span className="text-[#72767d] text-xs">{msg.timestamp}</span>
                            </div>
                            <p className="text-[#dcddde] text-sm">{msg.message}</p>
                        </div>
                    </div>
                ))}
                <div ref={chatRef} className='pb-10' />
            </main>

            {/* Input Bar */}
            <div className='flex items-center p-2 bg-[#40444b] mx-5 mb-7 rounded-lg'>
                <PlusCircleIcon className='icon mr-4' />
                <form className='flex-grow'>
                    <input
                        type='text'
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={`Message #${channelName} on MiniCord`}
                        className='bg-transparent text-[#dcddde] focus:outline-none w-full text-sm placeholder:text-[#72767d]'
                    />
                    <button hidden type='submit' onClick={sendMessage}>Send</button>
                </form>
                <div className="flex space-x-3 mr-2">
                    <GiftIcon className='icon' />
                    <EmojiHappyIcon className='icon' />
                </div>
            </div>
        </div>
    );
};

export default Chat;
