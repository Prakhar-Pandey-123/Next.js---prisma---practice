import Link from "next/link";

export default function Home(){
  return(
    <div className="flex justify-center items-center p-4 mx-auto my-auto flex-col  border-2 rounded-lg">
      <div className="text-3xl text-pink-200">
      Medium Application
      </div>
      <div className="flex flex-col p-2 m-2 ">
        <Link className="border border-2-pink p-2 m-2 rounded-md" href="/signup">Sign up</Link>
        <Link className="border border-2-pink p-2 m-2 rounded-md" href="/login">Log in</Link>
      </div>
      </div>
  )
}