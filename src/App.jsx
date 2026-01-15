import React, { useState } from "react";
import { Routes, Route, Link, useParams, useNavigate } from "react-router-dom";

const DATA = [
  { id: 1, title: "Modern Home", state: "California", price: 850000, beds: 3, img: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=800" },
  { id: 2, title: "NY Apartment", state: "New York", price: 650000, beds: 2, img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800" },
  { id: 3, title: "Beach Villa", state: "Florida", price: 1200000, beds: 4, img: "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1?q=80&w=800" },
  { id: 4, title: "Texas Home", state: "Texas", price: 450000, beds: 3, img: "https://images.unsplash.com/photo-1599423300746-b62533397364?q=80&w=800" },
  { id: 5, title: "Mountain Cabin", state: "Colorado", price: 550000, beds: 2, img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800" }
];

export default function App() {
  const [dark, setDark] = useState(false);
  return (
    <div className={dark ? "dark" : ""}>
      <header style={{padding:16, background:"linear-gradient(90deg,#2563eb,#1d4ed8)", color:"white", display:"flex", justifyContent:"space-between"}}>
        <h2>🏡 MinZillow</h2>
        <button className="primary" onClick={() => setDark(!dark)}>
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/property/:id" element={<Detail />} />
      </Routes>
    </div>
  );
}

function Home() {
  const [sort, setSort] = useState("price");
  const [page, setPage] = useState(1);
  const pageSize = 3;

  const sorted = [...DATA].sort((a,b) =>
    sort === "price" ? a.price - b.price : a.beds - b.beds
  );

  const paged = sorted.slice((page-1)*pageSize, page*pageSize);

  return (
    <div style={{padding:24}}>
      <div style={{display:"flex", gap:12, marginBottom:16}}>
        <select value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="price">Sort by Price</option>
          <option value="beds">Sort by Bedrooms</option>
        </select>
      </div>

      <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:16}}>
        {paged.map(p => (
          <Link key={p.id} to={`/property/${p.id}`} style={{textDecoration:"none", color:"inherit"}}>
            <div className="card">
              <img src={p.img} style={{width:"100%", height:160, objectFit:"cover"}} />
              <div style={{padding:12}}>
                <h3>{p.title}</h3>
                <p>${p.price.toLocaleString()}</p>
                <p>{p.beds} beds</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div style={{marginTop:16, display:"flex", gap:8}}>
        <button onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</button>
        <button onClick={()=>setPage(p=>p+1)}>Next</button>
      </div>
    </div>
  );
}

function Detail() {
  const { id } = useParams();
  const nav = useNavigate();
  const p = DATA.find(x => x.id === Number(id));
  if (!p) return null;

  return (
    <div style={{padding:24}}>
      <button onClick={()=>nav(-1)}>← Back</button>
      <h2>{p.title}</h2>
      <img src={p.img} style={{width:"100%", maxWidth:600}} />
      <p>${p.price.toLocaleString()}</p>
      <p>{p.beds} beds</p>
    </div>
  );
}
