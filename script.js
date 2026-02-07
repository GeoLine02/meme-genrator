// ===== Dark Jokes Collection (Georgian) =====
const darkJokes = [
    {
        top: "რატომ არ ენდობიან მეცნიერები ატომებს?",
        bottom: "იმიტომ რომ ყველაფერს იგონებენ... ჩემი სიცოცხლის სურვილის ჩათვლით"
    },
    {
        top: "მყავს თევზი რომელიც ბრეიკდანსს ცეკვავს",
        bottom: "მხოლოდ 20 წამი და მხოლოდ ერთხელ"
    },
    {
        top: "ჩემს ბაბუას ლომის გული აქვს",
        bottom: "და ზოოპარკში სამუდამოდ აქვს აკრძალული შესვლა"
    },
    {
        top: "ცოლს ვუთხარი რომ წარბებს ძალიან მაღლა იხატავს",
        bottom: "გაკვირვებული გამოიყურებოდა"
    },
    {
        top: "რატომ მოიგო საფერხლომ ჯილდო?",
        bottom: "იმიტომ რომ გამორჩეული იყო თავის სფეროში... ჩემი მამისგან განსხვავებით, რომელიც წავიდა"
    },
    {
        top: "მყავს გადასაკეცი კიბე",
        bottom: "ჩემი ნამდვილი კიბე არასოდეს მიცნია"
    },
    {
        top: "თერაპევტი მეუბნება რომ შურისძიებაზე ვარ მოპყრობილი",
        bottom: "ეს კიდევ ვნახოთ"
    },
    {
        top: "ქიმიის ხუმრობას მოგიყვებოდი",
        bottom: "მაგრამ ვიცი რომ რეაქციას ვერ მივიღებ"
    },
    {
        top: "რა განსხვავებაა ჩვილსა და ბატუტს შორის?",
        bottom: "ბატუტზე ხტომისას ფეხსაცმელს ვიხდი"
    },
    {
        top: "დროში მოგზაურობის ხუმრობას ვაპირებდი მოყოლას",
        bottom: "მაგრამ არ მოგეწონა"
    },
    {
        top: "ცოლი წავიდა იმიტომ რომ ძალიან არადამაჯერებელი ვარ",
        bottom: "არა, დაბრუნდა. უბრალოდ ყავას აკეთებდა"
    },
    {
        top: "რამდენიმე წლის წინ ბუმერანგი ვისროლე",
        bottom: "ახლა მუდმივ შიშში ვცხოვრობ"
    },
    {
        top: "ექიმმა მითხრა რომ A ტიპის სისხლი მაქვს",
        bottom: "მაგრამ ეს შეცდომა იყო (Type O = Typo)"
    },
    {
        top: "რა განსხვავებაა კარგად ჩაცმულ კაცს ველოსიპედზე",
        bottom: "და ცუდად ჩაცმულ კაცს მონოციკლზე? სამოსელი"
    },
    {
        top: "ვფიქრობდი რომ ტვინი ყველაზე მნიშვნელოვანი ორგანოა",
        bottom: "მერე მივხვდი ვინ მეუბნებოდა ამას"
    },
    {
        top: "შავი იუმორი საკვებს ჰგავს",
        bottom: "ყველას არ ხვდება"
    },
    {
        top: "ამბობენ მშიერი მაღაზიაში ნუ წახვალო",
        bottom: "მაგრამ უკვე ერთი კვირაა და უფრო მშიერი ვხდები"
    },
    {
        top: "რატომ სძულდა მოცარტს თავისი ყველა ქათამი?",
        bottom: "როცა ჰკითხა ვინ იყო საუკეთესო კომპოზიტორი, ყველამ თქვა 'ბახ ბახ ბახ'"
    },
    {
        top: "ბიბლიოთეკარს ვკითხე პარანოიაზე წიგნი ხომ არ გაქვთ",
        bottom: "ჩურჩულით მითხრა: 'შენს უკან არიან'"
    },
    {
        top: "ცოლმა მითხრა ფლამინგოს იმიტაცია შეწყვიტეო",
        bottom: "ფეხი მომიწია დავაყენო"
    },
    {
        top: "მაქვს ეპიპენი",
        bottom: "მეგობარმა მომცა როცა კვდებოდა. ძალიან მნიშვნელოვანი ჩანდა მისთვის რომ მქონოდა"
    },
    {
        top: "რას იღებს 'აღაგიჯღანე ელმო' ქარხნიდან გასვლამდე?",
        bottom: "ორ საცდელ ღიტინს"
    },
    {
        top: "ბავშვის გული მაქვს",
        bottom: "ქილაში ვინახავ მაგიდაზე"
    },
    {
        top: "რატომ არ ჭამენ კანიბალები კლოუნებს?",
        bottom: "იმიტომ რომ სასაცილო გემო აქვთ"
    },
    {
        top: "ხალხი მეუბნება რომ დამამცირებელი ვარ",
        bottom: "ეს ნიშნავს რომ ხალხს ზემოდან ვაყურებ"
    },
    {
        top: "მეგობარს ოთახისთვის სპილო ვუყიდე",
        bottom: "მადლობა მითხრა. ვუთხარი 'ნუ ახსენებ'"
    },
    {
        top: "ბაბუაჩემის ბოლო სიტყვები ჯერ კიდევ მახსოვს",
        bottom: "'კიბეს ნუ არხევ პატარა ბუშტო'"
    },
    {
        top: "რა არის წითელი და კბილებისთვის ცუდი?",
        bottom: "აგური"
    },
    {
        top: "მეგობარს ახალ სახლში ვესტუმრე",
        bottom: "მითხრა თავს როგორც სახლში იგრძენიო. გავაგდე. სტუმრები მძულს"
    },
    {
        top: "შეყვარებულმა დამტოვა და მისი ეტლი მოვპარე",
        bottom: "გამოიცანი ვინ დაბრუნდა ხოხვით"
    }
];

