"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download } from "lucide-react";

const categories = [
  "Indian Combo Meals",
  "Stuffed Paratha Meals",
  "Chinese & Starters",
  "Main Course",
  "Breads",
  "Rice & Pulao",
  "Pasta",
  "Sandwiches",
  "Fries",
  "Drinks (Beverages)",
];

const menuData: Record<string, any[]> = {
  "Indian Combo Meals": [
    {
      id: "ic1",
      name: "Chole with Jeera Rice",
      description:
        "Hearty chickpeas served with fragrant cumin rice.",
    },
    {
      id: "ic2",
      name: "Paneer Lababdar with Jeera Rice",
      description:
        "Savor the rich, creamy and a bit sweet gravy enveloping soft luscious paneer.",
    },
    {
      id: "ic3",
      name: "Paneer Lababdar with 2 Paratha",
      description:
        "Savor the rich, creamy and a bit sweet gravy enveloping soft luscious paneer.",
    },
    {
      id: "ic4",
      name: "Paneer Handi with 2 Paratha",
      description:
        "Traditional paneer handi served with 2 crispy parathas.",
    },
    {
      id: "ic5",
      name: "Matar Paneer with 2 Paratha",
      description:
        "Classic pea and paneer curry with 2 parathas.",
    },
    {
      id: "ic6",
      name: "Sev Tamatar with 2 Paratha",
      description:
        "Indore's favorite savory tomato curry with 2 parathas.",
    },
    {
      id: "ic7",
      name: "Aloo Jeera with 2 Paratha",
      description:
        "Simple yet delicious cumin potatoes with 2 parathas.",
    },
    {
      id: "ic8",
      name: "Chole Bhature [2 Bhature]",
      description:
        "The ultimate North Indian comfort food.",
    },
    {
      id: "ic9",
      name: "Dal Makhani With Jeera Rice",
      description:
        "Slow-cooked black lentils with jeera rice.",
    },
    {
      id: "ic10",
      name: "Dal Fry With Jeera Rice",
      description:
        "Yellow dal tempering with aromatic spices and rice.",
    },
  ],

  "Stuffed Paratha Meals": [
    {
      id: "sp1",
      name: "2 Aloo Paratha",
      description: "Served with curd and pickle.",
    },
    {
      id: "sp2",
      name: "2 Gobi Paratha",
      description: "Served with curd and pickle.",
    },
    {
      id: "sp3",
      name: "2 Aloo Pyaaz Paratha",
      description: "Served with curd and pickle.",
    },
    {
      id: "sp4",
      name: "2 Sev Paratha",
      description: "Served with curd and pickle.",
    },
    {
      id: "sp5",
      name: "2 Paneer Paratha",
      description: "Served with curd and pickle.",
    },
  ],

  "Chinese & Starters": [
    {
      id: "ch1",
      name: "Honey Chilli Potato",
      description:
        "[300 g, Serves 2-3] Crispy potato fingers tossed in honey chilli sauce.",
    },
    {
      id: "ch2",
      name: "Veg Manchurian Dry",
      description:
        "[300 g, Serves 2-3] Fried veg balls in spicy dry manchurian sauce.",
    },
    {
      id: "ch3",
      name: "Chilli Paneer Dry",
      description:
        "[300 g, Serves 2-3] Indo-Chinese style paneer with peppers.",
    },
    {
      id: "ch4",
      name: "Veg Manchurian Gravy",
      description:
        "[300 g, Serves 2-3] Veg balls in a savory, thick gravy.",
    },
    {
      id: "ch5",
      name: "Chilli Paneer Gravy",
      description:
        "[300 g, Serves 2-3] Paneer cubes in a tangy gravy.",
    },
    {
      id: "ch6",
      name: "Crispy Corn",
      description:
        "[200 g, Serves 2-3] Sweet corn kernels fried to perfection.",
    },
    {
      id: "ch7",
      name: "Chinese Bhel",
      description:
        "[300 g, Serves 2-3] Crispy noodles with fresh veggies and sauces.",
    },
  ],

  "Main Course": [
    {
      id: "mc1",
      name: "Chole Paneer",
      description:
        "Chickpeas and paneer in a rich gravy.",
    },
    {
      id: "mc2",
      name: "Matar Paneer",
      description:
        "Classic green peas and paneer curry.",
    },
    {
      id: "mc3",
      name: "Paneer Masala",
      description:
        "Paneer cooked in a spicy onion-tomato masala.",
    },
    {
      id: "mc4",
      name: "Paneer Do Pyaaza",
      description:
        "Paneer cooked with double the quantity of onions.",
    },
    {
      id: "mc5",
      name: "Butter Paneer Masala",
      description:
        "Rich and creamy buttery tomato gravy.",
    },
    {
      id: "mc6",
      name: "Paneer Kolhapuri",
      description:
        "Spicy and flavorful Maharashtrian style paneer.",
    },
    {
      id: "mc7",
      name: "Paneer Handi",
      description:
        "Paneer cooked in a traditional clay pot style.",
    },
    {
      id: "mc8",
      name: "Paneer Achari",
      description:
        "Tangy paneer with pickling spices.",
    },
    {
      id: "mc9",
      name: "Paneer Lababdar",
      description:
        "Creamy and delicious tomato-based gravy.",
    },
    {
      id: "mc10",
      name: "Paneer Chatpata",
      description:
        "Zesty and tangy paneer preparation.",
    },
    {
      id: "mc11",
      name: "Kadhai Paneer",
      description:
        "Paneer with bell peppers in a freshly ground spice mix.",
    },
    {
      id: "mc12",
      name: "Paneer Tikka Masala",
      description:
        "Tandoori paneer tikka in a rich gravy.",
    },
    {
      id: "mc13",
      name: "Paneer Hyderabadi",
      description:
        "Green gravy based paneer with spinach and mint.",
    },
    {
      id: "mc14",
      name: "Shahi Paneer",
      description:
        "Royal preparation with white gravy and nuts.",
    },
    {
      id: "mc15",
      name: "Paneer Pasanda",
      description:
        "Stuffed paneer sandwiches in a rich gravy.",
    },
    {
      id: "mc16",
      name: "Kaju Paneer",
      description:
        "Premium combo of cashews and paneer.",
    },
    {
      id: "mc17",
      name: "Paneer Bhurji",
      description:
        "Scrambled paneer with onions and spices.",
    },
    {
      id: "mc18",
      name: "Paneer Malai",
      description:
        "Very mild and creamy white paneer gravy.",
    },
    {
      id: "mc19",
      name: "Paneer Korma",
      description:
        "Luxurious Mughlai style paneer curry.",
    },
    {
      id: "mc20",
      name: "Paneer Lahori",
      description:
        "Spicy paneer specialty from the streets of Lahore.",
    },
  ],

  Breads: [
    {
      id: "br1",
      name: "Tawa Roti",
      description:
        "Freshly made whole wheat flatbread.",
    },
    {
      id: "br2",
      name: "Butter Tawa Roti",
      description:
        "Tawa roti brushed with premium butter.",
    },
    {
      id: "br3",
      name: "Paratha",
      description:
        "Crispy layered whole wheat flatbread.",
    },
  ],

  "Rice & Pulao": [
    {
      id: "rp1",
      name: "Matar Pulao",
      description:
        "Fragrant rice with green peas.",
    },
    {
      id: "rp2",
      name: "Veg Tawa Pulao",
      description:
        "Mumbai-style spicy vegetable rice.",
    },
    {
      id: "rp3",
      name: "Butter Khichdi",
      description:
        "Comforting rice and lentil porridge with butter.",
    },
    {
      id: "rp4",
      name: "Jeera Rice",
      description:
        "Basmati rice tempered with cumin.",
    },
    {
      id: "rp5",
      name: "Masala Rice",
      description:
        "Aromatic spicy rice preparation.",
    },
    {
      id: "rp6",
      name: "Steamed Rice",
      description:
        "Plain steamed fluffy basmati rice.",
    },
    {
      id: "rp7",
      name: "Veg Hyderabadi Biryani",
      description:
        "Authentic slow-cooked vegetable biryani.",
    },
  ],

  Pasta: [
    {
      id: "pa1",
      name: "White Sauce Pasta",
      description:
        "Creamy, cheesy Italian delight.",
    },
    {
      id: "pa2",
      name: "Red Sauce Pasta",
      description:
        "Tangy tomato-based spicy pasta.",
    },
  ],

  Sandwiches: [
    {
      id: "sa1",
      name: "Coleslaw Sandwich",
      description:
        "Fresh and creamy coleslaw filling.",
    },
    {
      id: "sa2",
      name: "Veg Sandwich",
      description:
        "Simple vegetable and chutney sandwich.",
    },
    {
      id: "sa3",
      name: "Veg Cheese Sandwich",
      description:
        "Classic grilled veggie sandwich with cheese.",
    },
    {
      id: "sa4",
      name: "Masala Sandwich",
      description:
        "Spicy potato masala filling.",
    },
    {
      id: "sa5",
      name: "Club Sandwich",
      description:
        "Hearty triple-layered grilled sandwich.",
    },
  ],

  Fries: [
    {
      id: "fr1",
      name: "Plain Salted Fries",
      description:
        "Classic crispy golden potato fries.",
    },
    {
      id: "fr2",
      name: "Peri Peri Fries",
      description:
        "Fries tossed in spicy peri peri seasoning.",
    },
    {
      id: "fr3",
      name: "Cheese Fries",
      description:
        "Fries topped with melting cheese sauce.",
    },
    {
      id: "fr4",
      name: "Tandoori Fries",
      description:
        "Fries with a smoky tandoori flavor.",
    },
  ],

  "Drinks (Beverages)": [
    {
      id: "dr1",
      name: "Cold Coffee",
      description:
        "Prepared fresh in our kitchen.",
    },
    {
      id: "dr2",
      name: "Chocolate Shake",
      description:
        "Rich and creamy chocolate delight.",
    },
    {
      id: "dr3",
      name: "Vanilla Shake",
      description:
        "Classic smooth vanilla bean flavor.",
    },
  ],
};

