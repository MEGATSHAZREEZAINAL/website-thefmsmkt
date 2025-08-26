


import React, { useMemo, useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Menu as MenuIcon, X, Star, Instagram, Facebook, Mail, Phone, MapPin, ShieldCheck, CreditCard, Sparkles, Clock, BadgePercent, MessageSquare } from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import MarketingSuite from './MarketingSuite';
import AdminDashboard from './AdminDashboard';
import * as THREE from 'three';

const neon = "#39FF14";

const PRODUCTS = [
  { id: "c1", name: "Original", desc: "The OG hustle. Steamed sweet corn with Planta & a pinch of salt.", price: 4.50, tag: "Classic", image: "https://i.ibb.co/3s0vM9w/corn-original-final.jpg" },
  { id: "c2", name: "Cheddar Cheese", desc: "Rich cheddar cheese sauce, melted over hot steamed corn with a paprika sprinkle.", price: 8.90, tag: "Top Pick", image: "https://i.ibb.co/6rW3Yv8/Gemini-Generated-Image-l61h3vl61h3v0g6b.jpg" },
  { id: "c3", name: "Susu Pekat", desc: "A Malaysian favorite. Creamy condensed milk drizzled generously.", price: 8.90, tag: "Sweet", image: "https://i.ibb.co/PchLzD2/Gemini-Generated-Image-oao79boao79b6l2j.jpg" },
  { id: "c4", name: "Dark Choc (Hershey's)", desc: "For the chocolate lovers. Rich Hershey's dark chocolate sauce.", price: 9.90, tag: "Premium", image: "https://i.ibb.co/2WnZp0w/corn-choco-final.jpg" },
  { id: "c5", name: "Caramel (Hershey's)", desc: "Sweet and buttery Hershey's caramel sauce, a perfect match.", price: 9.90, tag: "Premium", image: "https://i.ibb.co/GQLgRz2/corn-caramel-final.jpg" },
];

const MERCHANDISE = [
    { id: "m1", name: "CRNMN 'Box Logo' Tee", desc: "Oversized fit, premium cotton. The official uniform.", image: "https://i.ibb.co/Y05F0sN/Gemini-Generated-Image-1j6j2u1j6j2u9o9j.jpg"},
    { id: "m2", name: "CRNMN 'City View' Hoodie", desc: "Heavyweight fleece for late-night hustles.", image: "https://i.ibb.co/72g71N9/Gemini-Generated-Image-a26o5pa26o5phg18.jpg"},
]

const REVIEWS = [
  { name: "Afiq", text: "Urban vibe, rasa padu. CRNMN memang lain macam.", rating: 5 },
  { name: "Nadia", text: "Design gempak, servis laju. Wajib repeat!", rating: 5 },
  { name: "Ken", text: "Street hustle energy – love the menu collabs.", rating: 4 },
];

interface AiMessage {
  role: "user" | "assistant";
  content: string;
}