// ===== Meme Templates =====
const memeTemplates = [
    {
        id: 'drake',
        name: 'Drake',
        url: 'https://i.imgflip.com/30b1gx.jpg'
    },
    {
        id: 'distracted',
        name: 'Distracted BF',
        url: 'https://i.imgflip.com/1ur9b0.jpg'
    },
    {
        id: 'twobuttons',
        name: 'Two Buttons',
        url: 'https://i.imgflip.com/1g8my4.jpg'
    },
    {
        id: 'changemymind',
        name: 'Change My Mind',
        url: 'https://i.imgflip.com/24y43o.jpg'
    },
    {
        id: 'exitramp',
        name: 'Exit Ramp',
        url: 'https://i.imgflip.com/22bdq6.jpg'
    },
    {
        id: 'disaster',
        name: 'Disaster Girl',
        url: 'https://i.imgflip.com/23ls.jpg'
    },
    {
        id: 'always',
        name: 'Always Has Been',
        url: 'https://i.imgflip.com/46e43q.png'
    },
    {
        id: 'thinking',
        name: 'Roll Safe Think',
        url: 'https://i.imgflip.com/1h7in3.jpg'
    },
    {
        id: 'expanding',
        name: 'Expanding Brain',
        url: 'https://i.imgflip.com/1jwhww.jpg'
    },
    {
        id: 'buff',
        name: 'Buff Doge',
        url: 'https://i.imgflip.com/43a45p.png'
    },
    {
        id: 'sad',
        name: 'Sad Pablo',
        url: 'https://i.imgflip.com/3oevdk.jpg'
    },
    {
        id: 'uno',
        name: 'UNO Draw 25',
        url: 'https://i.imgflip.com/3lmzyx.jpg'
    }
];

