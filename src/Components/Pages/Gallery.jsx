import { useState, useEffect, useLayoutEffect, useCallback, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight, faHeart, faSearch, faXmark,
  faChevronLeft, faChevronRight, faCamera
} from "@fortawesome/free-solid-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";

// Gallery Images
import coffee from "../../assets/images/coffee.avif";
import sweet from "../../assets/images/sweet.jpg";
import corner from "../../assets/images/corner.jpg";
import coffeeArt from "../../assets/images/coffee-art.jpg";
import pizza from "../../assets/images/Pizza.png";
import sweetMoment from "../../assets/images/sweetmom.jpg";
import icedTea from "../../assets/images/iced-tea.jpg";
import cappuccino from "../../assets/images/cappicino-coffee.jpg";
import interior from "../../assets/images/2.avif";
import coldCoffee from "../../assets/images/coldcoffeee.jpg";
import pasta from "../../assets/images/white-pasta.jpg";
import brewed from "../../assets/images/brewed.jpg";
import menu from "../../assets/images/Menu1.jpg";
import cake from "../../assets/images/cake.jpg";
import weekend from "../../assets/images/weekend.jpg";
import sandwich from "../../assets/images/grilled-sandwich.jpg";
import place from "../../assets/images/place.jpg";
import brownie from "../../assets/images/brownie.jpg";
import coffeeBrownie from "../../assets/images/coffee+brownie.jpg";

// Behind Scenes Images
import kitchen from "../../assets/images/kitchen.jpg";
import sweetTreats from "../../assets/images/sweet-treats.jpg";

// Gallery Data
const galleryImages = [
  { id: 1, title: "Morning Coffee", category: "Coffee & Drinks", image: coffee, size: "tall" },
  { id: 2, title: "Chocolate Heaven", category: "Food & Desserts", image: sweet },
  { id: 3, title: "Cozy Cafe Corner", category: "Cafe Interior", image: corner },
  { id: 4, title: "Perfect Latte Art", category: "Coffee & Drinks", image: coffeeArt, size: "tall" },
  { id: 5, title: "Delicious Pizza", category: "Food & Desserts", image: pizza },
  { id: 6, title: "Sweet Little Moments", category: "Special Moments", image: sweetMoment },
  { id: 7, title: "Iced Coffee Love", category: "Coffee & Drinks", image: icedTea, size: "tall" },
  { id: 8, title: "Fresh Croissants", category: "Food & Desserts", image: cappuccino },
  { id: 9, title: "Aesthetic Interiors", category: "Cafe Interior", image: interior },
  { id: 10, title: "Coffee & Conversations", category: "Special Moments", image: coldCoffee, size: "tall" },
  { id: 11, title: "Creamy Pasta", category: "Food & Desserts", image: pasta },
  { id: 12, title: "Freshly Brewed", category: "Coffee & Drinks", image: brewed },
  { id: 13, title: "Cafe Vibes", category: "Cafe Interior", image: menu, size: "tall" },
  { id: 14, title: "Sweet Cheesecake", category: "Food & Desserts", image: cake },
  { id: 15, title: "Weekend Happiness", category: "Special Moments", image: weekend },
  { id: 16, title: "Fresh Cappuccino", category: "Coffee & Drinks", image: cappuccino },
  { id: 17, title: "Delicious Sandwich", category: "Food & Desserts", image: sandwich, size: "tall" },
  { id: 18, title: "Our Happy Place", category: "Cafe Interior", image: place },
  { id: 19, title: "Chocolate Brownie", category: "Food & Desserts", image: brownie },
  { id: 20, title: "A Little Coffee Break", category: "Special Moments", image: coffeeBrownie, size: "tall" }
];

const categories = [
  "All Moments", "Food & Desserts", "Coffee & Drinks",
  "Cafe Interior", "Special Moments"
];

const behindScenes = [
  {
    number: "01",
    title: "The Art of Coffee",
    description: "Every cup is prepared with love, passion and a little magic.",
    image: coffeeArt
  },
  {
    number: "02",
    title: "Fresh From Our Kitchen",
    description: "Fresh ingredients and beautiful flavours come together here.",
    image: kitchen
  },
  {
    number: "03",
    title: "Sweet Creations",
    description: "Little sweet creations that make every day special.",
    image: sweetTreats
  }
];

