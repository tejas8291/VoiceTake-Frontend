/** Scroll positions may be fractional or negative during browser overscroll. */
export function carouselBoundaries(
  scrollLeft: number,
  clientWidth: number,
  scrollWidth: number,
) {
  return {
    atStart: scrollLeft <= 1,
    atEnd: scrollLeft + clientWidth >= scrollWidth - 1,
  }
}
