import { useState,useMemo} from "react"
import AdminHeader from "../adminComponents.tsx/adminHeader"
import AdminPageHeader from "../adminComponents.tsx/adminPageHeader"
import { useServices } from "../hooks/useServices"
import { useBookings } from "../hooks/useBookings"
import { useCustomers } from "../hooks/useCustomer"
import { AreaChart,Area, XAxis, YAxis, PieChart, Pie, Cell,Legend, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#3b82f6", "#ef4444", "#78716c", "#ec4899", "#14b8a6"];

function DashBoard(){

    const[showForm, setShowForm] = useState(false)
    

    const { servicesList, loading: servicesLoading, error: servicesError } = useServices();
const { bookingList, loading: bookingsLoading, error: bookingsError } = useBookings();
const { customerList, loading: customersLoading, error: customersError } = useCustomers();

 const totalEarning = bookingList.reduce(
  (sum, b) => sum + Number(b.price), 0
);

const bookingData = useMemo(() => {
  if (bookingList.length === 0) return [];

  const counts: Record<string, number> = {};
  bookingList.forEach((b) => {
    const day = b.createdAt.slice(0, 10);
    counts[day] = (counts[day] || 0) + 1;
  });

  const days = Object.keys(counts).sort();
  const start = new Date(days[0] + "T00:00:00Z");
  const end = new Date(days[days.length - 1] + "T00:00:00Z");

  const result: { date: string; booking: number }[] = [];
  for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    const key = d.toISOString().slice(0, 10);

    const label = d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
    })
    result.push({ date: label, booking: counts[key] || 0 });
  }
  return result;
}, [bookingList]);

const categoryData = useMemo(() => {
  const counts: Record<string, number> = {};
  servicesList.forEach((s) => {
    counts[s.category] = (counts[s.category] || 0) + 1;
  });
  return Object.entries(counts).map(([name, value]) => ({ name, value }));
}, [servicesList]);

const total = categoryData.reduce((sum,d) => sum + d.value, 0)
 

if (servicesLoading || bookingsLoading || customersLoading) return <p>Loading...</p>
if (servicesError) return <p>Error... {servicesError}</p>
if (bookingsError) return <p>Error... {bookingsError}</p>
if (customersError) return <p>Error... {customersError}</p>


    return(
        <div className="flex flex-1 flex-col w-full overflow-auto">
            <AdminHeader />
            <section className="flex justify-between items-center py-2 px-4">
                <AdminPageHeader heading1="Welcome back, Admin" heading2="Here's what's happening with your salon today" />
                <div onClick={() => setShowForm(!showForm)} className="bg-[var(--primary)] text-white p-2 rounded-[4px] flex justify-center items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    <a>Add Service</a>
                </div>
            </section>
            <section className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] p-2 px-4 gap-2">
                <div className="flex gap-2 items-center border rounded-[8px] p-4">
                    <div className="flex justify-center items-center rounded-full bg-orange-400 p-2 text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-days preview-icon"><path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/></svg>
                    </div>
                    <div>
                        <p className="font-semibold text-lg">{bookingList.length}</p>
                        <a>Total Bookings</a>
                    </div>
                </div>
                <div className="flex gap-2 items-center border rounded-[8px] p-2">
                    <div className="flex justify-center items-center rounded-full bg-red-400 border border-red-800 p-2 text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users preview-icon"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>
                    </div>
                    <div>
                        <p className="font-semibold text-lg">{customerList.length}</p>
                        <a>Total Customers</a>
                    </div>
                </div>
                <div className="flex gap-2 items-center border rounded-[8px] p-2">
                    <div className="flex justify-center items-center rounded-full bg-[var(--primary)] p-2 text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-scissors preview-icon"><circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/></svg>
                    </div>
                    <div>
                        <p className="font-semibold text-lg">{servicesList.length}</p>
                        <a>Service Offered</a>
                    </div>
                </div>
                <div className="flex gap-2 items-center border rounded-[8px] p-2">
                    <div className="flex justify-center items-center rounded-full bg-green-400/100 border border-green-400 p-2 text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-dollar-sign preview-icon"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>
                    </div>
                    <div>
                        <p className="font-semibold text-lg">${totalEarning}</p>
                        <a>Total Earning</a>
                    </div>
                </div>
            </section>
            <section className="grid grid-cols-[2fr_1fr] gap-4 p-4">
                <article className="bg-gray-200 pr-2">
               <ResponsiveContainer width="100%" height={300}>
  <AreaChart data={bookingData}>
    <defs>
      <linearGradient id="bookingFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2563eb" stopOpacity={0.4} />
        <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
      </linearGradient>
    </defs>
    <XAxis dataKey="date" />
    <YAxis allowDecimals={false} />
    <Tooltip />
    <Area
      type="monotone"
      dataKey="booking"
      stroke="#2563eb"
      strokeWidth={3}
      fill="url(#bookingFill)"
    />
  </AreaChart>
</ResponsiveContainer>
                </article>
                <article className="bg-gray-200">
                    <PieChart width="100%" height={300}>
  <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={100} label ={({ value }) => total ? `${(((value as number) / total) * 100).toFixed(0)}%` : "0%"}>
    {categoryData.map((_, i) => (
      <Cell key={i} fill={COLORS[i % COLORS.length]} />
    ))}
  </Pie>
  <Tooltip formatter={(v, name) => [`${v} bookings`, name]}  />
  <Legend />
</PieChart>
                </article>
            </section>
             <section className="flex flex-col gap-2 p-2">
        {bookingList.length !== 0 && <div className="flex bg-gray-400 p-2">
                <div className="flex-1 font-bold">
                    <a>SNo</a>
                </div>
                <div className="flex-1 font-bold">
                    <a>Customer</a>
                </div>
                <div className="flex-1 font-bold">
                    <a>Service</a>
                </div>
                <div className="flex-1 font-bold">
                    <a>Staff</a>
                </div>
                <div className="flex-1 font-bold">
                    <a>Date & Time</a>
                </div>
                <div className="flex-1 font-bold">
                    <a>Status</a>
                </div>
                <div className="flex-1 font-bold">
                    <a>Action</a>
                </div>
            </div>}
            {bookingList.length === 0 ?
            <a>No Appointments</a> :
            bookingList.map((u,i) =>(
            <div className="flex items-center p-2">
                <div className="flex-1">
                    <a>{i+1}</a>
                </div>
                <div className="flex-1">
                    <a>{u.customer}</a>
                </div>
                <div className="flex-1">
                    <a>{u.service}</a>
                </div>
                <div className="flex-1">
                    <a>{u.staff}</a>
                </div>
                <div className="flex-1 flex flex-col">
                    <a>{new Date(u.createdAt).toLocaleDateString()}</a>
                    <a>{u.startTime}</a>
                </div>
                <div className="flex-1 flex justify-start items-center">
                    {u.paymentStatus === "paid" && <div className="p-2 rounded-[12px] border border-green-400
                    bg-green-400/10 text-green-700"><a>{u.paymentStatus}</a></div>}
                    {u.paymentStatus === "unpaid" && <div className="p-2 rounded-[12px] border border-red-400
                    bg-red-400/10 text-red-700"><a>{u.paymentStatus}</a></div>}
                </div>
                <div className="flex-1 flex items-center gap-2">
                    <div className="border p-1 rounded-[4px] flex justify-center items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pen preview-icon"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>
                    </div>
                    <div className="border p-1 rounded-[4px] flex justify-center items-center bg-red-300">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </div>
                </div>

            </div>))}
            </section>
        </div>
    )
}

export default DashBoard