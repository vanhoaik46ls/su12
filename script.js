// Dữ liệu câu hỏi trắc nghiệm
const quizData = [
    {
        id: 'topic1',
        questions: [
            { q: "Liên hợp quốc chính thức thành lập vào ngày tháng năm nào?", a: ["24/10/1945", "12/6/1941", "11/2/1945", "01/1/1942"], c: 0 },
            { q: "Trật tự thế giới hai cực I-an-ta sụp đổ sau sự kiện nào?", a: ["Bức tường Berlin sụp đổ", "Liên Xô tan rã", "Chiến tranh lạnh kết thúc", "Mỹ rút quân khỏi Việt Nam"], c: 1 },
            { q: "Mục tiêu hàng đầu của Liên hợp quốc là gì?", a: ["Phát triển kinh tế", "Bảo vệ văn hóa", "Duy trì hòa bình và an ninh", "Hợp tác y tế"], c: 2 },
            { q: "Xu thế phát triển của thế giới sau Chiến tranh lạnh là gì?", a: ["Đơn cực", "Đa cực", "Hai cực", "Đối đầu"], c: 1 },
            { q: "Hội nghị I-an-ta diễn ra tại quốc gia nào?", a: ["Mỹ", "Anh", "Liên Xô", "Pháp"], c: 2 }
        ]
    },
    {
        id: 'topic2',
        questions: [
            { q: "ASEAN thành lập vào ngày nào?", a: ["8/8/1967", "28/7/1995", "1/1/2015", "15/12/1997"], c: 0 },
            { q: "Nước nào không phải thành viên sáng lập ASEAN?", a: ["Thái Lan", "Singapore", "Việt Nam", "Indonesia"], c: 2 },
            { q: "ASEAN 10 được hoàn tất khi nước nào gia nhập?", a: ["Lào", "Campuchia", "Myanmar", "Brunei"], c: 1 },
            { q: "Trụ cột nào lo về lĩnh vực kinh tế của ASEAN?", a: ["APSC", "ASCC", "AEC", "WTO"], c: 2 },
            { q: "Hiến chương ASEAN được thông qua vào năm nào?", a: ["1967", "2007", "2015", "1997"], c: 1 }
        ]
    },
    {
        id: 'topic3',
        questions: [
            { q: "Bản Tuyên ngôn Độc lập được đọc vào thời gian nào?", a: ["19/8/1945", "02/9/1945", "30/4/1975", "19/12/1946"], c: 1 },
            { q: "Chiến thắng Điện Biên Phủ năm 1954 buộc Pháp ký hiệp định nào?", a: ["Hiệp định Paris", "Hiệp định Sơ bộ", "Hiệp định Giơ-ne-vơ", "Hiệp định Bali"], c: 2 },
            { q: "Chiến dịch cuối cùng giải phóng hoàn toàn miền Nam là?", a: ["Chiến dịch Tây Nguyên", "Chiến dịch Huế-Đà Nẵng", "Chiến dịch Hồ Chí Minh", "Chiến dịch Biên giới"], c: 2 },
            { q: "Việt Nam bắt đầu công cuộc Đổi mới từ năm nào?", a: ["1975", "1986", "1991", "2000"], c: 1 },
            { q: "Năm 2014, Việt Nam đấu tranh bảo vệ chủ quyền ở đâu?", a: ["Biên giới phía Bắc", "Biên giới Tây Nam", "Biển Đông (vụ giàn khoan)", "Đảo Gạc Ma"], c: 2 }
        ]
    }
];

// Dữ liệu Flashcards
const flashcards = [
    { f: "24/10/1945", b: "Ngày Hiến chương Liên hợp quốc có hiệu lực" },
    { f: "8/8/1967", b: "Ngày thành lập Hiệp hội các quốc gia Đông Nam Á (ASEAN)" },
    { f: "1991", b: "Trật tự hai cực I-an-ta chính thức sụp đổ" },
    { f: "31/12/2015", b: "Cộng đồng ASEAN chính thức có hiệu lực" },
    { f: "19/8/1945", b: "Khởi nghĩa giành chính quyền thắng lợi ở Hà Nội" },
    { f: "7/5/1954", b: "Chiến thắng Điện Biên Phủ 'lừng lẫy năm châu'" },
    { f: "30/4/1975", b: "Giải phóng hoàn toàn miền Nam, thống nhất đất nước" },
    { f: "1986", b: "Đại hội VI của Đảng đề ra đường lối Đổi mới toàn diện" }
];

let currentQuizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let currentFcIndex = 0;

// Chuyển đổi các Section
function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(s => s.style.display = 'none');
    document.getElementById(sectionId).style.display = 'block';
    window.scrollTo(0, 0);
    
    if(sectionId === 'flashcard') updateFlashcard();
}

// Chức năng Quiz
function startQuiz(topicId) {
    const topic = quizData.find(t => t.id === topicId);
    currentQuizQuestions = [...topic.questions];
    currentQuestionIndex = 0;
    score = 0;
    
    showSection('quiz');
    document.getElementById('question-box').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    
    showQuestion();
}

function showQuestion() {
    const q = currentQuizQuestions[currentQuestionIndex];
    document.getElementById('question-text').innerText = `Câu ${currentQuestionIndex + 1}: ${q.q}`;
    
    const optionsDiv = document.getElementById('answer-options');
    optionsDiv.innerHTML = '';
    
    q.a.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'ans-btn';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index, btn);
        optionsDiv.appendChild(btn);
    });

    updateProgressBar();
}

function checkAnswer(index, btn) {
    const correctIdx = currentQuizQuestions[currentQuestionIndex].c;
    const allBtns = document.querySelectorAll('.ans-btn');
    allBtns.forEach(b => b.disabled = true);

    if (index === correctIdx) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
        allBtns[correctIdx].classList.add('correct');
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuizQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1500);
}

function updateProgressBar() {
    const progress = (currentQuestionIndex / currentQuizQuestions.length) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
}

function showResult() {
    document.getElementById('question-box').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'block';
    document.getElementById('score-text').innerText = `Bạn trả lời đúng ${score}/${currentQuizQuestions.length} câu.`;
    
    let comment = "";
    if (score === currentQuizQuestions.length) comment = "Xuất sắc! Bạn đã nắm vững kiến thức.";
    else if (score >= 3) comment = "Khá tốt! Hãy ôn thêm một chút để đạt điểm tối đa.";
    else comment = "Bạn cần đọc lại phần kiến thức cơ bản nhé.";
    
    document.getElementById('comment-text').innerText = comment;
}

// Chức năng Flashcard
function flipCard() {
    document.getElementById('current-flashcard').classList.toggle('flipped');
}

function updateFlashcard() {
    const card = flashcards[currentFcIndex];
    document.getElementById('fc-front').innerText = card.f;
    document.getElementById('fc-back').innerText = card.b;
    document.getElementById('current-flashcard').classList.remove('flipped');
}

function nextCard() {
    currentFcIndex = (currentFcIndex + 1) % flashcards.length;
    updateFlashcard();
}

function prevCard() {
    currentFcIndex = (currentFcIndex - 1 + flashcards.length) % flashcards.length;
    updateFlashcard();
}

// Mặc định hiển thị trang chủ khi tải trang
window.onload = () => showSection('home');