const ThreeCanvas = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000000, 5, 15); // Black fog for atmosphere

    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    currentMount.appendChild(renderer.domElement);

    // Reflective Ground
    const groundGeo = new THREE.PlaneGeometry(50, 50);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0a,
      metalness: 0.95,
      roughness: 0.4,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.5;
    scene.add(ground);

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0x404040, 0x000000, 1.5);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1);
    keyLight.position.set(5, 5, 10);
    scene.add(keyLight);
    
    const neonPointLight = new THREE.PointLight(neon, 15, 100);
    neonPointLight.position.set(0, 0, 0);
    scene.add(neonPointLight);

    // Bike Model
    const bike = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.8, roughness: 0.5 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x101010, roughness: 0.8 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x8B4513, roughness: 0.6 });
    const neonMat = new THREE.MeshBasicMaterial({ color: neon });

    // Cargo Box
    const mainBox = new THREE.Mesh(new THREE.BoxGeometry(2, 1.5, 1.8), bodyMat);
    mainBox.position.set(-0.2, -0.5, 0);
    const frontPanel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.5, 1.8), new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.9, roughness: 0.2 }));
    frontPanel.position.set(0.8, -0.5, 0);
    const woodTop = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.1, 1.85), woodMat);
    woodTop.position.set(-0.2, 0.3, 0);
    
    // Neon Strip on Cargo Box
    const neonStrip = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.05, 0.05), neonMat);
    neonStrip.position.set(-0.2, 0.35, 0.95);
    
    const cargoGroup = new THREE.Group();
    cargoGroup.add(mainBox, frontPanel, woodTop, neonStrip);
    bike.add(cargoGroup);
    
    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.2, 32);
    const frontWheel = new THREE.Mesh(wheelGeo, wheelMat);
    frontWheel.rotation.z = Math.PI / 2;
    frontWheel.position.set(1.5, -1, 0);
    bike.add(frontWheel);

    const backWheelL = new THREE.Mesh(wheelGeo, wheelMat);
    backWheelL.rotation.z = Math.PI / 2;
    backWheelL.position.set(-1, -1, -1);
    bike.add(backWheelL);

    const backWheelR = new THREE.Mesh(wheelGeo, wheelMat);
    backWheelR.rotation.z = Math.PI / 2;
    backWheelR.position.set(-1, -1, 1);
    bike.add(backWheelR);

    scene.add(bike);
    
    // Abstract City Background
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    for (let i = 0; i < 30; i++) {
        const box = new THREE.Mesh(boxGeo, new THREE.MeshStandardMaterial({color: 0x101010, metalness: 0.5, roughness: 0.8}));
        box.position.set(
            (Math.random() - 0.5) * 40,
            (Math.random() * 10) - 1.5,
            (Math.random() - 0.5) * 40 - 10
        );
        box.scale.set(1, Math.random() * 5 + 1, 1);
        scene.add(box);
    }


    camera.position.set(0, 3, 7);
    camera.lookAt(0, -0.5, 0);

    let scrollY = window.scrollY;
    const updateCamera = () => {
      scrollY = window.scrollY;
      const scrollMax = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = Math.min(scrollY / (scrollMax * 0.5), 1); // Animate only in first half of scroll
      const angle = scrollPercent * Math.PI * 1.5;
      
      camera.position.x = Math.sin(angle) * (7 - scrollPercent * 2);
      camera.position.z = Math.cos(angle) * (7 - scrollPercent * 2);
      camera.position.y = 3 - scrollPercent * 2;
      camera.lookAt(0, -0.5, 0);
    };
    window.addEventListener('scroll', updateCamera, { passive: true });

    const animate = () => {
      requestAnimationFrame(animate);
      bike.rotation.y += 0.001;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', updateCamera);
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0" />;
};


