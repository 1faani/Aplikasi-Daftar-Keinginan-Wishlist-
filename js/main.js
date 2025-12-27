const STORAGE_KEY = 'WISHLIST_APPS';
let wishlists = [];

const inputWishlist = document.getElementById('inputWishlist');
const wishlistTitle = document.getElementById('wishlistTitle');
const wishlistNote = document.getElementById('wishlistNote');
const wishlistYear = document.getElementById('wishlistYear');
const wishlistIsDone = document.getElementById('wishlistIsDone');
const wishlistSubmit = document.getElementById('wishlistSubmit');

const searchWishlistForm = document.getElementById('searchWishlist');
const searchWishlistTitle = document.getElementById('searchWishlistTitle');

const unfinishedWishlistList = document.getElementById('unfinishedWishlistList');
const finishedWishlistList = document.getElementById('finishedWishlistList');

function isStorageExist() {
    return typeof Storage !== 'undefined';
}

function saveData() {
    if (isStorageExist()) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlists));
    }
}

function loadDataFromStorage() {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (data) wishlists = data;
    document.dispatchEvent(new Event('ondataloaded'));
}

function createWishlistObject(id, title, note, year, isDone) {
    return { id, title, note, year: parseInt(year), isDone };
}

function addWishlist() {
    const wishlist = createWishlistObject(
        Date.now(),
        wishlistTitle.value,
        wishlistNote.value,
        wishlistYear.value,
        wishlistIsDone.checked
    );

    wishlists.push(wishlist);
    saveData();
    renderWishlists(wishlists);
    inputWishlist.reset();
}

function toggleWishlist(id) {
    const item = wishlists.find(w => w.id === id);
    if (item) item.isDone = !item.isDone;
    saveData();
    renderWishlists(wishlists);
}

function removeWishlist(id) {
    wishlists = wishlists.filter(w => w.id !== id);
    saveData();
    renderWishlists(wishlists);
}

function createWishlistCard(item) {
    const container = document.createElement('div');
    container.classList.add('wishlist-item');

    container.innerHTML = `
        <h3>${item.title}</h3>
        <p>Keterangan: ${item.note}</p>
        <p>Target Tahun: ${item.year}</p>
        <div class="action">
            <button class="green">
                ${item.isDone ? 'Belum Terwujud' : 'Sudah Terwujud'}
            </button>
            <button class="red">Hapus Wishlist</button>
        </div>
    `;

    container.querySelector('.green').onclick = () => toggleWishlist(item.id);
    container.querySelector('.red').onclick = () => {
        if (confirm(`Yakin ingin menghapus wishlist "${item.title}"?`)) {
            removeWishlist(item.id);
        }
    };

    return container;
}

function renderWishlists(list) {
    unfinishedWishlistList.innerHTML = '';
    finishedWishlistList.innerHTML = '';

    if (list.length === 0) {
        unfinishedWishlistList.innerHTML = '<p>Tidak ada wishlist.</p>';
        finishedWishlistList.innerHTML = '<p>Tidak ada wishlist.</p>';
        return;
    }

    list.forEach(item => {
        const card = createWishlistCard(item);
        item.isDone
            ? finishedWishlistList.append(card)
            : unfinishedWishlistList.append(card);
    });
}

function searchWishlist(event) {
    event.preventDefault();

    const keyword = searchWishlistTitle.value.toLowerCase();
    const filteredWishlist = wishlists.filter(w =>
        w.title.toLowerCase().includes(keyword)
    );

    renderWishlists(filteredWishlist);
}

document.addEventListener('DOMContentLoaded', () => {
    if (isStorageExist()) loadDataFromStorage();

    inputWishlist.addEventListener('submit', e => {
        e.preventDefault();
        addWishlist();
    });

    searchWishlistForm.addEventListener('submit', searchWishlist);

    wishlistIsDone.addEventListener('change', () => {
        wishlistSubmit.querySelector('span').textContent =
            wishlistIsDone.checked ? 'Sudah Terwujud' : 'Wishlist';
    });
});

document.addEventListener('ondataloaded', () => {
    renderWishlists(wishlists);
});
