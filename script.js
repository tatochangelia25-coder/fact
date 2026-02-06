const starData = {
    1: {
        title: "სიყვარული",
        author: "კარლო კაჭარავა",
        img: "https://mastsavlebeli.ge/uploads/blogs/526497_503620323013185_342955042_n.jpg",
        text: `ეს იყო ძალიან დიდი სიყვარული.
იმდენად ამაღელვებელი, რომ შეუძლებლია კარგად დამთავრებულიყო;
ქალმა მას დაურეკა, რომელიღაც საბჭოთა ქალაქის ფოსტიდან,
მძიმე, შავი ტელეფონით.
ეს იყო ზამთარში და სარკმელებს მიღმა თოვდა.
მისი ხმის გაგონებაზე კაცმა წერა შეწყვიტა...`
    },
    2: {
        title: "როგორ ქვეყნდება ყოველდღიური ქალაქი",
        author: "შოთა იათაშვილი",
        img: "https://factmag0.wordpress.com/wp-content/uploads/2025/05/48478055638883.598c916d92743.jpg",
        text: `უთენია იწყებენ მუშაობას ქალაქის კორექტორები და სტილისტები.
კრეჭენ ბალახს გაზონებზე...`
    },
    3: {
        title: "სიზმარი",
        author: "ბადი გუგუშვილი",
        img: "https://factmag0.wordpress.com/wp-content/uploads/2025/05/white-aesthetic-modern-fashion-news-email-header.png",
        text: `მას ვესიზმრებით
ვისაც ექვსი დღე უშრომია დაუზოგავად.`
    },
    4: {
        title: "წითელ დროშას",
        author: "დავით ჩიხლაძე",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTuUti7xSasbGzAC9C57Z37vr8o7jDkqXpvA&s",
        text: `ჩვენ ავწევთ მაღლა წითელ დროშას,
დამთავრდა სიზმრების და ფსიქოანალიზის დრო...`
    }
};

const map = document.getElementById('map-world');
const starsLayer = document.getElementById('stars-layer');
const starColors = ['c1', 'c2', 'c3', 'c4', 'c5'];

// ვარსკვლავების დახატვა
for (let i = 0; i < 30; i++) {
    const star = document.createElement('div');
    const dataId = (i % 4) + 1;
    star.className = `star ${starColors[i % 5]}`;
    star.innerHTML = '✦';
    star.style.top = Math.random() * 80 + 5 + '%';
    star.style.left = Math.random() * 90 + 5 + '%';
    star.onclick = (e) => { e.stopPropagation(); openModal(dataId); };
    starsLayer.appendChild(star);
}

// Drag & Drop ლოგიკა
let isDragging = false, startX, startY, currentX = -500, currentY = -200;
map.style.transform = `translate(${currentX}px, ${currentY}px)`;

const startDrag = (e) => {
    if (e.target.classList.contains('star')) return;
    isDragging = true;
    const pos = e.touches ? e.touches[0] : e;
    startX = pos.clientX - currentX;
    startY = pos.clientY - currentY;
};

const doDrag = (e) => {
    if (!isDragging) return;
    const pos = e.touches ? e.touches[0] : e;
    currentX = pos.clientX - startX;
    currentY = pos.clientY - startY;
    map.style.transform = `translate(${currentX}px, ${currentY}px)`;
};

window.addEventListener('mousedown', startDrag);
window.addEventListener('touchstart', startDrag);
window.addEventListener('mousemove', doDrag);
window.addEventListener('touchmove', doDrag);
window.addEventListener('mouseup', () => isDragging = false);
window.addEventListener('touchend', () => isDragging = false);

function openModal(id) {
    const modal = document.getElementById('modal');
    const content = document.getElementById('modal-content');
    const data = starData[id] || starData[1];
    content.innerHTML = `
        <img src="${data.img}" class="modal-img">
        <div class="modal-text">
            <h2>${data.title}</h2>
            <h4 style="color:#888">${data.author}</h4>
            <div class="poem-text">${data.text}</div>
        </div>
    `;
    modal.style.display = 'block';
}

function closeModal() { document.getElementById('modal').style.display = 'none'; }