export default function App() {
  const [view, setView] = useState<'main' | 'marketing' | 'admin'>('main');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [promo, setPromo] = useState("");
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMsgs, setAiMsgs] = useState<AiMessage[]>([{ role: "assistant", content: "Yo! I’m CORNMAN AI. Ask about menu, locations, collabs, or franchising." }]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const subtotal = useMemo(() => Object.entries(cart).reduce((s, [id, qty]) => {
    const item = PRODUCTS.find(p => p.id === id);
    return item ? s + item.price * qty : s;
  }, 0), [cart]);

  const discount = useMemo(() => promo.trim().toUpperCase() === "HUSTLE10" ? subtotal * 0.1 : 0, [promo, subtotal]);
  const total = useMemo(() => Math.max(0, subtotal - discount), [subtotal, discount]);

  const addToCart = (id: string) => setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  const removeFromCart = (id: string) => setCart(prev => {
    const next = { ...prev };
    if (!next[id]) return next;
    next[id] -= 1; if (next[id] <= 0) delete next[id];
    return next;
  });

  const handleGemini = async () => {
    const userMsg = aiInput.trim();
    if (!userMsg || isAiLoading) return;

    const newMessages: AiMessage[] = [...aiMsgs, { role: "user", content: userMsg }];
    setAiMsgs(newMessages);
    setAiInput("");
    setIsAiLoading(true);

    try {
        if (!process.env.API_KEY) {
            setAiMsgs(m => [...m, { role: "assistant", content: "(Demo) API_KEY is missing. Please configure it to use Gemini." }]);
            return;
        }
        
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: userMsg,
            config: {
                systemInstruction: "You are CORNMAN AI, the digital assistant for THE FAMOUS MARKET (THEFMSMKT). Your brand's personality is street-smart, confident, slightly edgy, and helpful, inspired by streetwear culture. Keep responses concise (1-3 sentences), use some urban slang (e.g., 'yo', 'what's good', 'bet', 'fire'), and always be about the 'hustle' and 'craft'. Your goal is to help users with the menu, locations, collabs, or franchise info.",
            }
        });

        const reply = response.text;
        setAiMsgs(m => [...m, { role: "assistant", content: reply }]);

    } catch (e) {
        console.error(e);
        setAiMsgs(m => [...m, { role: "assistant", content: "Aite, my circuits are fried for a sec. Try again later." }]);
    } finally {
        setIsAiLoading(false);
    }
  };

  if (view === 'marketing') {
    return <MarketingSuite onBack={() => setView('main')} />;
  }

  if (view === 'admin') {
    return <AdminDashboard onBack={() => setView('main')} />;
  }


  return (
    <div className="min-h-screen bg-black text-white font-sans relative">
      <div className="noise-overlay" />
      <header className="sticky top-0 z-40 backdrop-blur-sm bg-black/70 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-neon neon-glow-element" />
            <div>
              <p className="text-sm tracking-[0.3em] font-bebas text-neon">THEFMSMKT</p>
              <p className="text-xs text-neutral-400">CMNTYPLX · CORNMAN</p>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#about" className="hover:text-neutral-300">About</a>
            <a href="#menu" className="hover:text-neutral-300">Menu</a>
            <a href="#culture" className="hover:text-neutral-300">The Culture</a>
            <a href="#reviews" className="hover:text-neutral-300">Reviews</a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="relative px-3 py-2 rounded-xl border border-zinc-800 hover:border-zinc-700 bg-black/50" onClick={() => setAiOpen(true)}>
              <div className="flex items-center gap-2"><Sparkles size={16} className="text-neon" /><span className="text-sm">CORNMAN AI</span></div>
            </button>
            <button className="md:hidden p-2" onClick={() => setMobileOpen(v => !v)}>
              {mobileOpen ? <X /> : <MenuIcon />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="md:hidden border-t border-zinc-900 px-4 pb-4">
            <a href="#about" className="block py-3" onClick={() => setMobileOpen(false)}>About</a>
            <a href="#menu" className="block py-3" onClick={() => setMobileOpen(false)}>Menu</a>
            <a href="#culture" className="block py-3" onClick={() => setMobileOpen(false)}>The Culture</a>
            <a href="#reviews" className="block py-3" onClick={() => setMobileOpen(false)}>Reviews</a>
          </div>
        )}
      </header>

      <section className="relative h-[150vh] w-full">
        <div className="sticky top-0 h-screen w-full">
            <ThreeCanvas />
            <div className="absolute inset-0 z-10 flex items-center justify-center">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <motion.h1 
                      initial={{ y: 20, opacity: 0 }} 
                      animate={{ y: 0, opacity: 1 }} 
                      transition={{ duration: 0.6, delay: 0.2 }} 
                      className="text-6xl md:text-9xl font-black font-bebas leading-none neon-glow-text">
                      CORNMAN
                    </motion.h1>
                    <motion.p 
                        initial={{ y: 20, opacity: 0 }} 
                        animate={{ y: 0, opacity: 1 }} 
                        transition={{ duration: 0.6, delay: 0.4 }} 
                        className="mt-4 text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto">
                        It's Not Just Corn. It's a Culture. Streetwear energy meets dessert craft, served from the block to your block.
                    </motion.p>
                    <motion.div 
                      initial={{ y: 20, opacity: 0 }} 
                      animate={{ y: 0, opacity: 1 }} 
                      transition={{ duration: 0.6, delay: 0.6 }} 
                      className="mt-8 flex flex-wrap gap-4 justify-center">
                      <a href="#menu" className="px-8 py-4 rounded-full font-semibold font-bebas text-xl tracking-wider bg-neon text-black transition-transform hover:scale-105">Order Now</a>
                      <a href="#about" className="px-8 py-4 rounded-full border border-zinc-700 bg-black/50 font-bebas text-xl tracking-wider text-white hover:border-zinc-500">The Hustle</a>
                    </motion.div>
                </div>
            </div>
        </div>
      </section>

      <div className="relative z-20 bg-black">

      <section id="about" className="border-t border-zinc-900 py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-bebas neon-glow-text">The Hustle Behind The Hype.</h2>
            <p className="mt-6 text-neutral-300">CMNTYPLX started as a big dream delayed – now reignited by the success of the CORNMAN kiosk: our proof of concept. The founder’s unpaid grind became the fuel to build a legit, scalable dessert platform that uplifts hustlers while staying legal and quality-first.</p>
            <ul className="mt-6 text-neutral-300 space-y-2 list-disc list-inside">
              <li>SSM Registered, DBKL Licensed, MoH Certified.</li>
              <li>Built on Grit, Craft, Compliance, and Community.</li>
              <li>Ready to scale from the streets to storefronts.</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
              {['Grit', 'Craft', 'Compliance', 'Community'].map(title => (
                   <div key={title} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 transition-all hover:border-neon">
                      <h3 className="font-bebas text-2xl text-neon">{title}</h3>
                      <p className="mt-2 text-neutral-300 text-sm">
                          {title === 'Grit' && 'Relentless drive to perfect our craft, from the kiosk to the code.'}
                          {title === 'Craft' && 'Obsessive attention to detail in every scoop and every pixel.'}
                          {title === 'Compliance' && 'Building a legit business that lasts. No shortcuts.'}
                          {title === 'Community' && 'Uplifting our crew, our customers, and our culture.'}
                      </p>
                  </div>
              ))}
          </div>
        </div>
      </section>
      
      <section className="relative py-20 border-t border-zinc-900">
        <div className="absolute inset-0 z-0">
            <img src="https://i.ibb.co/3kCg7g4/Gemini-Generated-Image-qey359qey3594s0f.jpg" alt="CRNMN Bike" className="w-full h-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-5xl md:text-6xl font-bebas neon-glow-text">Engineered for the Streets.</h2>
            <p className="mt-4 text-lg text-neutral-300 max-w-2xl mx-auto">Our custom electric tricycle isn't just a vehicle; it's our mobile command center, designed for stealth, speed, and style.</p>
        </div>
      </section>


      <section id="menu" className="border-t border-zinc-900 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
              <h2 className="text-5xl md:text-6xl font-bebas neon-glow-text">The Flavors.</h2>
              <p className="text-neutral-400 mt-2 max-w-xl mx-auto">Crafted on the streets, for the streets. Add to cart and get it delivered.</p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map(p => (
              <motion.div key={p.id} whileHover={{ y: -6 }} className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden group">
                <div className="aspect-video bg-zinc-950 grid place-items-center relative">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg font-bebas tracking-wider">{p.name}</h3>
                    <span className="text-xs px-2 py-1 rounded-full bg-neon/10 text-neon font-semibold">{p.tag}</span>
                  </div>
                  <p className="text-neutral-400 text-sm mt-2">{p.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-semibold text-neon text-lg">RM {p.price.toFixed(2)}</span>
                    <button onClick={() => addToCart(p.id)} className="px-4 py-2 rounded-xl font-semibold flex items-center gap-2 bg-neon text-black transition-transform group-hover:scale-105">
                      <ShoppingCart size={16} /> Add
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <section id="culture" className="border-t border-zinc-900 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
              <h2 className="text-5xl md:text-6xl font-bebas neon-glow-text">The Culture.</h2>
              <p className="text-neutral-400 mt-2 max-w-xl mx-auto">More than merch, it's our identity. Wear the hustle.</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            {MERCHANDISE.map(m => (
              <motion.div key={m.id} whileHover={{ y: -6 }} className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden group">
                <div className="aspect-square bg-zinc-950 grid place-items-center relative">
                   <img src={m.image} alt={m.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                </div>
                <div className="p-5">
                    <h3 className="font-bold text-lg font-bebas tracking-wider">{m.name}</h3>
                    <p className="text-neutral-400 text-sm mt-2">{m.desc}</p>
                    <button className="mt-4 w-full px-4 py-2 rounded-xl font-semibold bg-zinc-800 text-white hover:bg-zinc-700">View Collection</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {Object.keys(cart).length > 0 &&
        <section id="cart" className="border-t border-zinc-900 py-10 sticky bottom-0 z-30 bg-black/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4">
               <div className="grid md:grid-cols-3 gap-6 items-start">
                    <div className="md:col-span-2 rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6">
                      <h3 className="font-bold text-xl font-bebas tracking-wider text-neon">Your Cart</h3>
                      <div className="mt-4 space-y-3">
                        {Object.entries(cart).map(([id, qty]) => {
                          const item = PRODUCTS.find(p => p.id === id);
                          return item ? (
                            <div key={id} className="flex items-center justify-between">
                              <div>
                                <p className="font-semibold">{item.name}</p>
                                <p className="text-xs text-neutral-500">RM {item.price.toFixed(2)} × {qty}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <button onClick={() => removeFromCart(id)} className="px-3 py-1 rounded-lg border border-zinc-700 hover:bg-zinc-800">-</button>
                                <span>{qty}</span>
                                <button onClick={() => addToCart(id)} className="px-3 py-1 rounded-lg border border-zinc-700 hover:bg-zinc-800">+</button>
                              </div>
                            </div>
                          ) : null;
                        })}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
                      <h3 className="font-bold text-xl font-bebas tracking-wider text-neon">Summary</h3>
                       <div className="mt-2 flex items-center gap-2">
                            <input placeholder="Promo code" value={promo} onChange={e => setPromo(e.target.value)} className="w-full px-4 py-2 text-sm rounded-lg bg-zinc-950 border border-zinc-700 outline-none focus:ring-2 focus:ring-neon" />
                        </div>
                      <div className="mt-4 space-y-2 text-sm">
                        <div className="flex justify-between"><span>Subtotal</span><span>RM {subtotal.toFixed(2)}</span></div>
                        <div className="flex justify-between"><span>Discount</span><span className="text-neon">- RM {discount.toFixed(2)}</span></div>
                        <div className="flex justify-between font-bold text-lg pt-2 border-t border-zinc-800"><span>Total</span><span>RM {total.toFixed(2)}</span></div>
                      </div>
                      <button className="mt-4 w-full px-6 py-3 rounded-xl font-semibold bg-neon text-black">Checkout</button>
                    </div>
                  </div>
            </div>
        </section>
      }

      <section id="reviews" className="border-t border-zinc-900 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl md:text-6xl font-bebas text-center neon-glow-text">From The Community.</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <div key={i} className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
                <div className="flex items-center gap-1">
                  {Array.from({ length: r.rating }).map((_, idx) => <Star key={idx} size={16} fill={neon} color={neon} />)}
                </div>
                <p className="mt-3 text-neutral-300">“{r.text}”</p>
                <p className="mt-4 text-sm font-semibold font-bebas tracking-wider text-neutral-500">— {r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-neutral-500">© {new Date().getFullYear()} THEFMSMKT · CMNTYPLX · CRMN</p>
          <div className="flex gap-6 text-xs">
            <a href="#" className="hover:text-neutral-300">Privacy</a>
            <a href="#" className="hover:text-neutral-300">Terms</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setView('marketing'); }} className="hover:text-neutral-300">Marketing AI Suite</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setView('admin'); }} className="hover:text-neutral-300">Admin</a>
          </div>
        </div>
      </footer>
      </div>

      {aiOpen && (
        <div className="fixed bottom-4 right-4 w-full max-w-md rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-2xl z-50">
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
            <div className="flex items-center gap-2"><MessageSquare size={18} className="text-neon" /><p className="font-semibold font-bebas tracking-wider">CORNMAN AI</p></div>
            <button onClick={() => setAiOpen(false)} className="p-1 rounded-lg hover:bg-zinc-900"><X size={18} /></button>
          </div>
          <div className="h-72 overflow-y-auto p-4 space-y-3">
            {aiMsgs.map((m, i) => (
              <div key={i} className={`flex text-sm ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`inline-block px-3 py-2 rounded-2xl max-w-[80%] ${m.role === 'user' ? 'bg-zinc-800' : 'bg-neon/10 text-white'}`}>
                  {m.content}
                </div>
              </div>
            ))}
             {isAiLoading && (
                <div className="flex justify-start">
                    <div className="inline-block px-3 py-2 rounded-2xl bg-neon/10">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                        </div>
                    </div>
                </div>
            )}
          </div>
          <div className="p-3 flex gap-2 border-t border-zinc-800">
            <input value={aiInput} onChange={e => setAiInput(e.target.value)} onKeyDown={e => e.key==='Enter' && handleGemini()} placeholder="Ask anything..." className="flex-1 px-4 py-2 rounded-xl bg-black border border-zinc-700 outline-none focus:ring-2 focus:ring-neon" />
            <button onClick={handleGemini} disabled={isAiLoading} className="px-4 py-2 rounded-xl font-semibold disabled:opacity-50 bg-neon text-black">Send</button>
          </div>
        </div>
      )}
    </div>
  );
}