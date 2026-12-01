import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./FarmerActivity.css";
const API="https://kisansetu-0gfp.onrender.com/api";
export default function Notifications(){
 const {language}=useLanguage(), hi=language==="hi", navigate=useNavigate();
 const [items,setItems]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState("");
 async function call(path,options={}){const token=localStorage.getItem("kisansetuToken");if(!token){navigate("/login");throw new Error("Please log in.");}const r=await fetch(API+path,{...options,headers:{Authorization:`Bearer ${token}`,...(options.body?{"Content-Type":"application/json"}:{})}});const d=await r.json();if(!r.ok||!d.success)throw new Error(d.message||"Request failed.");return d;}
 async function load(){try{const d=await call("/notifications/my");setItems(d.notifications||[]);setError("");}catch(e){setError(e.message);}finally{setLoading(false);}}
 useEffect(()=>{load();},[]);
 async function markRead(id){try{await call(`/notifications/${id}/read`,{method:"PATCH"});setItems(a=>a.map(n=>n.id===id?{...n,is_read:1}:n));}catch(e){setError(e.message);}}
 async function markAll(){try{await call("/notifications/read-all",{method:"PATCH"});setItems(a=>a.map(n=>({...n,is_read:1})));}catch(e){setError(e.message);}}
 return <main className="activity-page"><header className="activity-heading"><p>KISANSETU</p><h1>{hi?"सूचनाएँ":"Notifications"}</h1><span>{hi?"बुकिंग और केंद्र से जुड़े अपडेट":"Updates about your bookings and procurement activity."}</span></header>
 {error&&<p className="activity-error">{error}</p>}<div className="activity-toolbar"><strong>{items.filter(n=>!n.is_read).length} {hi?"अपठित":"unread"}</strong><button onClick={markAll} disabled={!items.some(n=>!n.is_read)}>{hi?"सभी पढ़ें":"Mark all as read"}</button></div>
 {loading?<p>Loading…</p>:items.length===0?<section className="activity-empty">{hi?"अभी कोई सूचना नहीं है।":"You don't have any notifications yet."}</section>:<section className="activity-list">{items.map(n=><article className={`activity-item ${n.is_read?"read":""}`} key={n.id}><div><strong>{n.title}</strong><p>{n.message}</p><small>{new Date(n.created_at).toLocaleString()}</small></div>{!n.is_read&&<button onClick={()=>markRead(n.id)}>{hi?"पढ़ा हुआ करें":"Mark read"}</button>}</article>)}</section>}</main>;
}