export default function Menu() {
  const [activeCategory, setActiveCategory] =
    useState("Indian Combo Meals");

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[#0f0f0f] text-white py-24 px-4"
    >
      {/* Background Images */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/menu/menu-1.png')",
          }}
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-[#1a1a1a]/90" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-[#d4a762] uppercase tracking-[0.3em] text-sm font-bold block mb-4">
            Indore&apos;s Best Veg Menu
          </span>

          <h2 className="text-4xl md:text-6xl font-bold mb-10">
            Explore Our{" "}
            <span className="text-[#d4a762] italic">
              Delicacies
            </span>
          </h2>

          {/* Categories */}
          <div className="flex overflow-x-auto md:flex-wrap gap-3 justify-start md:justify-center no-scrollbar pb-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() =>
                  setActiveCategory(category)
                }
                className={`flex-shrink-0 px-5 py-3 rounded-full border uppercase tracking-widest text-[10px] md:text-xs font-bold transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#d4a762] text-black border-[#d4a762]"
                    : "border-white/10 text-white/60 hover:border-[#d4a762] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <motion.div
          layout
          className="grid md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {menuData[activeCategory]?.map(
              (item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.95,
                  }}
                  transition={{
                    duration: 0.25,
                    delay: index * 0.03,
                  }}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-6 hover:bg-white/[0.06] transition-all duration-300"
                >
                  <h3 className="text-2xl font-bold text-[#d4a762] mb-3">
                    {item.name}
                  </h3>

                  <p className="text-white/70 leading-relaxed text-sm md:text-base">
                    {item.description}
                  </p>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </motion.div>

        {/* Buttons */}
        <div className="mt-20 text-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            {/* <a
              href="/digital-menu"
              target="_blank"
              className="inline-flex items-center gap-3 px-10 py-5 bg-[#d4a762] text-black rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-all duration-300"
            >
              <Download size={18} />
              <span>Full Digital Menu</span>
            </a> */}

            <a
              href="tel:+919669727643"
              className="inline-flex items-center gap-3 px-10 py-5 border border-white/20 text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all duration-300"
            >
              Call To Order
            </a>
          </div>

          <p className="mt-8 text-white/40 text-[10px] uppercase tracking-[0.3em] max-w-2xl mx-auto">
            * Pure vegetarian food made with premium ingredients and authentic flavors.
          </p>
        </div>
      </div>
    </section>
  );
}