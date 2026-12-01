import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./FarmerActivity.css";
const API="https://kisansetu-0gfp.onrender.com/api";
export default function PaymentHistory(){
 const {language}=useLanguage(),hi=language==="hi",navigate=useNavigate();
 const [items,setItems]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState("");
 useEffect(()=>{async function load(){const token=localStorage.getItem("kisansetuToken");if(!token){navigate("/login");return;}try{const r=await fetch(API+"/payments/my",{headers:{Authorization:`Bearer ${token}`}});const d=await r.json();if(!r.ok||!d.success)throw new Error(d.message||"Unable to load payment history.");setItems(d.payments||[]);}catch(e){setError(e.message);}finally{setLoading(false);}}load();},[navigate]);
 const statusLabel={pending:hi?"लंबित":"Pending",processing:hi?"प्रक्रिया में":"Processing",successful:hi?"सफल":"Successful",failed:hi?"विफल":"Failed",refunded:hi?"वापस किया":"Refunded"};
 return <main className="activity-page"><header className="activity-heading"><p>KISANSETU</p><h1>{hi?"भुगतान इतिहास":"Payment History"}</h1><span>{hi?"अपने दर्ज किए गए भुगतान और फसल भुगतान देखें।":"Review recorded service payments and crop payouts."}</span></header>
 <p className="activity-note">{hi?"यह केवल भुगतान रिकॉर्ड दिखाता है। वास्तविक बैंक ट्रांसफर या ऑनलाइन भुगतान अभी सक्रिय नहीं है।":"This page displays recorded transactions only. Real online payments and bank transfers are not enabled yet."}</p>
 {error&&<p className="activity-error">{error}</p>}{loading?<p>Loading…</p>:items.length===0?<section className="activity-empty">{hi?"अभी कोई भुगतान रिकॉर्ड नहीं है।":"No payment transactions have been recorded yet."}</section>:<section className="activity-list">{items.map(p=><article className="activity-item" key={p.id}><div><strong>{p.transaction_type==="crop_payout"?(hi?"फसल भुगतान":"Crop payout"):(hi?"सेवा भुगतान":"Service payment")}</strong><p>{p.description||p.booking_reference||p.transaction_reference}</p><small>{p.transaction_reference} · {new Date(p.created_at).toLocaleString()}</small></div><div className="activity-amount"><strong>₹{Number(p.amount).toFixed(2)}</strong><small>{statusLabel[p.status]||p.status}</small></div></article>)}</section>}</main>;
}