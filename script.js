// ===================== 🔀 NAVIGATION =====================
function openChat(){ location.href = "chat.html"; }
function goHome(){ location.href = "home.html"; }
function openNotes(){ location.href = "notes.html"; }
function goChat(){ location.href = "chat.html"; }

// ===================== ⏰ TIME =====================
function getTime(){
    return new Date().toLocaleString();
}

// ===================== 💬 CHAT =====================

// Send message
function sendMessage(){
    let input = document.getElementById("message");
    if(!input) return;

    let msg = input.value.trim();
    if(!msg) return;

    let data = {
        text: msg,
        time: getTime(),
        type: "me"
    };

    saveMessage(data);
    displayMessage(data);

    input.value = "";

    // 🤖 Trigger auto-reply for every message sent
    setTimeout(autoReply, 1500); 
}

// ❤️ Miss You (chat page)
function missYou(){
    let data = {
        text: "Missing you ❤️",
        time: getTime(),
        type: "me"
    };

    saveMessage(data);
    displayMessage(data);

    setTimeout(autoReply, 1000);
}

// ❤️ Miss You (home page quick button)
function quickMissYou(){
    let data = {
        text: "Missing you ❤️",
        time: getTime(),
        type: "me"
    };

    saveMessage(data);
    alert("Sent ❤️");
}

// 🤖 Auto Reply (Updated with Multiple Answers per Question)
function autoReply(){
    let messages = JSON.parse(localStorage.getItem("messages")) || [];
    if (messages.length === 0) return;

    let lastMsg = messages[messages.length - 1].text.toLowerCase();
    let replyText = "";

    // 🧠 MULTIPLE ANSWERS LOGIC
    if (lastMsg.includes("saptiya")) {
        let options = [
            "Sapten da nee saptiya? ❤️",
            "Ippo than saptu mudichen 🍲",
            "Sapten nee enna sapta? ✨",
            "sapten bro"
        ];
        replyText = options[Math.floor(Math.random() * options.length)];
    } 
    else if (lastMsg.includes("enna pandra") || lastMsg.includes("enna  pandra thongoo") || lastMsg.includes("enna pandra di ma")) {
        let options = [
            "summa than iruken sollu "
        ];
        replyText = options[Math.floor(Math.random() * options.length)];
    }
    else if (lastMsg.includes("sollava") || lastMsg.includes("yedii ma") || lastMsg.includes("sollanum")) {
        let options = [
            "ahhh sollu ",
            "enna sollu bro",
            "sollunga mr vinoth",
            "solli thola"
        ];
        replyText = options[Math.floor(Math.random() * options.length)];
    }
    else if (lastMsg.includes("love you") || lastMsg.includes("love you dii ")) {
        let options = [
            "poi velaya parunga boss 💜",
            "chi pae",
            "ahh ahhh ❤️",
            "focus on work boss 💘"
        ];
        replyText = options[Math.floor(Math.random() * options.length)];
    }
    else if (lastMsg.includes("miss you") || lastMsg.includes("missing")) {
        let options = [
            "na eppovum un kuda than irupen ❤️",
            "Miss you too🌎",
            "always be with you...",
            "Don't worry, na un kuda thana iruken ✨",
            "un kuda thana iruken poi velaya paru po",
            "meet you soon"
        ];
        replyText = options[Math.floor(Math.random() * options.length)];
    }
    // 🧱 DEFAULT REPLIES
    else {
        let defaults = ["Mmm...", "ahhh ahh...", "sari bro", "okay MR VINOTH💜", "sir ku vela illaya mr vinoth", "poi velaya paru po"];
        replyText = defaults[Math.floor(Math.random() * defaults.length)];
    }

    let data = {
        text: replyText,
        time: getTime(),
        type: "other"
    };

    saveMessage(data);
    displayMessage(data);
}

// 💾 Save message
function saveMessage(msg){
    let messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.push(msg);
    localStorage.setItem("messages", JSON.stringify(messages));
}

// 📥 Load messages
function loadMessages(){
    let chatBox = document.getElementById("chatBox");
    if(!chatBox) return;

    chatBox.innerHTML = "";

    let messages = JSON.parse(localStorage.getItem("messages")) || [];

    messages.forEach(m => displayMessage(m));
}

