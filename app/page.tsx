"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  ChevronRight,
  Clock3,
  Command,
  Heart,
  LayoutDashboard,
  MapPin,
  Moon,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  TrendingUp,
  Truck,
  UsersRound,
  WalletCards
} from "lucide-react";

type Restaurant = {
  id: number;
  name: string;
  cuisine: string;
  city: string;
  rating: number;
  price: string;
  delivery: string;
  dishes: number;
  image: string;
  accent: string;
  tags: string[];
  signature: string;
};

const restaurants: Restaurant[] = [
  {
    id: 1,
    name: "Pizza Paradise",
    cuisine: "Italian, Pizza",
    city: "Bandra, Mumbai",
    rating: 4.8,
    price: "Rs 299 for one",
    delivery: "25-30 min",
    dishes: 48,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1100&q=85",
    accent: "from-orange-500 to-rose-500",
    tags: ["Pizza", "Fast delivery", "Veg"],
    signature: "Wood-fired Margherita"
  },
  {
    id: 2,
    name: "Burger House",
    cuisine: "American, Burgers",
    city: "Koramangala, Bengaluru",
    rating: 4.6,
    price: "Rs 199 for one",
    delivery: "18-25 min",
    dishes: 36,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1100&q=85",
    accent: "from-amber-500 to-red-500",
    tags: ["Burgers", "Combos", "Fast delivery"],
    signature: "Double cheese burger"
  },
  {
    id: 3,
    name: "Curry Kingdom",
    cuisine: "Indian, North Indian",
    city: "Khan Market, Delhi",
    rating: 4.9,
    price: "Rs 249 for one",
    delivery: "30-40 min",
    dishes: 64,
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1100&q=85",
    accent: "from-emerald-500 to-lime-500",
    tags: ["Indian", "Family meals", "Veg"],
    signature: "Paneer tikka masala"
  },
  {
    id: 4,
    name: "Sushi World",
    cuisine: "Japanese, Sushi",
    city: "Park Street, Kolkata",
    rating: 4.7,
    price: "Rs 349 for one",
    delivery: "35-45 min",
    dishes: 28,
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=1100&q=85",
    accent: "from-cyan-500 to-teal-500",
    tags: ["Sushi", "Premium", "Healthy"],
    signature: "California roll box"
  }
];

const featuredDishes = [
  ["Paneer Tikka Bowl", "Curry Kingdom", "Rs 329", "4.9"],
  ["Truffle Cheese Pizza", "Pizza Paradise", "Rs 399", "4.8"],
  ["Loaded Crunch Burger", "Burger House", "Rs 279", "4.7"]
];

const orders = [
  ["Pizza Paradise", "Out for delivery", "2 pizzas, garlic bread", "Arrives in 12 min"],
  ["Curry Kingdom", "Delivered", "Paneer thali, gulab jamun", "Yesterday"],
  ["Burger House", "Preparing", "Burger combo for 2", "Kitchen live"]
];

