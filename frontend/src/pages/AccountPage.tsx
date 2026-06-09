import useContextData from "@/context/store"


const AccountPage = () => {
    const {user}=useContextData()
  return (
   <div className="min-h-screen flex flex-col items-center justify-center">
        Account Page---- {JSON.stringify(user)}
   </div>
  )
}

export default AccountPage