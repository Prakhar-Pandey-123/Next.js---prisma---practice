export default function signup(){
    return (
        <div className="flex flex-col justify-center items-center h-screen"> 
            <input placeholder="input a name" className="border-2 rounded-md p-2 m-2" type="text"></input>
            <input className="border-2 rounded-md p-2 m-2"  placeholder="enter password" type="password"></input>
            <button className="border-2 rounded-md p-2 m-2 bg-pink-200 text-black">
                Log in
            </button>
        </div>
    )
}