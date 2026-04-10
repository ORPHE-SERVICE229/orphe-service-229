import { useState } from "react";
import { ShoppingCart, MessageCircle, Trash2, Crown, Sparkles } from "lucide-react";

export default function App() {
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const whatsappNumber = "2290195646808";
  const deliveryFee = 1000;

  const products = [
    { id: 1, name: "Boxer Calvin Klein", price: 3000, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf", tag: "Best Seller" },
    { id: 2, name: "Débardeur Diesel", price: 2500, image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990", tag: "New Drop" },
    { id: 3, name: "Boxer Versace", price: 3500, image: "https://images.unsplash.com/photo-1620799140408-edc6d1f3d8a6", tag: "Luxury" }
  ];

  const addToCart = (p) => setCart([...cart, p]);

  const subtotal = cart.reduce((a,b)=>a+b.price,0);
  const total = subtotal + (cart.length>0?deliveryFee:0);

  const send = () => {
    let msg = "VIP ORDER%0A%0A";
    cart.forEach((i,k)=> msg += `${k+1}. ${i.name} - ${i.price} FCFA%0A`);
    msg += `%0ATOTAL: ${total}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${msg}`,"_blank");
  };

  return (
    <div style={{fontFamily:"sans-serif",background:"#0a0a0a",color:"white",minHeight:"100vh"}}>
      <header style={{display:"flex",justifyContent:"space-between",padding:20,borderBottom:"1px solid gold"}}>
        <h2>👑 ORPHE SERVICE_229</h2>
        <div>🛒 {cart.length}</div>
      </header>

      <div style={{padding:30,textAlign:"center"}}>
        <h1>Luxury Underwear Brand</h1>
        <button onClick={()=>setShowCheckout(true)} style={{padding:10,background:"gold",border:"none"}}>
          Commander VIP
        </button>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20,padding:20}}>
        {products.map(p=>(
          <div key={p.id} style={{background:"#111",padding:10,border:"1px solid #333"}}>
            <img src={p.image} style={{width:"100%"}} />
            <h3>{p.name}</h3>
            <p>{p.price} FCFA</p>
            <button onClick={()=>addToCart(p)}>Ajouter</button>
          </div>
        ))}
      </div>

      {showCheckout && (
        <div style={{padding:20}}>
          <input placeholder="Nom" onChange={e=>setName(e.target.value)} />
          <input placeholder="Téléphone" onChange={e=>setPhone(e.target.value)} />
          <input placeholder="Adresse" onChange={e=>setAddress(e.target.value)} />
          <button onClick={send}>Envoyer WhatsApp</button>
        </div>
      )}
    </div>
  );
}
