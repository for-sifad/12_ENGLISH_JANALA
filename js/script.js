const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', function () {

    mobileMenu.classList.toggle('hidden');

    const isOpen = !mobileMenu.classList.contains('hidden');

    menuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    menuBtn.setAttribute('aria-expanded', isOpen);

});

// Close menu after clicking a navigation link
const menuLinks = mobileMenu.querySelectorAll('a');

menuLinks.forEach(function (link) {

    link.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

        menuBtn.setAttribute('aria-expanded', 'false');
    });

});

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
};

const spinner = (status) => {
    if (status) {
        document.getElementById('spinner').classList.remove('hidden');
        document.getElementById('words-container').classList.add('hidden')
    }
    else {
        document.getElementById('spinner').classList.add('hidden');
        document.getElementById('words-container').classList.remove('hidden')
    };
};

const createElement = (elems) => {
    const element = elems.map(elem => ` 
    <span class="px-3 py-2 bg-sky-50 border border-sky-100 rounded-md text-sm text-gray-700">
    ${elem}
    </span>
    `);

    if (elems.length > 0) {
        return element.join(' ');
    }
    else {
        return 'কোনো শব্দ নাই।'
    }

};

const loadLessions = () => {
    const url = 'https://openapi.programming-hero.com/api/levels/all';

    fetch(url)
        .then((res) => res.json())
        .then((data) => displayLessions(data.data))
};

const displayLessions = (lessions) => {
    const btnParent = document.getElementById('btn-container');

    lessions.forEach(lession => {
        const lessionBtn = document.createElement('button');
        lessionBtn.innerHTML = `
           <a id='lession-btn-${lession.level_no}' onclick='loadWords(${lession.level_no})' href="#lessons"
                    class="lession-btn text-xs font-medium border border-indigo-200 text-indigo-700 px-3 py-1.5 rounded hover:bg-indigo-600 hover:text-white transition">
                    <i class="fa-solid fa-book-open mr-1"></i>
                    Lession - ${lession.level_no}
           </a>
        `;

        btnParent.appendChild(lessionBtn);
    });
};

const loadWords = (id) => {
    spinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;

    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            removeActiveClass();
            const activeBtn = document.getElementById(`lession-btn-${id}`);
            activeBtn.classList.add('active');

            displayWords(data.data)
        })
};

const loadWordDetail = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;

    const res = await fetch(url);
    const detail = await res.json();
    displayWordDetails(detail.data);
};

const displayWordDetails = (detail) => {
    const modal = document.getElementById('detail_modal');

    modal.innerHTML = `
  <div class="modal-box bg-white rounded-xl p-5">

        <!-- Word & Pronunciation -->
        <h3 class="text-2xl font-bold text-gray-900">
            ${detail.word} <span class="text-xl">(<i class="fa-solid fa-microphone-lines"></i> : ${detail.pronunciation})</span>
        </h3>

        <!-- Meaning -->
        <div class="mt-5">
            <h4 class="text-base font-bold text-gray-900">
                Meaning
            </h4>

            <p class="text-base text-gray-700 mt-2">
                ${detail.meaning}
            </p>
        </div>

        <!-- Example -->
        <div class="mt-6">
            <h4 class="text-base font-bold text-gray-900">
                Example
            </h4>

            <p class="text-base text-gray-600 mt-2 leading-relaxed">
                ${detail.sentence}
            </p>
        </div>

        <!-- Synonyms -->
        <div class="mt-6">
            <h4 class="text-base font-medium text-gray-900">
                সমার্থক শব্দ গুলো
            </h4>

            <div class="flex flex-wrap gap-3 mt-3">
            ${createElement(detail.synonyms)}
            </div>
        </div>

        <!-- Close Button -->
        <div class="modal-action mt-6">
            <form method="dialog">
                <button class="btn btn-sm bg-sky-50 hover:bg-sky-100 border-none text-gray-700">
                    Close
                </button>
            </form>
        </div>

    </div>
`;

    modal.showModal()

};

const displayWords = (words) => {
    const wordParent = document.getElementById('words-container');
    wordParent.innerHTML = '';

    if (words.length == 0) {
        wordParent.innerHTML = `
         <div class="bangla-font text-center py-4 col-span-full">
                    <img class='mx-auto mb-2' src='./assets/alert-error.png' alt='' />
                    <h3 class="text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h3>
                    <h1 class="text-4xl text-[#292524] mt-3 font-medium">নেক্সট Lesson এ যান।</h1>
                </div>
        `;

        spinner(false);
        return;
    };

    words.forEach(word => {
        const div = document.createElement('div');
        div.innerHTML = `
          <div class="w-72 bg-white rounded-xl shadow-sm p-5 flex flex-col items-center">

        <h2 class="text-xl font-bold text-gray-900 mb-1">
            ${word.word ? word.word : 'শব্দ পাওয়া যায় নি।'}
        </h2>

        <p class="text-xs text-gray-500 font-medium">
            Meaning / Pronunciation
        </p>

        <!-- Bengali Meaning -->
        <p class="bangla-font text-lg font-semibold text-gray-800 mt-3">
            "${word.meaning ? word.meaning : 'অর্থ পাওয়া যায় নি।'} / ${word.pronunciation ? word.pronunciation : 'উচ্চারণ পাওয়া যায় নি।'}"
        </p>

        <!-- Action Buttons -->
        <div class="w-full flex items-center justify-between mt-6">

        <button onclick='loadWordDetail(${word.id})' class="w-9 h-9 bg-sky-50 hover:bg-sky-100 text-slate-700 rounded-md flex items-center justify-center transition">
            <i class="fa-solid fa-circle-info text-sm"></i>
        </button>

        <button onclick="pronounceWord('${word.word}')" class="w-9 h-9 bg-sky-50 hover:bg-sky-100 text-slate-700 rounded-md flex items-center justify-center transition">
            <i class="fa-solid fa-volume-high text-sm"></i>
        </button>

    </div>

</div>
        `;

        wordParent.appendChild(div);
    });

    spinner(false);
};

const removeActiveClass = () => {
    const activeBtns = document.querySelectorAll('.lession-btn');

    activeBtns.forEach(btn => {
        btn.classList.remove('active');
    });
};

document.getElementById('search-btn')
    .addEventListener('click', () => {
        const input = document.getElementById('search-input');
        const inputValue = input.value;
        

        const url = 'https://openapi.programming-hero.com/api/words/all';

        fetch(url)
        .then((res) => res.json())
        .then((data) => {
            displayWords(data.data)
        })
    });

loadLessions();