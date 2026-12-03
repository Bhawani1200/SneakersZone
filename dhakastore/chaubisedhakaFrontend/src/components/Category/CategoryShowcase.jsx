import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fetchCategories } from "../../store/actions";
import { formatImageUrl } from "../../utils/formatImageUrl";
import fallbackShoeImage from "../../assets/shoe.jpg";

const GENDER_CATEGORIES = [
  { name: "Men", gender: "MEN" },
  { name: "Women", gender: "WOMEN" },
  { name: "Kids", gender: "KIDS" },
  { name: "Unisex", gender: "UNISEX" },
];

const CategoryShowcase = ({ products = [] }) => {
  const scrollRef = useRef(null);
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.products);

  useEffect(() => {
    if (!categories?.length) dispatch(fetchCategories());
  }, [categories, dispatch]);

  const getImage = (product) =>
    product?.image ? formatImageUrl(product.image) : fallbackShoeImage;

  const genderCards = GENDER_CATEGORIES.map(({ name, gender }) => ({
    id: `gender-${gender}`,
    name,
    query: `gender=${gender}`,
    image: getImage(products.find((product) => product.gender === gender)),
  }));

  const productCategories = (categories || [])
    .map((category, index) => {
      const name = category.categoryName || category.name;
      if (!name || name.trim().toLowerCase().includes("shoe cleaner")) {
        return null;
      }

      const matchingProduct = products.find(
        (product) =>
          product.categoryName?.trim().toLowerCase() ===
          name.trim().toLowerCase(),
      );

      return {
        id: category.categoryId || name || index,
        name,
        query: `category=${encodeURIComponent(name)}`,
        image: getImage(matchingProduct),
      };
    })
    .filter(Boolean);

  const shoeCleanerProduct = products.find((product) =>
    product.categoryName?.toLowerCase().includes("shoe cleaner"),
  );
  const categoryCards = [
    ...genderCards,
    ...productCategories,
    {
      id: "shoe-cleaners",
      name: "Shoe Cleaners",
      query: "category=Shoe%20Cleaners",
      image: getImage(shoeCleanerProduct),
    },
  ];

  if (!categoryCards.length) return null;

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    const firstCard = scrollRef.current.querySelector("[data-category-card]");
    const gap = Number.parseFloat(
      window.getComputedStyle(scrollRef.current).columnGap,
    ) || 16;
    const scrollAmount = firstCard ? firstCard.offsetWidth + gap : 300;

    scrollRef.current.scrollBy({
      left: direction * scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white py-4 dark:bg-zinc-950 sm:py-6">
      <div className="mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-12">
        <h2 className="mb-4 text-lg font-extrabold uppercase tracking-wide text-gray-900 dark:text-white sm:text-xl lg:text-2xl">
          Shop by Category
        </h2>

        <div className="group/category-carousel relative">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous categories"
            className="absolute -left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/90 text-gray-800 shadow-lg transition hover:bg-white sm:flex lg:opacity-0 lg:group-hover/category-carousel:opacity-100"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next categories"
            className="absolute -right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/90 text-gray-800 shadow-lg transition hover:bg-white sm:flex lg:opacity-0 lg:group-hover/category-carousel:opacity-100"
          >
            <ChevronRight size={20} />
          </button>
          <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 flex -translate-y-1/2 justify-between px-1 sm:hidden">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous categories"
              className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-lg"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next categories"
              className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-lg"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <nav
            ref={scrollRef}
            aria-label="Shop by category"
            className="flex gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {categoryCards.map((category) => (
              <Link
                key={category.id}
                data-category-card
                to={`/products?${category.query}`}
                className="flex h-[180px] w-[calc(50%_-_8px)] flex-shrink-0 flex-col items-center overflow-hidden rounded-xl border border-gray-100 bg-[#f6f6f6] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 sm:h-[200px] sm:w-[calc(33.333%_-_11px)] lg:h-[220px] lg:w-[calc(20%_-_13px)]"
                title={category.name}
              >
                <span className="flex min-h-0 w-full flex-1 items-center justify-center px-3 py-3">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="max-h-full max-w-full object-contain"
                    onError={(event) => {
                      event.currentTarget.src = fallbackShoeImage;
                    }}
                  />
                </span>
                <span className="flex min-h-[48px] w-full items-center justify-center bg-white px-2 text-center text-base font-bold capitalize text-gray-800 dark:bg-zinc-800 dark:text-gray-100 sm:min-h-[56px] sm:text-lg">
                  <span className="line-clamp-2">{category.name}</span>
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
