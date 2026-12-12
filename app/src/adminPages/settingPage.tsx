import { useState } from "react";
import AdminHeader from "../adminComponents.tsx/adminHeader"
import AdminPageHeader from "../adminComponents.tsx/adminPageHeader";

const color = [{color: "bg-blue-800"}
    , {color: "bg-red-800"},
     {color: "bg-stone-800"},
     {color: "bg-pink-800"},
    {color: "bg-teal-800"}]

function SettingPage(){

    const [settingNav, setSettingNav] = useState("general")

    
    return(
         <div className="flex flex-1 flex-col w-full overflow-auto">
            <AdminHeader />
            <section className="flex justify-between items-center py-2 px-4">
                <AdminPageHeader heading1="Settings" heading2="Manage your application settings" />
            </section>
            <section className="flex gap-2">
                <div 
                onClick={() => setSettingNav("general")}
                className={`border p-4 flex-1 flex justify-center items-center rounded-[12px] gap-2 hover:bg-[var(--primary-hover)] ${settingNav === "general" ? "bg-[var(--primary)] text-white" : "bg-white"}`}>
                    <div><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings preview-icon"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg></div>
                    <a>General</a>
                </div>
                <div
                onClick={() => setSettingNav("business")}
                className={`border p-2 flex-1 flex justify-center items-center rounded-[12px] gap-2 hover:bg-[var(--primary-hover)] ${settingNav === "business" ? "bg-[var(--primary)] text-white" : "bg-white"}`}>
                    <div><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building-complex preview-icon"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg></div>
                    <a>Business</a>
                </div>
                <div
                onClick={() => setSettingNav("notification")}
                className={`border p-2 flex-1 flex justify-center items-center rounded-[12px] gap-2 hover:bg-[var(--primary-hover)] ${settingNav === "notification" ? "bg-[var(--primary)] text-white" : "bg-white"}`}>
                    <div><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell preview-icon"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></svg></div>
                    <a>Notification</a>
                </div>
                <div
                onClick={() => setSettingNav("payment")}
                className={`border p-2 flex-1 flex justify-center items-center rounded-[12px] gap-2 hover:bg-[var(--primary-hover)] ${settingNav === "payment" ? "bg-[var(--primary)] text-white" : "bg-white"}`}>
                    <div><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-credit-card preview-icon"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/><path d="M6 14h2"/></svg></div>
                    <a>Payment</a>
                </div>
                <div
                onClick={() => setSettingNav("apperance")}
                className={`border p-2 flex-1 flex justify-center items-center rounded-[12px] gap-2 hover:bg-[var(--primary-hover)] ${settingNav === "apperance" ? "bg-[var(--primary)] text-white" : "bg-white"}`}>
                    <div><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-palette preview-icon"><path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/></svg></div>
                    <a>Appearance</a>
                </div>
            </section>
            <section className="w-full overflow-x-hidden">
                {settingNav === "general" && 
                <section className="mt-8 w-[2000px] p-4 flex gap-4 transition-all duration-300 ease-in-out">
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[70%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">General Settings</p>
                        <a>Basic application settings</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Website Name</a>
                        <input className="border p-2 rounded-[8px]" placeholder="BookNest" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Tagline</a>
                        <input className="border p-2 rounded-[8px]" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Contact Email</a>
                        <input className="border p-2 rounded-[8px]" placeholder="booknest@gmail.com" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Contact Phone</a>
                        <input className="border p-2 rounded-[8px]" placeholder="+91" />
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                  <div className="flex flex-col gap-4 w-[25%]">
                    <div className="flex flex-col gap-4 border p-4 rounded-[8px]">
                        <div className="flex flex-col">
                        <p className="text-lg font-bold">Business Information</p>
                        <a>Your business details</a>
                        </div>
                        <div className="flex flex-col gap-1">
                            <a className="font-semibold">Business Name</a>
                            <input className="border p-2 rounded-[8px]" placeholder="BookNest Salon" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <a className="font-semibold">Address</a>
                            <input className="border p-2 rounded-[8px]" placeholder="123 Beauty Street, New Delhi" />
                        </div>
                    </div>
                     <div className="flex flex-col gap-4 border p-4 rounded-[8px]">
                        <div className="flex flex-col">
                        <p className="text-lg font-bold">Notification</p>
                        <a>Manage notification preferences</a>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                            <div>
                                <p className="font-semibold">Email Notification</p>
                                <a>Receive email for now bookings</a>
                            </div>
                            <input
                        id="isPopularService"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="isPopularService"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-semibold">Appointment Reminders</p>
                                <a>Send reminders to customers</a>
                            </div>
                            <input
                        id="reminder"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="reminder"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[25%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">Payments</p>
                        <a>Configure your payment gateway and settings</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Payment gateway</a>
                        <input className="border p-2 rounded-[8px]" placeholder="Stripe" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Stripe Publishable key</a>
                        <input className="border p-2 rounded-[8px]" placeholder="pk_text_..." />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Stripe Secret Key</a>
                        <input className="border p-2 rounded-[8px]" placeholder="sk_test_..." />
                    </div>
                    <div className="flex justify-between items-center gap-1">
                        <div className="flex flex-col gap-1">
                        <a className="font-semibold">Security Check</a>
                        <a>Check payment gateway before in-use</a>
                        </div>
                        <input
                        id="security"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="security"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[25%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">Appearance</p>
                        <a>Customize the look and feel of your salon panel</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Theme Colour</a>
                        <div className="flex items-center gap-2 p-2">
                            {color.map(c =>(
                                <div className={`${c.color} h-8 w-8 rounded-full`} />
                            ))}
                        </div>

                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Theme</a>
                        <div className="flex gap-4 p-2">
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Dark</a>
                            </div>
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Light</a>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Header Style</a>
                        <div className="flex gap-4 p-2">
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Default</a>
                            </div>
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Minimal</a>
                            </div>
                        </div>
                    </div>
                     <div className="flex justify-between items-center gap-2">
                        <div className="flex flex-col gap-1">
                        <a className="font-semibold">keep default Color</a>
                        <a>restart background color before in-use</a>
                        </div>
                        <input
                        id="color"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="color"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                </section>}
                {settingNav === "business" && 
                <section className="mt-8 p-4 flex gap-4">
                  <div className="flex flex-col gap-4 w-[70%]">
                    <div className="flex flex-col gap-4 border p-4 rounded-[8px]">
                        <div className="flex flex-col">
                        <p className="text-lg font-bold">Business Information</p>
                        <a>Your business details</a>
                        </div>
                        <div className="flex flex-col gap-1">
                            <a className="font-semibold">Business Name</a>
                            <input className="border p-2 rounded-[8px]" placeholder="BookNest Salon" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <a className="font-semibold">Address</a>
                            <input className="border p-2 rounded-[8px]" placeholder="123 Beauty Street, New Delhi" />
                        </div>
                    </div>
                     <div className="flex flex-col gap-4 border p-4 rounded-[8px]">
                        <div className="flex flex-col">
                        <p className="text-lg font-bold">Notification</p>
                        <a>Manage notification preferences</a>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                            <div>
                                <p className="font-semibold">Email Notification</p>
                                <a>Receive email for now bookings</a>
                            </div>
                            <input
                        id="isPopularService"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="isPopularService"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-semibold">Appointment Reminders</p>
                                <a>Send reminders to customers</a>
                            </div>
                            <input
                        id="reminder"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="reminder"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[25%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">General Settings</p>
                        <a>Basic application settings</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Website Name</a>
                        <input className="border p-2 rounded-[8px]" placeholder="BookNest" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Tagline</a>
                        <input className="border p-2 rounded-[8px]" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Contact Email</a>
                        <input className="border p-2 rounded-[8px]" placeholder="booknest@gmail.com" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Contact Phone</a>
                        <input className="border p-2 rounded-[8px]" placeholder="+91" />
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[25%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">Payments</p>
                        <a>Configure your payment gateway and settings</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Payment gateway</a>
                        <input className="border p-2 rounded-[8px]" placeholder="Stripe" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Stripe Publishable key</a>
                        <input className="border p-2 rounded-[8px]" placeholder="pk_text_..." />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Stripe Secret Key</a>
                        <input className="border p-2 rounded-[8px]" placeholder="sk_test_..." />
                    </div>
                    <div className="flex justify-between items-center gap-1">
                        <div className="flex flex-col gap-1">
                        <a className="font-semibold">Security Check</a>
                        <a>Check payment gateway before in-use</a>
                        </div>
                        <input
                        id="security"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="security"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[25%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">Appearance</p>
                        <a>Customize the look and feel of your salon panel</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Theme Colour</a>
                        <div className="flex items-center gap-2 p-2">
                            {color.map(c =>(
                                <div className={`${c.color} h-8 w-8 rounded-full`} />
                            ))}
                        </div>

                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Theme</a>
                        <div className="flex gap-4 p-2">
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Dark</a>
                            </div>
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Light</a>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Header Style</a>
                        <div className="flex gap-4 p-2">
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Default</a>
                            </div>
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Minimal</a>
                            </div>
                        </div>
                    </div>
                     <div className="flex justify-between items-center gap-2">
                        <div className="flex flex-col gap-1">
                        <a className="font-semibold">keep default Color</a>
                        <a>restart background color before in-use</a>
                        </div>
                        <input
                        id="color"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="color"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                </section>}
                {settingNav === "notification" && 
                <section className="mt-8 p-4 flex gap-4">
                       <div className="flex flex-col gap-4 w-[70%]">
                    <div className="flex flex-col gap-4 border p-4 rounded-[8px]">
                        <div className="flex flex-col">
                        <p className="text-lg font-bold">Business Information</p>
                        <a>Your business details</a>
                        </div>
                        <div className="flex flex-col gap-1">
                            <a className="font-semibold">Business Name</a>
                            <input className="border p-2 rounded-[8px]" placeholder="BookNest Salon" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <a className="font-semibold">Address</a>
                            <input className="border p-2 rounded-[8px]" placeholder="123 Beauty Street, New Delhi" />
                        </div>
                    </div>
                     <div className="flex flex-col gap-4 border p-4 rounded-[8px]">
                        <div className="flex flex-col">
                        <p className="text-lg font-bold">Notification</p>
                        <a>Manage notification preferences</a>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                            <div>
                                <p className="font-semibold">Email Notification</p>
                                <a>Receive email for now bookings</a>
                            </div>
                            <input
                        id="isPopularService"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="isPopularService"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-semibold">Appointment Reminders</p>
                                <a>Send reminders to customers</a>
                            </div>
                            <input
                        id="reminder"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="reminder"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[25%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">General Settings</p>
                        <a>Basic application settings</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Website Name</a>
                        <input className="border p-2 rounded-[8px]" placeholder="BookNest" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Tagline</a>
                        <input className="border p-2 rounded-[8px]" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Contact Email</a>
                        <input className="border p-2 rounded-[8px]" placeholder="booknest@gmail.com" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Contact Phone</a>
                        <input className="border p-2 rounded-[8px]" placeholder="+91" />
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[25%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">Payments</p>
                        <a>Configure your payment gateway and settings</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Payment gateway</a>
                        <input className="border p-2 rounded-[8px]" placeholder="Stripe" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Stripe Publishable key</a>
                        <input className="border p-2 rounded-[8px]" placeholder="pk_text_..." />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Stripe Secret Key</a>
                        <input className="border p-2 rounded-[8px]" placeholder="sk_test_..." />
                    </div>
                    <div className="flex justify-between items-center gap-1">
                        <div className="flex flex-col gap-1">
                        <a className="font-semibold">Security Check</a>
                        <a>Check payment gateway before in-use</a>
                        </div>
                        <input
                        id="security"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="security"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[25%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">Appearance</p>
                        <a>Customize the look and feel of your salon panel</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Theme Colour</a>
                        <div className="flex items-center gap-2 p-2">
                            {color.map(c =>(
                                <div className={`${c.color} h-8 w-8 rounded-full`} />
                            ))}
                        </div>

                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Theme</a>
                        <div className="flex gap-4 p-2">
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Dark</a>
                            </div>
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Light</a>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Header Style</a>
                        <div className="flex gap-4 p-2">
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Default</a>
                            </div>
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Minimal</a>
                            </div>
                        </div>
                    </div>
                     <div className="flex justify-between items-center gap-2">
                        <div className="flex flex-col gap-1">
                        <a className="font-semibold">keep default Color</a>
                        <a>restart background color before in-use</a>
                        </div>
                        <input
                        id="color"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="color"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                </section>}
                 {settingNav === "payment" && 
                <section className="mt-8 p-4 flex gap-4">
                  <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[70%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">Payments</p>
                        <a>Configure your payment gateway and settings</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Payment gateway</a>
                        <input className="border p-2 rounded-[8px]" placeholder="Stripe" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Stripe Publishable key</a>
                        <input className="border p-2 rounded-[8px]" placeholder="pk_text_..." />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Stripe Secret Key</a>
                        <input className="border p-2 rounded-[8px]" placeholder="sk_test_..." />
                    </div>
                    <div className="flex justify-between items-center gap-1">
                        <div className="flex flex-col gap-1">
                        <a className="font-semibold">Security Check</a>
                        <a>Check payment gateway before in-use</a>
                        </div>
                        <input
                        id="security"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="security"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[25%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">General Settings</p>
                        <a>Basic application settings</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Website Name</a>
                        <input className="border p-2 rounded-[8px]" placeholder="BookNest" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Tagline</a>
                        <input className="border p-2 rounded-[8px]" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Contact Email</a>
                        <input className="border p-2 rounded-[8px]" placeholder="booknest@gmail.com" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Contact Phone</a>
                        <input className="border p-2 rounded-[8px]" placeholder="+91" />
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                  <div className="flex flex-col gap-4 w-[25%]">
                    <div className="flex flex-col gap-4 border p-4 rounded-[8px]">
                        <div className="flex flex-col">
                        <p className="text-lg font-bold">Business Information</p>
                        <a>Your business details</a>
                        </div>
                        <div className="flex flex-col gap-1">
                            <a className="font-semibold">Business Name</a>
                            <input className="border p-2 rounded-[8px]" placeholder="BookNest Salon" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <a className="font-semibold">Address</a>
                            <input className="border p-2 rounded-[8px]" placeholder="123 Beauty Street, New Delhi" />
                        </div>
                    </div>
                     <div className="flex flex-col gap-4 border p-4 rounded-[8px]">
                        <div className="flex flex-col">
                        <p className="text-lg font-bold">Notification</p>
                        <a>Manage notification preferences</a>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                            <div>
                                <p className="font-semibold">Email Notification</p>
                                <a>Receive email for now bookings</a>
                            </div>
                            <input
                        id="isPopularService"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="isPopularService"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-semibold">Appointment Reminders</p>
                                <a>Send reminders to customers</a>
                            </div>
                            <input
                        id="reminder"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="reminder"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[25%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">Appearance</p>
                        <a>Customize the look and feel of your salon panel</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Theme Colour</a>
                        <div className="flex items-center gap-2 p-2">
                            {color.map(c =>(
                                <div className={`${c.color} h-8 w-8 rounded-full`} />
                            ))}
                        </div>

                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Theme</a>
                        <div className="flex gap-4 p-2">
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Dark</a>
                            </div>
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Light</a>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Header Style</a>
                        <div className="flex gap-4 p-2">
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Default</a>
                            </div>
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Minimal</a>
                            </div>
                        </div>
                    </div>
                     <div className="flex justify-between items-center gap-2">
                        <div className="flex flex-col gap-1">
                        <a className="font-semibold">keep default Color</a>
                        <a>restart background color before in-use</a>
                        </div>
                        <input
                        id="color"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="color"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                </section>}
                 {settingNav === "apperance" && 
                <section className="mt-8 p-4 flex gap-4">
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[70%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">Appearance</p>
                        <a>Customize the look and feel of your salon panel</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Theme Colour</a>
                        <div className="flex items-center gap-2 p-2">
                            {color.map(c =>(
                                <div className={`${c.color} h-8 w-8 rounded-full`} />
                            ))}
                        </div>

                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Theme</a>
                        <div className="flex gap-4 p-2">
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Dark</a>
                            </div>
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Light</a>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Header Style</a>
                        <div className="flex gap-4 p-2">
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Default</a>
                            </div>
                            <div className="flex items-center gap-1">
                                <input type="radio" />
                                <a>Minimal</a>
                            </div>
                        </div>
                    </div>
                     <div className="flex justify-between items-center gap-2">
                        <div className="flex flex-col gap-1">
                        <a className="font-semibold">keep default Color</a>
                        <a>restart background color before in-use</a>
                        </div>
                        <input
                        id="color"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="color"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[25%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">General Settings</p>
                        <a>Basic application settings</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Website Name</a>
                        <input className="border p-2 rounded-[8px]" placeholder="BookNest" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Tagline</a>
                        <input className="border p-2 rounded-[8px]" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Contact Email</a>
                        <input className="border p-2 rounded-[8px]" placeholder="booknest@gmail.com" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Contact Phone</a>
                        <input className="border p-2 rounded-[8px]" placeholder="+91" />
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                  <div className="flex flex-col gap-4 w-[25%]">
                    <div className="flex flex-col gap-4 border p-4 rounded-[8px]">
                        <div className="flex flex-col">
                        <p className="text-lg font-bold">Business Information</p>
                        <a>Your business details</a>
                        </div>
                        <div className="flex flex-col gap-1">
                            <a className="font-semibold">Business Name</a>
                            <input className="border p-2 rounded-[8px]" placeholder="BookNest Salon" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <a className="font-semibold">Address</a>
                            <input className="border p-2 rounded-[8px]" placeholder="123 Beauty Street, New Delhi" />
                        </div>
                    </div>
                     <div className="flex flex-col gap-4 border p-4 rounded-[8px]">
                        <div className="flex flex-col">
                        <p className="text-lg font-bold">Notification</p>
                        <a>Manage notification preferences</a>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                            <div>
                                <p className="font-semibold">Email Notification</p>
                                <a>Receive email for now bookings</a>
                            </div>
                            <input
                        id="isPopularService"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="isPopularService"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-semibold">Appointment Reminders</p>
                                <a>Send reminders to customers</a>
                            </div>
                            <input
                        id="reminder"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="reminder"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-4 border p-4 rounded-[8px] w-[25%]">
                    <div className="flex flex-col">
                        <p className="text-lg font-bold">Payments</p>
                        <a>Configure your payment gateway and settings</a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Payment gateway</a>
                        <input className="border p-2 rounded-[8px]" placeholder="Stripe" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Stripe Publishable key</a>
                        <input className="border p-2 rounded-[8px]" placeholder="pk_text_..." />
                    </div>
                    <div className="flex flex-col gap-1">
                        <a className="font-semibold">Stripe Secret Key</a>
                        <input className="border p-2 rounded-[8px]" placeholder="sk_test_..." />
                    </div>
                    <div className="flex justify-between items-center gap-1">
                        <div className="flex flex-col gap-1">
                        <a className="font-semibold">Security Check</a>
                        <a>Check payment gateway before in-use</a>
                        </div>
                        <input
                        id="security"
                        className="peer hidden"
                        type="checkbox"
                        name="isPopular"
                        />
                        <label
                        htmlFor="security"
                        className="relative h-[20px] w-[45px] cursor-pointer rounded-[20px] bg-gray-300
                            transition-colors peer-checked:bg-[var(--primary)]
                            after:absolute after:left-[2px] after:top-[2.5px] after:h-[15px] after:w-[15px]
                            after:rounded-full after:bg-white after:transition-transform
                            peer-checked:after:translate-x-[26px]"
                        ></label>
                    </div>
                    <button className="text-white p-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)]">Save Changes</button>
                </div>
                </section>}
            </section>
            
        </div>
    )
}


export default SettingPage;