// ===== DOM Elements =====
const templateGrid = document.getElementById('templateGrid');
const generateBtn = document.getElementById('generateBtn');
const outputSection = document.getElementById('outputSection');
const memeImage = document.getElementById('memeImage');
const topText = document.getElementById('topText');
const bottomText = document.getElementById('bottomText');
const shuffleBtn = document.getElementById('shuffleBtn');
const copyBtn = document.getElementById('copyBtn');

// ===== State =====
let selectedTemplate = null;
let currentJoke = null;
let usedJokeIndexes = [];

// ===== Initialize Templates =====
function initTemplates() {
    memeTemplates.forEach((template, index) => {
        const card = document.createElement('div');
        card.className = 'template-card';
        card.dataset.id = template.id;
        card.innerHTML = `
            <img src="${template.url}" alt="${template.name}" class="template-image" loading="lazy">
            <span class="template-name">${template.name}</span>
        `;
        card.addEventListener('click', () => selectTemplate(template, card));
        templateGrid.appendChild(card);

        // Select first template by default
        if (index === 0) {
            selectTemplate(template, card);
        }
    });
}

// ===== Select Template =====
function selectTemplate(template, card) {
    // Remove selection from all cards
    document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));

    // Add selection to clicked card
    card.classList.add('selected');
    selectedTemplate = template;
}

// ===== Get Random Joke =====
function getRandomJoke() {
    // Reset if all jokes have been used
    if (usedJokeIndexes.length >= darkJokes.length) {
        usedJokeIndexes = [];
    }

    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * darkJokes.length);
    } while (usedJokeIndexes.includes(randomIndex));

    usedJokeIndexes.push(randomIndex);
    return darkJokes[randomIndex];
}

// ===== Generate Meme =====
function generateMeme() {
    if (!selectedTemplate) {
        showToast('Please select a meme template first! 🎭');
        return;
    }

    currentJoke = getRandomJoke();

    // Update meme display
    memeImage.src = selectedTemplate.url;
    memeImage.alt = selectedTemplate.name;
    topText.textContent = currentJoke.top;
    bottomText.textContent = currentJoke.bottom;

    // Show output section with animation
    outputSection.classList.add('visible');

    // Scroll to output
    setTimeout(() => {
        outputSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);

    // Add generation animation
    const memeCard = document.getElementById('memeCard');
    memeCard.style.animation = 'none';
    memeCard.offsetHeight; // Trigger reflow
    memeCard.style.animation = 'fadeInUp 0.5s ease';
}

// ===== Shuffle Joke (same template) =====
function shuffleJoke() {
    if (!selectedTemplate) return;

    currentJoke = getRandomJoke();

    // Animate text change
    topText.style.animation = 'none';
    bottomText.style.animation = 'none';
    topText.offsetHeight;

    topText.textContent = currentJoke.top;
    bottomText.textContent = currentJoke.bottom;

    topText.style.animation = 'fadeInUp 0.3s ease';
    bottomText.style.animation = 'fadeInUp 0.3s ease 0.1s both';
}

// ===== Copy Joke Text =====
function copyJokeText() {
    if (!currentJoke) return;

    const jokeText = `${currentJoke.top}\n${currentJoke.bottom}`;

    navigator.clipboard.writeText(jokeText).then(() => {
        copyBtn.classList.add('copied');
        copyBtn.innerHTML = '✓ Copied!';

        setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyBtn.innerHTML = '📋 Copy Text';
        }, 2000);
    }).catch(() => {
        showToast('Failed to copy. Try again! 😅');
    });
}

// ===== Toast Notification =====
function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Create new toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    // Show toast
    setTimeout(() => toast.classList.add('show'), 10);

    // Hide toast
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== Event Listeners =====
generateBtn.addEventListener('click', generateMeme);
shuffleBtn.addEventListener('click', shuffleJoke);
copyBtn.addEventListener('click', copyJokeText);

// Keyboard shortcut
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        generateMeme();
    }
});

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', initTemplates);
