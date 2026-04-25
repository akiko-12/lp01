// header

const header = document.querySelector('.js_header');
const intro = document.querySelector('.js_intro');
const btn = document.querySelector('.js_btn');

const introTop = intro.offsetTop;

window.addEventListener('scroll', () => {
  if (window.scrollY >= introTop) {
    header.classList.add('is-white');
    btn.classList.add('is-show');
  } else {
    header.classList.remove('is-white');
    btn.classList.remove('is-show');
  }
});

// trainer

const tabs = document.querySelectorAll(".js_tab");
const lists = document.querySelectorAll(".js_trainer");
const indicator = document.querySelector(".js_indicator");

// tabs.forEach((tab, index) => {
//   tab.addEventListener('click', () => {

//     // ① 全部リセット
//     lists.forEach(list => list.classList.remove('is-active'));

//     // ② クリックした番号のリストを表示
//     lists[index].classList.add('is-active');

//     // ③ 下線スライド
//     indicator.style.transform = `translateX(${index * 158}px)`;
//   });
// });

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    // ① 全部リセット
    lists.forEach((list) => list.classList.remove("is-active"));

    // ② クリックした番号のリストを表示
    lists[index].classList.add("is-active");

    // ③ 下線スライド（左端に合わせる）
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;

    // ④ 幅もタブに合わせる（これ超大事）
    indicator.style.width = `${tab.offsetWidth}px`;
  });
});

// swiper

const swiper = new Swiper(".swiper", {
  // Optional parameters
  loop: true,

  // If we need pagination
  pagination: {
    el: ".top_studio_swiper-container .swiper-pagination",
    clickable: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// scroll

const scrollBtn = document.querySelector(".js_scroll-btn");
const list = document.querySelector(".js_scroll");

function checkScrollState() {
  const isScrollable = list.scrollWidth > list.clientWidth;

  // ① スクロールできないなら常に非表示
  if (!isScrollable) {
    scrollBtn.classList.add("is-hidden");
    return;
  }

  // ② スクロールできる場合は、今までのロジックをそのまま
  if (list.scrollLeft > 20) {
    scrollBtn.classList.add("is-hidden");
  } else {
    scrollBtn.classList.remove("is-hidden");
  }
}

// スクロール時
list.addEventListener("scroll", checkScrollState);

// 初回チェック（超重要）
checkScrollState();

// リサイズ時も再判定（これも重要）
window.addEventListener("resize", checkScrollState);

// faq

// const faqQ = document.querySelectorAll(".js_faq-q");

// function faqToggle() {
//   const content = this.nextElementSibling;

//   content.classList.toggle("is-open");
//   this.classList.toggle("is-open");
// }

// for (let i = 0; i < faqQ.length; i++) {
//   faqQ[i].addEventListener("click", faqToggle);
// }

const faqItems = document.querySelectorAll(".js_faq");

faqItems.forEach((faq) => {
  const faqA = faq.querySelector(".js_faq_a");

  faq.addEventListener("click", () => {
    if (faq.classList.contains("is-active")) {
      faq.classList.toggle("is-active");
      faq.querySelector(".js_faq_arrow").classList.toggle("is-open");
      closingAnime(faqA);
    } else {
      faq.classList.toggle("is-active");
      faq.querySelector(".js_faq_arrow").classList.toggle("is-open");
      openingAnime(faqA);
    }
  });
});

const closingAnime = function (content) {
  gsap.to(content, {
    height: 0,
    opacity: 0,
    duration: 0.4,
    ease: "Power4.inOut",
  });
};

const openingAnime = function (content) {
  gsap.fromTo(
    content,
    {
      height: 0,
      opacity: 0,
    },
    {
      height: "auto",
      opacity: 1,
      duration: 0.4,
      ease: "Power4.inOut",
    },
  );
};