const categories = ["All", "Pizza", "Burgers", "Indian", "Sushi", "Veg"];
const chart = [58, 76, 64, 91, 84, 112, 128];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [favorites, setFavorites] = useState<number[]>([1, 3]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 750);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesQuery = `${restaurant.name} ${restaurant.cuisine} ${restaurant.city} ${restaurant.signature}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || restaurant.tags.includes(activeCategory);
      return matchesQuery && matchesCategory;
    });
  }, [activeCategory, query]);

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  return (
    <main className="min-h-screen overflow-hidden text-slate-950 transition-colors duration-500 dark:text-white">
      <Navbar darkMode={darkMode} onThemeToggle={() => setDarkMode((value) => !value)} />

      <section className="relative px-4 pb-14 pt-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.98fr_1.02fr]">
          <motion.div
            initial={false}
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.65 }}
            className="max-w-3xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200/70 bg-white/70 px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10 dark:text-orange-200">
              <Sparkles size={16} />
              Premium food ordering, delivered fast
            </div>
            <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-normal text-balance sm:text-6xl lg:text-7xl">
              Order food online from the best restaurants near you.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              TasteTrack is a modern food delivery experience with restaurant
              discovery, menu browsing, smart search, favorites, cart checkout,
              live order tracking, and admin analytics.
            </p>

            <div className="glass mt-8 max-w-2xl rounded-[2rem] p-3">
              <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
                <label className="flex min-h-14 items-center gap-3 rounded-3xl bg-white/70 px-4 dark:bg-white/10">
                  <Search className="text-slate-400" size={20} />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search pizza, biryani, burger, restaurant"
                    className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-slate-400"
                  />
                </label>
                <button className="flex min-h-14 items-center justify-center gap-2 rounded-3xl border border-slate-200 bg-white px-5 text-sm font-bold text-slate-800 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10 dark:bg-white/10 dark:text-white">
                  <SlidersHorizontal size={18} />
                  Filters
                </button>
                <button className="premium-gradient flex min-h-14 items-center justify-center gap-2 rounded-3xl px-6 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5">
                  <ShoppingBag size={18} />
                  Order now
                </button>
              </div>
            </div>

            <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
              {[
                ["8k+", "orders today"],
                ["22 min", "avg delivery"],
                ["4.8/5", "food rating"]
              ].map(([value, label]) => (
                <div key={label} className="glass rounded-3xl p-4">
                  <div className="font-display text-2xl font-bold">{value}</div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="relative"
          >
            <div className="glass relative overflow-hidden rounded-[2.2rem] p-3">
              <img
                src="https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=1300&q=90"
                alt="Fresh food delivery spread"
                className="h-[34rem] w-full rounded-[1.7rem] object-cover"
              />
              <div className="absolute inset-x-7 bottom-7 rounded-[1.7rem] bg-slate-950/72 p-5 text-white backdrop-blur-xl">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-orange-200">
                      Trending meal tonight
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold">
                      Paneer Tikka Bowl
                    </h2>
                  </div>
                  <div className="rounded-2xl bg-white/15 px-3 py-2 text-sm font-bold">
                    Rs 329
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
                  <span className="rounded-2xl bg-white/12 px-3 py-2">30 min</span>
                  <span className="rounded-2xl bg-white/12 px-3 py-2">4.9 star</span>
                  <span className="rounded-2xl bg-white/12 px-3 py-2">Hot deal</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="restaurants" className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Food delivery"
            title="Popular restaurants ready for online orders"
            action="View all menus"
          />
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap rounded-full px-5 py-3 text-sm font-bold transition ${
                  activeCategory === category
                    ? "premium-gradient text-white shadow-glow"
                    : "glass text-slate-700 hover:-translate-y-0.5 dark:text-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {loading
              ? Array.from({ length: 4 }).map((_, index) => <RestaurantSkeleton key={index} />)
              : filteredRestaurants.map((restaurant, index) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    index={index}
                    isFavorite={favorites.includes(restaurant.id)}
                    onFavorite={() => toggleFavorite(restaurant.id)}
                  />
                ))}
          </div>
        </div>
      </section>

      <section id="menu" className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Menu picks"
            title="Best-selling dishes customers keep adding to cart"
            action="Open cart"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {featuredDishes.map(([dish, restaurant, price, rating]) => (
              <div key={dish} className="glass rounded-[1.75rem] p-5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/12 text-orange-500">
                  <ShoppingBag size={22} />
                </div>
                <h3 className="font-display text-xl font-bold">{dish}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
                  {restaurant}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-display text-2xl font-bold">{price}</span>
                  <span className="flex items-center gap-1 rounded-2xl bg-emerald-500/12 px-3 py-2 text-sm font-extrabold text-emerald-600 dark:text-emerald-300">
                    <Star size={15} className="fill-current" />
                    {rating}
                  </span>
                </div>
                <button className="premium-gradient mt-5 w-full rounded-2xl px-5 py-3 text-sm font-extrabold text-white shadow-glow">
                  Add to cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="dashboard" className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <UserDashboard favoriteCount={favorites.length} />
          <AdminDashboard />
        </div>
      </section>

      <section id="map" className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Delivery map"
            title="Restaurants and delivery zones near your location"
            action="Track rider"
          />
          <div className="grid gap-5 lg:grid-cols-[0.72fr_0.28fr]">
            <div className="glass overflow-hidden rounded-[2rem] p-3">
              <iframe
                title="TasteTrack delivery map"
                src="https://www.google.com/maps?q=restaurants%20Mumbai%20India&output=embed"
                className="h-[25rem] w-full rounded-[1.5rem] border-0"
                loading="lazy"
              />
            </div>
            <div className="glass rounded-[2rem] p-6">
              <Truck className="mb-5 text-orange-500" size={28} />
              <h3 className="font-display text-2xl font-bold">Live delivery tracking</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                Show active kitchens, delivery partners, estimated arrival time,
                and neighborhood demand from one polished operations view.
              </p>
              <div className="mt-6 space-y-3">
                {["Bandra West", "Indiranagar", "Khan Market"].map((area, index) => (
                  <div
                    key={area}
                    className="flex items-center justify-between rounded-2xl bg-white/60 p-4 dark:bg-white/10"
                  >
                    <span className="font-bold">{area}</span>
                    <span className="text-sm text-slate-500 dark:text-slate-300">
                      {42 - index * 8} live orders
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Navbar({
  darkMode,
  onThemeToggle
}: {
  darkMode: boolean;
  onThemeToggle: () => void;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-white/72 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/58">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <span className="premium-gradient grid h-11 w-11 place-items-center rounded-2xl text-white shadow-glow">
            <ShoppingBag size={22} />
          </span>
          <span>
            <span className="block font-display text-xl font-extrabold">TasteTrack</span>
            <span className="block text-xs font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Food Order Online
            </span>
          </span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-bold text-slate-600 dark:text-slate-300 md:flex">
          <a href="#restaurants" className="hover:text-orange-500">Restaurants</a>
          <a href="#menu" className="hover:text-orange-500">Menu</a>
          <a href="#dashboard" className="hover:text-orange-500">Orders</a>
          <a href="#map" className="hover:text-orange-500">Delivery</a>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onThemeToggle}
            aria-label="Toggle color theme"
            className="grid h-11 w-11 place-items-center rounded-2xl border border-slate-200 bg-white/80 text-slate-700 transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10 dark:text-white"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href="#menu"
            className="premium-gradient hidden rounded-2xl px-5 py-3 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 sm:inline-flex"
          >
            Order food
          </a>
        </div>
      </nav>
    </header>
  );
}

function SectionHeader({
  eyebrow,
  title,
  action
}: {
  eyebrow: string;
  title: string;
  action: string;
}) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-orange-500">
          {eyebrow}
        </p>
        <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-normal sm:text-4xl">
          {title}
        </h2>
      </div>
      <button className="flex w-fit items-center gap-2 rounded-2xl border border-slate-200 bg-white/70 px-5 py-3 text-sm font-bold text-slate-700 transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10 dark:text-white">
        {action}
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

function RestaurantCard({
  restaurant,
  index,
  isFavorite,
  onFavorite
}: {
  restaurant: Restaurant;
  index: number;
  isFavorite: boolean;
  onFavorite: () => void;
}) {
  return (
    <motion.article
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group glass overflow-hidden rounded-[1.75rem] p-3"
    >
      <div className="relative overflow-hidden rounded-[1.35rem]">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className={`absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t ${restaurant.accent} opacity-70`} />
        <button
          onClick={onFavorite}
          aria-label="Toggle favorite"
          className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-2xl bg-white/86 text-slate-900 backdrop-blur transition hover:scale-105"
        >
          <Heart
            size={19}
            className={isFavorite ? "fill-rose-500 text-rose-500" : ""}
          />
        </button>
      </div>
      <div className="p-2 pt-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold">{restaurant.name}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
              {restaurant.cuisine} | {restaurant.city}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-2xl bg-emerald-500/12 px-3 py-2 text-sm font-extrabold text-emerald-600 dark:text-emerald-300">
            <Star size={15} className="fill-current" />
            {restaurant.rating}
          </div>
        </div>
        <p className="mt-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
          Signature: {restaurant.signature}
        </p>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-bold text-slate-500 dark:text-slate-300">
          <span className="rounded-2xl bg-white/62 px-2 py-3 dark:bg-white/10">
            {restaurant.delivery}
          </span>
          <span className="rounded-2xl bg-white/62 px-2 py-3 dark:bg-white/10">
            {restaurant.price}
          </span>
          <span className="rounded-2xl bg-white/62 px-2 py-3 dark:bg-white/10">
            {restaurant.dishes} dishes
          </span>
        </div>
        <button className="premium-gradient mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold text-white shadow-glow transition hover:-translate-y-0.5">
          View menu
          <ShoppingBag size={17} />
        </button>
      </div>
    </motion.article>
  );
}

function RestaurantSkeleton() {
  return (
    <div className="glass rounded-[1.75rem] p-3">
      <div className="skeleton h-56 rounded-[1.35rem]" />
      <div className="space-y-3 p-2 pt-5">
        <div className="skeleton h-6 w-2/3 rounded-full" />
        <div className="skeleton h-4 w-4/5 rounded-full" />
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="skeleton h-10 rounded-2xl" />
          <div className="skeleton h-10 rounded-2xl" />
          <div className="skeleton h-10 rounded-2xl" />
        </div>
        <div className="skeleton h-12 rounded-2xl" />
      </div>
    </div>
  );
}

function UserDashboard({ favoriteCount }: { favoriteCount: number }) {
  return (
    <motion.section
      initial={false}
      whileInView="show"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ duration: 0.55 }}
      className="glass rounded-[2rem] p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-orange-500">
            User dashboard
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold">Your food order center</h2>
        </div>
        <LayoutDashboard className="text-orange-500" size={30} />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Metric icon={<PackageCheck size={18} />} label="Orders" value="12" />
        <Metric icon={<Heart size={18} />} label="Favorites" value={`${favoriteCount}`} />
        <Metric icon={<WalletCards size={18} />} label="Saved" value="Rs 840" />
      </div>

      <div className="mt-7">
        <h3 className="font-display text-xl font-bold">Order history</h3>
        <div className="mt-4 space-y-3">
          {orders.map(([name, status, detail, eta]) => (
            <div
              key={`${name}-${status}`}
              className="flex flex-col justify-between gap-3 rounded-3xl bg-white/58 p-4 dark:bg-white/10 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-bold">{name}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
                  {detail} | {eta}
                </p>
              </div>
              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-extrabold ${
                  status === "Delivered"
                    ? "bg-emerald-500/14 text-emerald-600 dark:text-emerald-300"
                    : "bg-amber-500/14 text-amber-600 dark:text-amber-300"
                }`}
              >
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function AdminDashboard() {
  return (
    <motion.section
      initial={false}
      whileInView="show"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ duration: 0.55, delay: 0.1 }}
      className="glass rounded-[2rem] p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-teal-500">
            Admin dashboard
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold">Orders, kitchens, and delivery growth</h2>
        </div>
        <BarChart3 className="text-teal-500" size={30} />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Metric icon={<TrendingUp size={18} />} label="Revenue" value="Rs 18.2L" />
        <Metric icon={<UsersRound size={18} />} label="Customers" value="9,842" />
        <Metric icon={<ShieldCheck size={18} />} label="On-time" value="94%" />
      </div>

      <div className="mt-7 rounded-[1.5rem] bg-white/58 p-4 dark:bg-white/10">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-display text-xl font-bold">Weekly online order volume</h3>
          <span className="rounded-full bg-emerald-500/14 px-3 py-1 text-xs font-extrabold text-emerald-600 dark:text-emerald-300">
            +24.8%
          </span>
        </div>
        <div className="flex h-52 items-end gap-3">
          {chart.map((height, index) => (
            <motion.div
              key={height}
              initial={false}
              whileInView={{ height: `${height}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.05 }}
              className="premium-gradient min-h-8 flex-1 rounded-t-2xl"
            />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-7 text-center text-xs font-bold text-slate-500 dark:text-slate-400">
          {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
            <span key={`${day}-${index}`}>{day}</span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function Metric({
  icon,
  label,
  value
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-3xl bg-white/58 p-4 dark:bg-white/10">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500/12 text-orange-500">
        {icon}
      </div>
      <div className="font-display text-2xl font-bold">{value}</div>
      <div className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
        {label}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="px-4 pb-8 pt-12 sm:px-6 lg:px-8">
      <div className="glass mx-auto max-w-7xl rounded-[2rem] p-6">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="premium-gradient grid h-11 w-11 place-items-center rounded-2xl text-white">
                <Command size={22} />
              </span>
              <span className="font-display text-xl font-extrabold">TasteTrack</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">
              A premium food order online platform for browsing restaurants,
              adding dishes to cart, tracking delivery, and managing food orders.
            </p>
          </div>
          <div>
            <h3 className="font-display font-bold">Food ordering</h3>
            <div className="mt-4 space-y-3 text-sm font-semibold text-slate-500 dark:text-slate-300">
              <p>Restaurants</p>
              <p>Menus</p>
              <p>Cart checkout</p>
            </div>
          </div>
          <div>
            <h3 className="font-display font-bold">Delivery</h3>
            <div className="mt-4 space-y-3 text-sm font-semibold text-slate-500 dark:text-slate-300">
              <p className="flex items-center gap-2"><Clock3 size={15} /> 24/7 online orders</p>
              <p className="flex items-center gap-2"><Truck size={15} /> Live rider tracking</p>
              <p className="flex items-center gap-2"><Sparkles size={15} /> Fresh food deals</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