const instagramPhotos = [
  "photo-1461023058943-07fcbe16d735",
  "photo-1578985545062-69928b1d9587",
  "photo-1513104890138-7c749659a591",
  "photo-1495474472287-4d71bcdd2085",
  "photo-1554118811-1e0d58224f24",
  "photo-1533134242443-d4fd215305ad"
];

export default function Gallery() {

  const [activeCategory, setActiveCategory] = useState("All Moments");
  const [selectedImage, setSelectedImage] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState([]);

    const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  // Refresh hone par page top par aayega
  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  // Filter Images
  const filteredImages = galleryImages.filter((item) => {
    const categoryMatch = activeCategory === "All Moments" || item.category === activeCategory;
    const searchMatch = item.title.toLowerCase().includes(searchTerm.toLowerCase());

    return categoryMatch && searchMatch;
  });

// Open and Close Image
const openImage = (image) => {
  previousFocusRef.current = document.activeElement;
  setSelectedImage(image);
};

const closeImage = () => setSelectedImage(null);

  // Previous and Next Image
const changeImage = useCallback((direction) => {
  if (!selectedImage || !filteredImages.length) return;

  const currentIndex = filteredImages.findIndex(
    (item) => item.id === selectedImage.id
  );

  const nextIndex =
    (currentIndex + direction + filteredImages.length) %
    filteredImages.length;

  setSelectedImage(filteredImages[nextIndex]);
}, [selectedImage, filteredImages]);

  // Favourite Toggle
  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id]
    );
  };

 useEffect(() => {
  if (!selectedImage) return;

  closeButtonRef.current?.focus();

  const handleKeyDown = (event) => {
    if (event.key === "Escape") closeImage();
    if (event.key === "ArrowRight") changeImage(1);
    if (event.key === "ArrowLeft") changeImage(-1);
  };

  document.addEventListener("keydown", handleKeyDown);
  document.body.classList.add("overflow-hidden");

  return () => {
    document.removeEventListener("keydown", handleKeyDown);
    document.body.classList.remove("overflow-hidden");

    previousFocusRef.current?.focus();
  };
}, [selectedImage, filteredImages, changeImage]);

  return (
    <main className="overflow-hidden bg-[#FFF5EC] text-[#292329] transition-colors duration-300 dark:bg-[#1F1B1D] dark:text-[#FFF5EC]">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[570px] items-center justify-center px-5 py-24 text-center md:min-h-[680px]">

        <div className="absolute inset-0 bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=2000')]" />
        <div className="absolute inset-0 bg-[#292329]/75" />
        <div className="absolute left-0 top-0 h-2 w-full bg-[#F23883]" />
        <div className="absolute bottom-0 right-0 h-40 w-40 translate-x-1/3 translate-y-1/3 rounded-full bg-[#C8F45A]/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-4xl text-white">

          <span className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-[3px] text-[#C8F45A] backdrop-blur-md">
            <FontAwesomeIcon icon={faCamera} />
            The MIMI Experience
          </span>

          <h1 className="mt-9 text-5xl font-black leading-tight sm:text-6xl md:text-8xl">
            A Little Peek
            <span className="mt-2 block font-serif italic text-[#F23883]">Into MIMI.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/85 md:text-lg">
            Good food, warm coffee, cozy corners and beautiful memories.
            Every picture tells a little story of us.
          </p>

          <a
  href="#gallery"
  className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#C8F45A] px-8 py-4 text-sm font-extrabold text-[#292329] transition duration-300 hover:-translate-y-1 hover:bg-[#F23883] hover:text-white"
>
  Explore Gallery <FontAwesomeIcon icon={faArrowRight} />
</a>

        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="scroll-mt-24 px-4 pb-24 sm:px-7">

        <div className="mx-auto mt-20 max-w-7xl">

          <div className="mb-10 flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">

            <div className="text-center md:text-left">
              <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#F23883]">
                Our Photo Collection
              </span>

              <h2 className="mt-3 text-3xl font-black text-[#292329] dark:text-[#FFF5EC] md:text-4xl">
                The MIMI <span className="text-[#F23883]">Gallery</span>
              </h2>
            </div>

            {/* SEARCH */}
            <div className="flex w-full max-w-sm items-center gap-3 rounded-full border border-[#FCE0EA] bg-white px-5 py-3 shadow-sm focus-within:border-[#F23883] dark:border-[#59434E] dark:bg-[#30272C] md:w-auto">

              <FontAwesomeIcon icon={faSearch} className="text-[#F23883]" />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search moments..."
                aria-label="Search gallery moments"
                className="w-full bg-transparent text-sm text-[#292329] outline-none placeholder:text-[#9B8D93] dark:text-[#FFF5EC]"
              />

              {searchTerm && (
                <button onClick={() => setSearchTerm("")} className="text-[#F23883]" aria-label="Clear search">
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              )}

            </div>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mb-10 flex gap-3 overflow-x-auto pb-4">

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`shrink-0 rounded-full border px-6 py-3 text-xs font-bold transition-all duration-300 md:text-sm ${
                  activeCategory === category
                    ? "border-[#F23883] bg-[#F23883] text-white shadow-lg shadow-[#F23883]/20"
                    : "border-[#FCE0EA] bg-white text-[#292329] hover:border-[#F23883] hover:bg-[#FCE0EA] dark:border-[#59434E] dark:bg-[#30272C] dark:text-[#FFF5EC] dark:hover:bg-[#4B2637]"
                }`}
              >
                {category}
              </button>
            ))}

          </div>

          {/* MASONRY GALLERY */}
          {filteredImages.length > 0 ? (

            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">

              {filteredImages.map((item) => (
                <div
                  key={item.id}
                  className="group relative mb-5 break-inside-avoid cursor-pointer overflow-hidden rounded-[22px] bg-[#FCE0EA] shadow-sm dark:bg-[#393035]"
                >

                  <button onClick={() => openImage(item)} className="block w-full text-left" aria-label={`View ${item.title}`}>

                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className={`w-full object-cover transition duration-700 group-hover:scale-110 ${
                        item.size === "tall" ? "h-[380px]" : "h-[260px]"
                      }`}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#292329]/90 via-transparent to-transparent opacity-70 transition duration-500 group-hover:opacity-100" />

                    <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                      <FontAwesomeIcon icon={faArrowRight} />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-5 transition duration-500 group-hover:-translate-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#C8F45A]">
                        {item.category}
                      </span>

                      <h3 className="mt-2 font-serif text-xl font-bold text-white">{item.title}</h3>
                      <div className="mt-3 h-1 w-0 rounded-full bg-[#F23883] transition-all duration-500 group-hover:w-12" />
                    </div>

                  </button>

                  {/* FAVOURITE BUTTON */}
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    aria-label={favorites.includes(item.id) ? "Remove from favourites" : "Add to favourites"}
                    aria-pressed={favorites.includes(item.id)}
                    className={`absolute right-4 top-16 flex h-10 w-10 items-center justify-center rounded-full shadow-md transition ${
                      favorites.includes(item.id)
                        ? "bg-[#F23883] text-white"
                        : "bg-white/90 text-[#F23883] hover:bg-[#F23883] hover:text-white"
                    }`}
                  >
                    <FontAwesomeIcon icon={faHeart} />
                  </button>

                </div>
              ))}

            </div>

          ) : (

            <div className="rounded-3xl border border-dashed border-[#F23883]/40 bg-white px-5 py-16 text-center transition-colors dark:bg-[#30272C]">

              <FontAwesomeIcon icon={faCamera} className="text-4xl text-[#F23883]" />

              <h3 className="mt-5 text-2xl font-black text-[#292329] dark:text-[#FFF5EC]">
                No Moments Found!
              </h3>

              <p className="mt-3 text-sm text-[#756A70] dark:text-[#D6C4CC]">
                Try another search or category.
              </p>

              <button
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("All Moments");
                }}
                className="mt-6 rounded-full bg-[#F23883] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#D92770]"
              >
                Reset Filters
              </button>

            </div>
          )}

          <p className="mt-10 text-center text-xs font-bold uppercase tracking-[3px] text-[#756A70] dark:text-[#BDAAB3]">
            {filteredImages.length} Beautiful Moments · MIMI CAFÉ
          </p>

        </div>
      </section>

      {/* LIGHTBOX */}
      {selectedImage && (
    <div
  role="dialog"
  aria-modal="true"
  aria-label="Gallery image preview"
  className="fixed inset-0 z-[100] flex items-center justify-center bg-[#292329]/95 p-4 backdrop-blur-md"
  onClick={closeImage}
>

         <button
  ref={closeButtonRef}
  onClick={closeImage}
  aria-label="Close image"
            className="absolute right-6 top-5 text-3xl text-white transition hover:text-[#F23883]"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>

          <button
            onClick={(event) => {
              event.stopPropagation();
              changeImage(-1);
            }}
            aria-label="Previous image"
            className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-[#F23883] md:left-8"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>

          <div className="w-full max-w-4xl text-center" onClick={(event) => event.stopPropagation()}>

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="mx-auto max-h-[72vh] w-full rounded-2xl object-contain"
            />

            <h3 className="mt-6 font-serif text-2xl font-bold text-white md:text-3xl">
              {selectedImage.title}
            </h3>

            <p className="mt-2 text-xs font-bold uppercase tracking-[3px] text-[#C8F45A]">
              {selectedImage.category}
            </p>

          </div>

          <button
            onClick={(event) => {
              event.stopPropagation();
              changeImage(1);
            }}
            aria-label="Next image"
            className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-[#F23883] md:right-8"
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>

        </div>
      )}

      {/* BEHIND THE SCENES */}
      <section className="bg-[#FCE0EA] px-5 py-24 transition-colors duration-300 dark:bg-[#30232B] md:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <span className="text-xs font-extrabold uppercase tracking-[4px] text-[#F23883]">
              The Magic Behind MIMI
            </span>

            <h2 className="mt-5 text-4xl font-black text-[#292329] dark:text-[#FFF5EC] md:text-6xl">
              Behind The <span className="font-serif italic text-[#F23883]">Scenes.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#756A70] dark:text-[#D6C4CC]">
              A little look at the passion, creativity and love that goes into every experience at MIMI.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-9 md:grid-cols-3">

            {behindScenes.map((item) => (
              <div key={item.number} className="group">

                <div className="relative h-[360px] overflow-hidden rounded-[25px] shadow-lg">

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#292329]/70 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full bg-[#C8F45A] px-4 py-2 text-xs font-black text-[#292329]">
                    {item.number}
                  </span>

                  <span className="absolute bottom-6 left-6 text-xs font-bold uppercase tracking-[3px] text-white">
                    MIMI · Our Story
                  </span>

                </div>

                <div className="pt-6">
                  <h3 className="text-2xl font-black text-[#292329] transition group-hover:text-[#F23883] dark:text-[#FFF5EC]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#756A70] dark:text-[#BDAAB3]">
                    {item.description}
                  </p>
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* INSTAGRAM SECTION */}
      <section className="bg-[#FFF5EC] px-5 py-24 transition-colors duration-300 dark:bg-[#1F1B1D]">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-col items-center justify-between gap-8 md:flex-row">

            <div className="text-center md:text-left">
              <span className="text-xs font-extrabold uppercase tracking-[4px] text-[#F23883]">
                Stay Connected
              </span>

              <h2 className="mt-4 text-4xl font-black text-[#292329] dark:text-[#FFF5EC] md:text-5xl">
                Follow Our <span className="font-serif italic text-[#F23883]">Little World.</span>
              </h2>

              <p className="mt-4 text-sm text-[#756A70] dark:text-[#BDAAB3]">
                More coffee, more food, more beautiful moments.
              </p>
            </div>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-full bg-[#292329] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#F23883] dark:bg-[#F23883]"
            >
              <FontAwesomeIcon icon={faInstagram} className="text-lg" />
              Follow @mimicafe
              <FontAwesomeIcon icon={faArrowRight} />
            </a>

          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">

            {instagramPhotos.map((photo, index) => (
              <a
                key={index}
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square overflow-hidden rounded-2xl"
              >

                <img
                  src={`https://images.unsplash.com/${photo}?w=500`}
                  alt="MIMI Cafe Instagram moments"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-[#F23883]/60 text-2xl text-white opacity-0 transition duration-300 group-hover:opacity-100">
                  <FontAwesomeIcon icon={faInstagram} />
                </div>

              </a>
            ))}

          </div>
        </div>
      </section>

    </main>
  );
}