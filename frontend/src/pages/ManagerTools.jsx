import { useEffect, useState } from "react";
import "./ManagerTools.css";
const API = "https://kisansetu-0gfp.onrender.com/api";
export default function ManagerTools() {
  const token=localStorage.getItem("kisansetuStaffToken");
  const [slots,setSlots]=useState([]),[reports,setReports]=useState(null),[staff,setStaff]=useState([]);
  const [edit,setEdit]=useState(null),[newStaff,setNewStaff]=useState({full_name:"",phone:"",password:""});
  const [notice,setNotice]=useState(""),[error,setError]=useState("");
  async function call(path,options={}) {
    const response=await fetch(API+path,{...options,headers:{Authorization:`Bearer ${token}`,...(options.body?{"Content-Type":"application/json"}:{}),...options.headers}});
    const data=await response.json(); if(!response.ok||!data.success) throw new Error(data.message||"Request failed."); return data;
  }
  async function load(){
    try { const [s,r,t]=await Promise.all([call("/manager/slots"),call("/manager/reports"),call("/manager/staff")]);setSlots(s.slots||[]);setReports(r);setStaff(t.staff||[]);setError("");}
    catch(e){setError(e.message);}
  }
  useEffect(()=>{load();},[]);
  async function saveSlot(e){e.preventDefault();try{await call(`/manager/slots/${edit.id}`,{method:"PUT",body:JSON.stringify(edit)});setEdit(null);setNotice("Slot updated.");await load();}catch(e){setError(e.message);}}
  async function cancelSlot(id){if(!window.confirm("Cancel this unbooked slot?"))return;try{await call(`/manager/slots/${id}`,{method:"DELETE"});setNotice("Slot cancelled.");await load();}catch(e){setError(e.message);}}
  async function addStaff(e){e.preventDefault();try{await call("/manager/staff",{method:"POST",body:JSON.stringify(newStaff)});setNewStaff({full_name:"",phone:"",password:""});setNotice("Staff account created.");await load();}catch(e){setError(e.message);}}
  async function toggleStaff(person){try{await call(`/manager/staff/${person.id}/status`,{method:"PATCH",body:JSON.stringify({is_active:!Boolean(person.is_active)})});setNotice("Staff status updated.");await load();}catch(e){setError(e.message);}}
  return <section className="manager-panel manager-tools"><h2>Manager tools & reports</h2>
    {notice&&<p className="manager-message">{notice}</p>}{error&&<p className="manager-error">{error}</p>}
    {reports&&<div className="mt-report-grid">{[["Total slots",reports.summary.total_slots],["Total capacity",Number(reports.summary.total_capacity||0).toFixed(2)+" qtl"],["Booked quantity",Number(reports.summary.booked_quantity||0).toFixed(2)+" qtl"],["Bookings",reports.summary.total_bookings],["Completed",reports.summary.completed_bookings]].map(([label,value])=><article key={label}><span>{label}</span><strong>{value??0}</strong></article>)}</div>}
    <h3>Crop-wise report</h3><div className="manager-table-wrap"><table className="manager-table"><thead><tr><th>Crop</th><th>Slots</th><th>Bookings</th><th>Quantity (qtl)</th></tr></thead><tbody>{(reports?.byCrop||[]).map(x=><tr key={x.crop_type}><td>{x.crop_type}</td><td>{x.slots}</td><td>{x.bookings}</td><td>{Number(x.quantity||0).toFixed(2)}</td></tr>)}</tbody></table></div>
    <h3>Edit or cancel slots</h3><div className="manager-table-wrap"><table className="manager-table"><thead><tr><th>Crop</th><th>Date</th><th>Time</th><th>Capacity</th><th>Booked</th><th>Actions</th></tr></thead><tbody>{slots.map(s=><tr key={s.id}><td>{s.crop_type}</td><td>{String(s.slot_date).slice(0,10)}</td><td>{String(s.start_time).slice(0,5)}–{String(s.end_time).slice(0,5)}</td><td>{s.capacity_quintals}</td><td>{s.booked_quintals}</td><td><button className="mt-action" onClick={()=>setEdit({...s,slot_date:String(s.slot_date).slice(0,10),start_time:String(s.start_time).slice(0,5),end_time:String(s.end_time).slice(0,5)})}>Edit</button> <button className="mt-action danger" disabled={Number(s.booked_quintals)>0||s.status==="cancelled"} onClick={()=>cancelSlot(s.id)}>Cancel</button></td></tr>)}</tbody></table></div>
    {edit&&<form className="mt-edit-form" onSubmit={saveSlot}><h3>Edit slot #{edit.id}</h3><label>Crop<input value={edit.crop_type} onChange={e=>setEdit({...edit,crop_type:e.target.value})} required/></label><label>Date<input type="date" value={edit.slot_date} onChange={e=>setEdit({...edit,slot_date:e.target.value})} required/></label><label>Start<input type="time" value={edit.start_time} onChange={e=>setEdit({...edit,start_time:e.target.value})} required/></label><label>End<input type="time" value={edit.end_time} onChange={e=>setEdit({...edit,end_time:e.target.value})} required/></label><label>Capacity<input type="number" min={edit.booked_quintals||0.01} step="0.01" value={edit.capacity_quintals} onChange={e=>setEdit({...edit,capacity_quintals:e.target.value})} required/></label><button className="manager-primary">Save changes</button><button type="button" className="manager-refresh" onClick={()=>setEdit(null)}>Close</button></form>}
    <h3>Staff accounts</h3><form className="mt-staff-form" onSubmit={addStaff}><input placeholder="Full name" value={newStaff.full_name} onChange={e=>setNewStaff({...newStaff,full_name:e.target.value})} required/><input placeholder="Phone number" value={newStaff.phone} onChange={e=>setNewStaff({...newStaff,phone:e.target.value})} required/><input type="password" minLength="8" placeholder="Temporary password (8+ characters)" value={newStaff.password} onChange={e=>setNewStaff({...newStaff,password:e.target.value})} required/><button className="manager-primary">Add staff</button></form>
    <div className="manager-table-wrap"><table className="manager-table"><thead><tr><th>Name</th><th>Phone</th><th>Role</th><th>Status</th><th>Action</th></tr></thead><tbody>{staff.map(p=><tr key={p.id}><td>{p.full_name}</td><td>{p.phone}</td><td>{p.role}</td><td>{p.is_active?"Active":"Inactive"}</td><td>{p.role==="staff"&&<button className="mt-action" onClick={()=>toggleStaff(p)}>{p.is_active?"Deactivate":"Activate"}</button>}</td></tr>)}</tbody></table></div>
  </section>;
}
