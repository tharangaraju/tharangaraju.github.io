// Turns the album's list of pages into a book with leaves that flip.
// Without JavaScript the pages stay visible as a simple grid.
(() => {
  const album = document.querySelector(".album");
  if (!album) return;

  const book = album.querySelector(".book");
  const pages = [...book.children];
  const controls = album.querySelector(".album-controls");
  const status = album.querySelector(".album-status");
  const phone = matchMedia("(max-width: 700px)");
  let leaves = [];
  let turned = 0;

  const lastTurn = () => (phone.matches ? leaves.length - 1 : leaves.length);

  function update() {
    leaves.forEach((leaf, i) => {
      const isTurned = i < turned;
      leaf.classList.toggle("turned", isTurned);
      leaf.style.zIndex = isTurned ? i + 1 : leaves.length - i;
      const [front, back] = leaf.children;
      front.inert = i !== turned;
      back.inert = i !== turned - 1;
    });
    book.classList.toggle("at-start", turned === 0);
    book.classList.toggle("at-end", !phone.matches && turned === leaves.length);
    controls.querySelector('[data-turn="-1"]').disabled = turned === 0;
    controls.querySelector('[data-turn="1"]').disabled = turned === lastTurn();
    status.textContent = `${turned + 1} / ${lastTurn() + 1}`;
  }

  function turn(step) {
    const next = Math.min(Math.max(turned + step, 0), lastTurn());
    if (next === turned) return;
    // Keep the moving leaf above the others while it turns.
    const moving = leaves[step > 0 ? turned : next];
    turned = next;
    update();
    moving.style.zIndex = leaves.length + 1;
  }

  function build() {
    const perLeaf = phone.matches ? 1 : 2;
    const shown = phone.matches
      ? pages.filter((page) => !page.matches(".page-filler, .page-back"))
      : pages;
    leaves = [];
    for (let i = 0; i < shown.length; i += perLeaf) {
      const leaf = document.createElement("div");
      leaf.className = "leaf";
      for (const page of [shown[i], perLeaf === 2 ? shown[i + 1] : null]) {
        const side = document.createElement("div");
        side.className = "side";
        if (page) side.append(page);
        leaf.append(side);
      }
      leaves.push(leaf);
    }
    book.replaceChildren(...leaves);
    turned = 0;
    update();
  }

  controls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-turn]");
    if (button) turn(Number(button.dataset.turn));
  });

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight") turn(1);
    if (event.key === "ArrowLeft") turn(-1);
  });

  // Swipe, or click either half of the book.
  let startX = null;
  let swiped = false;
  book.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
    swiped = false;
  });
  book.addEventListener("pointerup", (event) => {
    if (startX === null) return;
    const distance = event.clientX - startX;
    startX = null;
    if (Math.abs(distance) > 40) {
      swiped = true;
      turn(distance < 0 ? 1 : -1);
    }
  });
  book.addEventListener("click", (event) => {
    if (swiped) return;
    const box = book.getBoundingClientRect();
    turn(event.clientX > box.left + box.width / 2 ? 1 : -1);
  });

  phone.addEventListener("change", build);
  album.classList.add("album-ready");
  controls.hidden = false;
  build();
})();
