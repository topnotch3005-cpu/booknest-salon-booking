
function AdminHeader(){
    return(
        <div className="flex justify-between items-center w-full p-4">
            <div className="bg-gray-400 rounded-[8px] p-2">
                <input placeholder="Search..." />
            </div>
            <div className="flex items-center gap-4">
                <div></div>
                <div className="flex items-center gap-4">
                    <div className="bg-black text-white py-1 px-2 rounded-full">A</div>
                    <a>Admin</a>
                </div>
            </div>
        </div>
    )
}

export default AdminHeader;