// 📤 Display message
function displayMessage(msg){
    let chatBox = document.getElementById("chatBox");
    if(!chatBox) return;

    let div = document.createElement("div");
    div.className = "message " + (msg.type === "me" ? "my-msg" : "other-msg");

    div.innerHTML = `${msg.text}<br><small>${msg.time}</small>`;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// ===================== 📝 NOTES =====================

// Add note
function addNote(){
    let note = prompt("Enter note:");
    if(!note) return;

    let data = {
        text: note,
        time: getTime()
    };

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(data);
    localStorage.setItem("notes", JSON.stringify(notes));

    displayNote(data);
    loadNotesPreview();
}

// Load notes (full page)
function loadNotes(){
    let list = document.getElementById("notesList");
    if(!list) return;

    list.innerHTML = "";

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.forEach(n => displayNote(n));
}

// Display note
function displayNote(n){
    let list = document.getElementById("notesList");
    if(!list) return;

    let div = document.createElement("div");
    div.innerHTML = `${n.text}<br><small>${n.time}</small><hr>`;
    list.appendChild(div);
}

// 📝 Notes preview (home)
function loadNotesPreview(){
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    let box = document.getElementById("notesPreviewList");

    if(!box) return;

    box.innerHTML = "";

    let lastNotes = notes.slice(-2);

    lastNotes.forEach(n => {
        let div = document.createElement("div");
        div.innerText = "• " + n.text;
        box.appendChild(div);
    });
}

// ===================== 👤 NAME =====================

function changeName(){
    let name = prompt("Enter name:");
    if(!name) return;

    localStorage.setItem("chatName", name);

    let el = document.getElementById("chatName");
    if(el) el.innerText = name;
}

function loadName(){
    let name = localStorage.getItem("chatName");

    let el = document.getElementById("chatName");
    if(name && el){
        el.innerText = name;
    }
}

// 🏠 Home name
function loadHomeName(){
    let name = localStorage.getItem("chatName");

    let el = document.getElementById("homeName");
    if(name && el){
        el.innerText = name;
    }
}

// ===================== 📩 LAST MESSAGE =====================

function loadLastMessage(){
    let msgs = JSON.parse(localStorage.getItem("messages")) || [];

    let el = document.getElementById("lastMsg");
    if(msgs.length > 0 && el){
        el.innerText = msgs[msgs.length - 1].text;
    }
}

// ===================== 👤 PROFILE =====================

function setProfile(e){
    let file = e.target.files[0];
    if(!file) return;

    let reader = new FileReader();

    reader.onload = function(ev){
        let img = ev.target.result;

        let dp = document.getElementById("profilePic");
        if(dp) dp.src = img;

        localStorage.setItem("profilePic", img);
    };

    reader.readAsDataURL(file);
}

function loadProfile(){
    let img = localStorage.getItem("profilePic");

    let dp = document.getElementById("profilePic");
    if(img && dp){
        dp.src = img;
    }
}

// ===================== 🎨 BACKGROUND =====================

function setBackground(e){
    let file = e.target.files[0];
    if(!file) return;

    let reader = new FileReader();

    reader.onload = function(ev){
        let img = ev.target.result;

        let chatBox = document.querySelector(".chat-box");
        if(chatBox){
            chatBox.style.backgroundImage = `url(${img})`;
            chatBox.style.backgroundSize = "cover";
            chatBox.style.backgroundPosition = "center";
        }

        localStorage.setItem("chatBg", img);
    };

    reader.readAsDataURL(file);
}

function loadBackground(){
    let bg = localStorage.getItem("chatBg");

    let chatBox = document.querySelector(".chat-box");
    if(bg && chatBox){
        chatBox.style.backgroundImage = `url(${bg})`;
        chatBox.style.backgroundSize = "cover";
        chatBox.style.backgroundPosition = "center";
    }
}

// ===================== 🚀 LOAD ALL =====================

window.onload = function(){

    // Chat
    loadMessages();

    // Notes
    loadNotes();
    loadNotesPreview();

    // Names
    loadName();
    loadHomeName();

    // Profile + background
    loadProfile();
    loadBackground();

    // Home preview
    loadLastMessage();
};
// ❤️ Miss You (chat page) - Update this in script.js
function missYou(){
    // 💓 Vibrate the device for 200ms
    if (navigator.vibrate) {
        navigator.vibrate(200); 
    }

    let data = {
        text: "Missing you ❤️",
        time: getTime(),
        type: "me"
    };

    saveMessage(data);
    displayMessage(data);

    setTimeout(autoReply, 1000);
}

// ❤️ Miss You (home page quick button) - Update this in script.js
function quickMissYou(){
    // 💓 Vibrate the device for 200ms
    if (navigator.vibrate) {
        navigator.vibrate(200);
    }

    let data = {
        text: "Missing you ❤️",
        time: getTime(),
        type: "me"
    };

    saveMessage(data);
    alert("Sent ❤️");
}
// ===================== 🗑️ CLEAR CHAT =====================
function clearChat() {
    if (confirm("Are you sure you want to clear all messages?")) {
        // 1. Remove messages from local storage
        localStorage.removeItem("messages");

        // 2. Clear the chat box on the screen
        let chatBox = document.getElementById("chatBox");
        if (chatBox) {
            chatBox.innerHTML = "";
        }

        // 3. Update the last message preview on the home page
        let lastMsgEl = document.getElementById("lastMsg");
        if (lastMsgEl) {
            lastMsgEl.innerText = "No messages yet...";
        }
        
        // Optional: Vibrate when cleared
        if (navigator.vibrate) {
            navigator.vibrate(100);
        }
    }
}