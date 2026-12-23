import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight, ChefHat, Clock3, Heart, Menu, Minus, Pencil, Plus, Printer, Search, ShoppingBag, Star, Trash2, X } from "lucide-react";
import QRCode from "qrcode";
import "./styles.css";

const fallbackDishes = [
  { id: 1, name: "Margherita Pizza", category: "Italian", price: 349, rating: 4.9, time: "20 min", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80" },
  { id: 2, name: "Garden Veggie Pizza", category: "Italian", price: 449, rating: 4.8, time: "22 min", image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=80" },
  { id: 3, name: "Paneer Tikka Pizza", category: "Italian", price: 499, rating: 4.9, time: "25 min", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80" },
  { id: 4, name: "Mumbai Vada Pav", category: "Indian", price: 200, rating: 4.9, time: "12 min", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80" },
  { id: 5, name: "Masala Dosa", category: "Indian", price: 249, rating: 4.8, time: "20 min", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80" },
  { id: 6, name: "Pav Bhaji", category: "Indian", price: 299, rating: 4.8, time: "18 min", image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=900&q=80" },
  { id: 7, name: "Vegetable Biryani", category: "Indian", price: 399, rating: 4.7, time: "30 min", image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=80" },
  { id: 8, name: "Paneer Tikka Masala", category: "Indian", price: 449, rating: 4.8, time: "28 min", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80" },
  { id: 9, name: "Chole Bhature", category: "Indian", price: 279, rating: 4.8, time: "25 min", image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=900&q=80" },
  { id: 10, name: "Vegetable Samosa", category: "Indian", price: 220, rating: 4.7, time: "15 min", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80" },
  { id: 11, name: "Garden Pesto Bowl", category: "Healthy", price: 379, rating: 4.7, time: "20 min", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80" },
  { id: 12, name: "Veggie Tacos", category: "Mexican", price: 329, rating: 4.6, time: "18 min", image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=900&q=80" },
  { id: 13, name: "Paneer Butter Masala", category: "Indian", price: 479, rating: 4.9, time: "30 min", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80" },
  { id: 14, name: "Dal Tadka", category: "Indian", price: 299, rating: 4.7, time: "25 min", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80" },
  { id: 15, name: "Veg Hakka Noodles", category: "Chinese", price: 349, rating: 4.6, time: "20 min", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80" },
  { id: 16, name: "Veg Manchurian", category: "Chinese", price: 399, rating: 4.7, time: "25 min", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=80" },
  { id: 17, name: "Mushroom Risotto", category: "Italian", price: 549, rating: 4.8, time: "35 min", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80" },
  { id: 18, name: "Vegetable Lasagna", category: "Italian", price: 599, rating: 4.8, time: "40 min", image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=80" },
  { id: 19, name: "Quinoa Avocado Bowl", category: "Healthy", price: 449, rating: 4.7, time: "18 min", image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=900&q=80" },
  { id: 20, name: "Falafel Hummus Plate", category: "Healthy", price: 429, rating: 4.8, time: "22 min", image: "https://images.unsplash.com/photo-1593001874117-c99c800e3eb2?auto=format&fit=crop&w=900&q=80" }
];

const formatRupees = (value) => `₹${Number(value).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

function App() {
  const [dishes, setDishes] = useState(fallbackDishes);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [liked, setLiked] = useState([]);
  const [adminOpen, setAdminOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [dishForm, setDishForm] = useState({ name: "", category: "Indian", price: "", rating: "4.8", time: "20 min", image: "" });
  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [paymentError, setPaymentError] = useState("");
  const [upiQr, setUpiQr] = useState("");
  const [cardDetails, setCardDetails] = useState({ number: "", expiry: "", cvv: "" });
  const searchInputRef = useRef(null);
  const categories = useMemo(() => ["All", ...new Set(dishes.map((dish) => dish.category).filter(Boolean))], [dishes]);

  const refreshDishes = (nextCategory = category, nextQuery = query) => {
    const params = new URLSearchParams({ category: nextCategory, search: nextQuery });
    return fetch(`/api/dishes?${params}`)
      .then((res) => res.ok ? res.json() : Promise.reject())
      .then(setDishes)
      .catch(() => setDishes(fallbackDishes.filter((dish) =>
        (nextCategory === "All" || dish.category === nextCategory) &&
        dish.name.toLowerCase().includes(nextQuery.toLowerCase())
      )));
  };

  const resetForm = () => {
    setEditingId(null);
    setDishForm({ name: "", category: "Indian", price: "", rating: "4.8", time: "20 min", image: "" });
    setFormError("");
    setFormSuccess("");
  };

  const saveDish = async (event) => {
    event.preventDefault();
    setFormError("");
    setFormSuccess("");
    if (!dishForm.name.trim() || !dishForm.category.trim()) {
      setFormError("Dish name and category are required.");
      return;
    }
    if (!dishForm.price || Number(dishForm.price) < 200 || Number(dishForm.price) > 800) {
      setFormError("Enter a price from ₹200 to ₹800.");
      return;
    }
    const wasEditing = Boolean(editingId);
    const payload = { ...dishForm, price: Number(dishForm.price), rating: Number(dishForm.rating), vegetarian: true };
    try {
      const response = await fetch(editingId ? `/api/dishes/${editingId}` : "/api/dishes", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error((await response.json()).message || "Unable to save dish");
      setEditingId(null);
      setDishForm({ name: "", category: "Indian", price: "", rating: "4.8", time: "20 min", image: "" });
      setCategory("All");
      setQuery("");
      setFormSuccess(wasEditing ? "Dish updated successfully." : "Dish added successfully.");
      await refreshDishes("All", "");
    } catch (error) {
      setFormError(error.message);
    }
  };

  const editDish = (dish) => {
    setEditingId(dish.id);
    setDishForm({ name: dish.name, category: dish.category, price: dish.price, rating: dish.rating, time: dish.time, image: dish.image || "" });
  };

  const deleteDish = async (id) => {
    if (!window.confirm("Delete this dish?")) return;
    try {
      const response = await fetch(`/api/dishes/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error((await response.json()).message || "Unable to delete dish");
      await refreshDishes("All", "");
    } catch (error) {
      setFormError(error.message);
    }
  };

  useEffect(() => {
    refreshDishes(category, query);
  }, [category, query]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("foody-favorites") || "[]");
      setLiked(saved.map(String));
    } catch {
      setLiked([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("foody-favorites", JSON.stringify(liked));
  }, [liked]);

  const cartCount = useMemo(() => cart.length, [cart]);
  const cartTotal = useMemo(() => cart.reduce((total, dish) => total + Number(dish.price), 0), [cart]);
  const favoriteDishes = useMemo(() => dishes.filter((dish) => liked.includes(String(dish.id))), [dishes, liked]);
  const cartGroups = useMemo(() => {
    const groups = new Map();
    cart.forEach((dish) => {
      const key = String(dish.id);
      const existing = groups.get(key);
      if (existing) existing.quantity += 1;
      else groups.set(key, { dish, quantity: 1 });
    });
    return [...groups.values()];
  }, [cart]);

  const focusSearch = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => searchInputRef.current?.focus(), 350);
  };

  const changeCartQuantity = (dish, direction) => {
    if (direction > 0) {
      setCart((current) => [...current, dish]);
      return;
    }
    setCart((current) => {
      const index = current.findIndex((item) => String(item.id) === String(dish.id));
      if (index === -1) return current;
      return [...current.slice(0, index), ...current.slice(index + 1)];
    });
  };

  useEffect(() => {
    if (paymentMethod !== "upi" || cartTotal <= 0) {
      setUpiQr("");
      return;
    }
    const upiUrl = `upi://pay?pa=foody@upi&pn=Foody&am=${cartTotal.toFixed(2)}&cu=INR&tn=Foody%20order`;
    QRCode.toDataURL(upiUrl, { width: 220, margin: 2 })
      .then(setUpiQr)
      .catch(() => setUpiQr(""));
  }, [paymentMethod, cartTotal]);

  const placeOrder = () => {
    if (cart.length === 0) return;
    setPaymentError("");
    if (paymentMethod === "card") {
      const digits = cardDetails.number.replace(/\D/g, "");
      if (digits.length !== 16 || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardDetails.expiry) || !/^\d{3,4}$/.test(cardDetails.cvv)) {
        setPaymentError("Enter a valid 16-digit card number, MM/YY expiry, and CVV.");
        return;
      }
    }
    const items = cartGroups.map(({ dish, quantity }) => ({ ...dish, quantity }));
    setReceipt({
      number: `FD-${Date.now().toString().slice(-6)}`,
      date: new Date(),
      items,
      total: cartTotal,
      paymentMethod
    });
    setCart([]);
    setCartOpen(false);
    setOrderSuccess(paymentMethod === "cod" ? "Order placed successfully! Pay on delivery." : "Order placed successfully!");
  };

  const toggleFavorite = (dish) => {
    const id = String(dish.id);
    setLiked((old) => old.includes(id) ? old.filter((item) => item !== id) : [...old, id]);
  };

  return (
    <>
      <header id="top">
        <a className="brand" href="#top"><ChefHat size={26} /> foody<span>.</span></a>
        <nav className={mobileNavOpen ? "open" : ""}>
          <a className="active" href="#menu">Menu</a>
          <a href="#story">Our story</a>
          <a href="#footer">Contact</a>
          <button className="manage-link" onClick={() => setAdminOpen(true)}>Manage</button>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search menu" onClick={focusSearch}><Search size={20} /></button>
          <button className="favorites-header" aria-label="Open favorites" onClick={() => setFavoritesOpen(true)}><Heart size={20} /><b>{favoriteDishes.length}</b></button>
          <button className="cart" aria-label="Open cart" onClick={() => setCartOpen(true)}><ShoppingBag size={20} /><b>{cartCount}</b></button>
          <button className="menu-button" aria-label="Toggle navigation" onClick={() => setMobileNavOpen((open) => !open)}><Menu /></button>
        </div>
      </header>

      <main>
        {favoritesOpen && (
          <>
            <button className="drawer-backdrop" aria-label="Close favorites" onClick={() => setFavoritesOpen(false)} />
            <aside className="favorites-drawer" aria-label="Favorite dishes">
              <div className="cart-heading"><h2>Favorites</h2><button onClick={() => setFavoritesOpen(false)} aria-label="Close favorites"><X /></button></div>
              {favoriteDishes.length === 0 ? (
                <p className="cart-empty">No favorite dishes yet. Tap a heart to add one.</p>
              ) : (
                <div className="favorite-items">
                  {favoriteDishes.map((dish) => (
                    <div className="favorite-row" key={dish.id}>
                      <img src={dish.image} alt="" />
                      <div><strong>{dish.name}</strong><small>{formatRupees(dish.price)}</small></div>
                      <button className="favorite-add" onClick={() => setCart((current) => [...current, dish])}>Add</button>
                      <button className="favorite-remove" onClick={() => toggleFavorite(dish)} aria-label={`Remove ${dish.name} from favorites`}><Heart fill="currentColor" /></button>
                    </div>
                  ))}
                </div>
              )}
            </aside>
          </>
        )}
        {cartOpen && (
          <>
            <button className="drawer-backdrop" aria-label="Close cart" onClick={() => setCartOpen(false)} />
            <aside className="cart-drawer" aria-label="Shopping cart">
              <div className="cart-heading"><h2>Your cart</h2><button onClick={() => setCartOpen(false)} aria-label="Close cart"><X /></button></div>
              {cartGroups.length === 0 ? <p className="cart-empty">Your cart is empty.</p> : (
                <>
                  <div className="cart-items">
                    {cartGroups.map(({ dish, quantity }) => (
                      <div className="cart-row" key={dish.id}>
                        <img src={dish.image} alt="" />
                        <div><strong>{dish.name}</strong><small>{formatRupees(dish.price)}</small></div>
                        <div className="quantity">
                          <button onClick={() => changeCartQuantity(dish, -1)} aria-label={`Remove one ${dish.name}`}><Minus size={13} /></button>
                          <span>{quantity}</span>
                          <button onClick={() => changeCartQuantity(dish, 1)} aria-label={`Add one ${dish.name}`}><Plus size={13} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="cart-total"><span>Total</span><strong>{formatRupees(cartTotal)}</strong></div>
                  <div className="payment-options">
                    <h3>Payment method</h3>
                    <label><input type="radio" name="payment" value="upi" checked={paymentMethod === "upi"} onChange={(e) => setPaymentMethod(e.target.value)} /> UPI QR</label>
                    <label><input type="radio" name="payment" value="card" checked={paymentMethod === "card"} onChange={(e) => setPaymentMethod(e.target.value)} /> Card</label>
                    <label><input type="radio" name="payment" value="cod" checked={paymentMethod === "cod"} onChange={(e) => setPaymentMethod(e.target.value)} /> Cash on delivery</label>
                    {paymentMethod === "upi" && (
                      <div className="upi-payment">
                        {upiQr ? <img src={upiQr} alt={`UPI QR for ${formatRupees(cartTotal)}`} /> : <p>Generating QR…</p>}
                        <small>Demo VPA: foody@upi · Replace with your merchant VPA</small>
                      </div>
                    )}
                    {paymentMethod === "card" && (
                      <div className="card-payment">
                        <input inputMode="numeric" maxLength="16" placeholder="Card number" value={cardDetails.number} onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value.replace(/\D/g, "") })} />
                        <input maxLength="5" placeholder="MM/YY" value={cardDetails.expiry} onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })} />
                        <input inputMode="numeric" maxLength="4" placeholder="CVV" value={cardDetails.cvv} onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, "") })} />
                        <small>Demo checkout only. Never enter real card data here; use a PCI-compliant payment provider for production.</small>
                      </div>
                    )}
                    {paymentError && <p className="form-error">{paymentError}</p>}
                  </div>
                  <button className="checkout" onClick={placeOrder}>Place order</button>
                </>
              )}
              {orderSuccess && <p className="form-success">{orderSuccess}</p>}
            </aside>
          </>
        )}
        {receipt && (
          <>
            <button className="receipt-backdrop" aria-label="Close receipt" onClick={() => setReceipt(null)} />
            <section className="receipt" aria-label="Order receipt">
              <div className="receipt-actions">
                <button onClick={() => window.print()}><Printer size={16} /> Print</button>
                <button onClick={() => setReceipt(null)} aria-label="Close receipt"><X /></button>
              </div>
              <div className="receipt-brand"><ChefHat size={26} /> foody<span>.</span></div>
              <p className="receipt-status">{receipt.paymentMethod === "cod" ? "Pay on delivery · Order confirmed" : "Payment received · Order confirmed"}</p>
              <h2>Thank you!</h2>
              <p className="receipt-meta">Receipt {receipt.number}<br />{receipt.date.toLocaleString()}<br />Payment: {receipt.paymentMethod === "upi" ? "UPI" : receipt.paymentMethod === "card" ? "Card" : "Cash on delivery"}</p>
              <div className="receipt-items">
                {receipt.items.map((item) => (
                  <div key={item.id}><span>{item.quantity} × {item.name}</span><strong>{formatRupees(Number(item.price) * item.quantity)}</strong></div>
                ))}
              </div>
              <div className="receipt-total"><span>Total</span><strong>{formatRupees(receipt.total)}</strong></div>
            </section>
          </>
        )}
        {adminOpen && (
          <section className="admin-panel" aria-label="Dish management">
            <div className="admin-heading">
              <div><p className="eyebrow">Database CRUD</p><h2>Manage dishes</h2></div>
              <button className="admin-close" onClick={() => setAdminOpen(false)} aria-label="Close"><X /></button>
            </div>
            <form className="dish-form" onSubmit={saveDish}>
              <input required placeholder="Dish name" value={dishForm.name} onChange={(e) => setDishForm({ ...dishForm, name: e.target.value })} />
              <input required placeholder="Category" value={dishForm.category} onChange={(e) => setDishForm({ ...dishForm, category: e.target.value })} />
              <input required type="number" min="200" max="800" step="1" placeholder="Price (₹200–₹800)" value={dishForm.price} onChange={(e) => setDishForm({ ...dishForm, price: e.target.value })} />
              <input required type="number" min="0" max="5" step="0.1" placeholder="Rating" value={dishForm.rating} onChange={(e) => setDishForm({ ...dishForm, rating: e.target.value })} />
              <input required placeholder="Time" value={dishForm.time} onChange={(e) => setDishForm({ ...dishForm, time: e.target.value })} />
              <input placeholder="Image URL" value={dishForm.image} onChange={(e) => setDishForm({ ...dishForm, image: e.target.value })} />
              <button className="save-dish" type="submit">{editingId ? "Update dish" : "Add dish"} <Plus size={16} /></button>
              {editingId && <button type="button" className="cancel-edit" onClick={resetForm}>Cancel</button>}
              {formError && <p className="form-error">{formError}</p>}
              {formSuccess && <p className="form-success">{formSuccess}</p>}
            </form>
            <div className="admin-list">
              {dishes.map((dish) => (
                <div className="admin-row" key={dish.id}>
                  <img src={dish.image} alt="" />
                  <strong>{dish.name}</strong>
                  <span>{dish.category}</span>
                  <b>{formatRupees(dish.price)}</b>
                  <button onClick={() => editDish(dish)} aria-label={`Edit ${dish.name}`}><Pencil size={16} /></button>
                  <button onClick={() => deleteDish(dish.id)} aria-label={`Delete ${dish.name}`}><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
          </section>
        )}
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Fresh · Local · Delicious</p>
            <h1>Food that makes<br /><em>you happy.</em></h1>
            <p className="intro">Thoughtfully prepared dishes made with fresh ingredients and delivered straight to your door.</p>
            <a className="primary" href="#menu">Explore menu <ArrowRight size={18} /></a>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85" alt="Colorful healthy dinner bowl" />
            <div className="rating-card"><strong>4.9</strong><span><Star fill="currentColor" size={15} /> <small>2k+ reviews</small></span></div>
          </div>
        </section>

        <section className="menu-section" id="menu">
          <div className="section-heading">
            <div><p className="eyebrow">From our kitchen</p><h2>Popular dishes</h2></div>
            <label className="search"><Search size={18} /><input ref={searchInputRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search dishes" /></label>
          </div>
          <div className="categories">
            {categories.map((item) => <button key={item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="dish-grid">
            {dishes.map((dish) => (
              <article className="dish-card" key={dish.id}>
                <div className="dish-image">
                  <img src={dish.image} alt={dish.name} />
                  <button className={liked.includes(String(dish.id)) ? "heart liked" : "heart"} onClick={() => toggleFavorite(dish)} aria-label={liked.includes(String(dish.id)) ? "Remove from favorites" : "Add to favorites"}><Heart fill={liked.includes(String(dish.id)) ? "currentColor" : "none"} /></button>
                </div>
                <div className="dish-info">
                  <p>{dish.category}</p>
                  <h3>{dish.name}</h3>
                  <div className="meta"><span><Star fill="currentColor" size={15} /> {dish.rating}</span><span><Clock3 size={15} /> {dish.time}</span></div>
                  <div className="dish-bottom"><strong>{formatRupees(dish.price)}</strong><button onClick={() => setCart((old) => [...old, dish])}>Add <b>+</b></button></div>
                </div>
              </article>
            ))}
          </div>
          {dishes.length === 0 && <p className="empty">No dishes found. Try another search.</p>}
        </section>

        <section className="story" id="story">
          <div><p className="eyebrow">Made with care</p><h2>Simple ingredients.<br />Remarkable meals.</h2></div>
          <p>We partner with local growers and choose every ingredient with care, turning honest seasonal produce into food worth gathering around.</p>
        </section>
      </main>

      <footer id="footer"><a className="brand" href="#"><ChefHat size={26} /> foody<span>.</span></a><p>Good food, good mood.</p><p>© 2026 Foody</p></footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
