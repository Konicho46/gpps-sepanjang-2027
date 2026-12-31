"use client";;
import React, {
  useEffect,
  useRef,
  useState,
  createContext,
  useContext,
} from "react";
import {
  IconArrowNarrowLeft,
  IconArrowNarrowRight,
  IconX,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "@/hooks/use-outside-click";

export const CarouselContext = createContext({
  onCardClose: () => {},
  currentIndex: 0,
  isCardDragging: () => false,
});

export const Carousel = ({
  items,
  initialScroll = 0,
  infinite = false
}) => {
  const isInfinite = infinite && items.length > 1;
  const carouselRef = React.useRef(null);
  const dragRef = React.useRef({
    active: false,
    moved: false,
    startX: 0,
    startScrollLeft: 0,
  });
  const suppressClickRef = React.useRef(false);
  const wrappingRef = React.useRef(false);
  const loopWidthRef = React.useRef(0);
  const [canScrollLeft, setCanScrollLeft] = React.useState(isInfinite);
  const [canScrollRight, setCanScrollRight] = React.useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Width of one full set of cards, measured as the distance between the
  // first card of two consecutive copies (card width + gap included).
  const getLoopWidth = () => {
    const track = carouselRef.current;
    if (!track) return 0;
    const cards = track.querySelectorAll("[data-carousel-card]");
    if (cards.length < items.length * 2) return 0;
    return (
      cards[items.length].getBoundingClientRect().left -
      cards[0].getBoundingClientRect().left
    );
  };

  const jumpToPosition = (left) => {
    const track = carouselRef.current;
    if (!track) return;
    wrappingRef.current = true;
    track.scrollLeft = left;
    window.requestAnimationFrame(() => {
      wrappingRef.current = false;
    });
  };

  useEffect(() => {
    if (!carouselRef.current) return;
    if (isInfinite) {
      const loopWidth = getLoopWidth();
      loopWidthRef.current = loopWidth;
      if (loopWidth > 0) jumpToPosition(loopWidth + initialScroll);
      setCanScrollLeft(true);
      setCanScrollRight(true);
    } else {
      carouselRef.current.scrollLeft = initialScroll;
      checkScrollability();
    }
    // Re-position when the item count changes (e.g. CMS data arrives).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInfinite, initialScroll, items.length]);

  // Card width changes at breakpoints (mobile/desktop), so re-measure the
  // loop width and keep the same relative position inside the middle copy.
  useEffect(() => {
    if (!isInfinite) return undefined;
    const handleResize = () => {
      const track = carouselRef.current;
      if (!track) return;
      const prevLoopWidth = loopWidthRef.current;
      const nextLoopWidth = getLoopWidth();
      if (!nextLoopWidth) return;
      loopWidthRef.current = nextLoopWidth;
      if (prevLoopWidth > 0 && prevLoopWidth !== nextLoopWidth) {
        const positionInLoop =
          (((track.scrollLeft % prevLoopWidth) + prevLoopWidth) %
            prevLoopWidth) /
          prevLoopWidth;
        jumpToPosition(nextLoopWidth + positionInLoop * nextLoopWidth);
      } else if (!prevLoopWidth) {
        jumpToPosition(nextLoopWidth);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInfinite, items.length]);

  const checkScrollability = () => {
    if (isInfinite) {
      setCanScrollLeft(true);
      setCanScrollRight(true);
      return;
    }
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
    }
  };

  // Infinite mode keeps the scroll position inside the middle copy: crossing
  // a boundary shifts it by exactly one set, which looks identical because
  // the neighboring copies render the same cards.
  const handleScroll = () => {
    const track = carouselRef.current;
    if (!track) return;
    if (!isInfinite) {
      checkScrollability();
      return;
    }
    setCanScrollLeft(true);
    setCanScrollRight(true);
    if (wrappingRef.current) return;
    const loopWidth = loopWidthRef.current || getLoopWidth();
    if (!loopWidth) return;
    loopWidthRef.current = loopWidth;
    let delta = 0;
    if (track.scrollLeft < loopWidth) delta = loopWidth;
    else if (track.scrollLeft >= loopWidth * 2) delta = -loopWidth;
    if (delta) {
      if (dragRef.current.active) {
        dragRef.current.startScrollLeft += delta;
      }
      jumpToPosition(track.scrollLeft + delta);
    }
  };

  const scrollByCard = (direction) => {
    const track = carouselRef.current;
    if (!track) return;
    const card = track.querySelector("[data-carousel-card]");
    const distance = card
      ? card.getBoundingClientRect().width + 16
      : track.clientWidth * 0.75;
    if (isInfinite) {
      // Normalize into the middle copy first (invisibly) so the smooth
      // animation never crosses a wrap boundary mid-flight and gets cut
      // short — e.g. pressing Prev on the very first card.
      const loopWidth = loopWidthRef.current || getLoopWidth();
      if (loopWidth) {
        loopWidthRef.current = loopWidth;
        const target = track.scrollLeft + direction * distance;
        if (target < loopWidth) {
          jumpToPosition(track.scrollLeft + loopWidth);
        } else if (target >= loopWidth * 2) {
          jumpToPosition(track.scrollLeft - loopWidth);
        }
      }
    }
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  const scrollLeft = () => scrollByCard(-1);
  const scrollRight = () => scrollByCard(1);

  const handlePointerDown = (event) => {
    if (!carouselRef.current || event.pointerType === "touch") return;
    dragRef.current.active = true;
    dragRef.current.moved = false;
    dragRef.current.startX = event.clientX;
    dragRef.current.startScrollLeft = carouselRef.current.scrollLeft;
    suppressClickRef.current = false;
    carouselRef.current.classList.add("cursor-grabbing");
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current.active || !carouselRef.current) return;
    const distance = event.clientX - dragRef.current.startX;
    if (Math.abs(distance) >= 6) {
      dragRef.current.moved = true;
      suppressClickRef.current = true;
      if (!carouselRef.current.hasPointerCapture?.(event.pointerId)) {
        carouselRef.current.setPointerCapture?.(event.pointerId);
      }
    }
    carouselRef.current.scrollLeft =
      dragRef.current.startScrollLeft - distance;
  };

  const handlePointerUp = (event) => {
    dragRef.current.active = false;
    carouselRef.current?.releasePointerCapture?.(event.pointerId);
    carouselRef.current?.classList.remove("cursor-grabbing");
    window.setTimeout(() => {
      suppressClickRef.current = false;
      dragRef.current.moved = false;
    }, 120);
  };

  const touchRef = React.useRef({ startX: 0, moved: false });

  const handleTouchStart = (event) => {
    touchRef.current.startX =
      event.changedTouches[0]?.clientX ?? 0;
    touchRef.current.moved = false;
    suppressClickRef.current = false;
  };

  const handleTouchMove = (event) => {
    const endX = event.changedTouches[0]?.clientX ?? touchRef.current.startX;
    if (Math.abs(endX - touchRef.current.startX) >= 6) {
      touchRef.current.moved = true;
      suppressClickRef.current = true;
    }
  };

  const handleTouchEnd = () => {
    if (!touchRef.current.moved) return;
    window.setTimeout(() => {
      suppressClickRef.current = false;
      touchRef.current.moved = false;
    }, 120);
  };

  const handleCardClose = (index) => {
    if (carouselRef.current) {
      const cardWidth = isMobile() ? 230 : 384; // (md:w-96)
      const gap = isMobile() ? 4 : 8;
      const loopOffset = isInfinite
        ? loopWidthRef.current || getLoopWidth()
        : 0;
      const scrollPosition =
        loopOffset + (cardWidth + gap) * (index + 1);
      carouselRef.current.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
      setCurrentIndex(index);
    }
  };

  const isMobile = () => {
    return window && window.innerWidth < 768;
  };

  return (
    <CarouselContext.Provider
      value={{
        onCardClose: handleCardClose,
        currentIndex,
        isCardDragging: () => suppressClickRef.current,
      }}
    >
      <div className="relative w-full">
        {/* No scroll-smooth class: arrow buttons pass behavior:"smooth"
            explicitly, while drag updates and infinite wrap jumps must
            apply instantly instead of animating. */}
        <div
          className="apple-carousel-track flex w-full cursor-grab snap-x snap-mandatory overflow-x-auto overscroll-x-contain py-10 select-none [scrollbar-width:none] md:py-20"
          ref={carouselRef}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={(event) => {
            if (event.buttons === 0) handlePointerUp(event);
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className={cn(
              "absolute right-0 z-[1000] h-auto w-[5%] overflow-hidden bg-gradient-to-l",
            )}
          ></div>

          <div
            className={cn(
              "flex flex-row justify-start gap-4 pl-4",
              "mx-auto max-w-7xl", // remove max-w-4xl if you want the carousel to span the full width of its container
            )}
          >
            {/* Infinite mode renders three copies; only the middle one is
                interactive. Items must forward `isClone` to Card so the
                copies stay inert and don't duplicate layoutIds. */}
            {(isInfinite ? [0, 1, 2] : [0]).flatMap((copyIndex) =>
              items.map((item, index) => {
                const isClone = isInfinite && copyIndex !== 1;
                return (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.5,
                        delay: 0.2 * index,
                        ease: "easeOut",
                      },
                    }}
                    key={`card-${copyIndex}-${index}`}
                    aria-hidden={isClone || undefined}
                    className={cn(
                      "snap-start rounded-3xl last:pr-[5%] md:last:pr-[33%]",
                      isClone && "pointer-events-none",
                    )}
                  >
                    {isClone
                      ? React.cloneElement(item, {
                          isClone: true,
                          key: `clone-${index}`,
                        })
                      : item}
                  </motion.div>
                );
              }),
            )}
          </div>
        </div>
        <div className="mr-10 flex justify-end gap-2">
          <button
            className="relative z-40 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 disabled:opacity-50"
            onClick={scrollLeft}
            disabled={isInfinite ? false : !canScrollLeft}
          >
            <IconArrowNarrowLeft className="h-6 w-6 text-gray-500" />
          </button>
          <button
            className="relative z-40 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 disabled:opacity-50"
            onClick={scrollRight}
            disabled={isInfinite ? false : !canScrollRight}
          >
            <IconArrowNarrowRight className="h-6 w-6 text-gray-500" />
          </button>
        </div>
      </div>
    </CarouselContext.Provider>
  );
};

export const Card = ({
  card,
  index,
  layout = false,
  isClone = false
}) => {
  const sharedLayoutId = (prefix) =>
    !isClone && layout ? `${prefix}-${card.title}` : undefined;
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const { onCardClose, currentIndex, isCardDragging } =
    useContext(CarouselContext);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") {
        handleClose();
      }
    }

    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useOutsideClick(containerRef, () => handleClose());

  const handleOpen = () => {
    if (isClone || isCardDragging()) return;
    setOpen(true);
  };

  const handleClose = () => {
    // Only the instance that actually opened may close/scroll; this keeps
    // inert clones (and closed cards on Escape) from hijacking the track.
    if (isClone || !open) return;
    setOpen(false);
    onCardClose(index);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 h-screen overflow-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 h-full w-full bg-black/80 backdrop-blur-lg"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              ref={containerRef}
              layoutId={sharedLayoutId("card")}
              className="relative z-[60] mx-auto my-10 h-fit max-w-5xl rounded-3xl bg-white p-4 font-sans md:p-10 dark:bg-neutral-900"
            >
              <button
                className="fixed right-4 top-24 z-[70] flex h-10 w-10 items-center justify-center rounded-full bg-black shadow-lg sm:sticky sm:top-4 sm:right-auto sm:ml-auto sm:h-8 sm:w-8 dark:bg-white"
                onClick={handleClose}
              >
                <IconX className="h-6 w-6 text-neutral-100 dark:text-neutral-900" />
              </button>
              <motion.p
                layoutId={sharedLayoutId("category")}
                className="text-base font-medium text-black dark:text-white"
              >
                {card.category}
              </motion.p>
              <motion.p
                layoutId={sharedLayoutId("title")}
                className="mt-4 text-2xl font-semibold text-neutral-700 md:text-5xl dark:text-white"
              >
                {card.title}
              </motion.p>
              <div className="py-10">{card.content}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <motion.button
        layoutId={sharedLayoutId("card")}
        onClick={handleOpen}
        tabIndex={isClone ? -1 : undefined}
        data-carousel-card
        className="relative z-10 flex h-80 w-56 flex-col items-start justify-start overflow-hidden rounded-3xl bg-gray-100 md:h-[40rem] md:w-96 dark:bg-neutral-900"
      >
        <BlurImage
          src={card.src}
          alt={card.title}
          fill
          className="absolute inset-0 z-10 object-cover transition-transform duration-700 hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/75 via-black/45 to-transparent px-5 pb-5 pt-20 text-left sm:px-7 sm:pb-7 sm:pt-24">
          <motion.p
            layoutId={sharedLayoutId("title")}
            className="max-w-xs font-sans text-xl font-bold leading-tight [text-wrap:balance] text-white md:text-3xl"
          >
            {card.title}
          </motion.p>
        </div>
      </motion.button>
    </>
  );
};

export const BlurImage = ({
  height,
  width,
  src,
  className,
  alt,
  fill: _fill,
  blurDataURL: _blurDataURL,
  ...rest
}) => {
  const [isLoading, setLoading] = useState(true);
  return (
    <img
      className={cn(
        "h-full w-full transition duration-300",
        isLoading ? "blur-sm" : "blur-0",
        className,
      )}
      onLoad={() => setLoading(false)}
      src={src}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      blurDataURL={typeof src === "string" ? src : undefined}
      alt={alt ? alt : "Background of a beautiful view"}
      {...rest}
    />
  );
};
