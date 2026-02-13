let inventory = [];
let solved = {};
let currentRoom = "room";

function toast(msg) {
    const t = document.getElementById("toast");
    t.innerText = msg;
    t.style.display = "block";
    setTimeout(() => t.style.display = "none", 3000);
}

const room = {
    desc: "Pokój: stare laboratorium. Widzisz szafkę, biurko, komputer, skrzynkę, panel, sejf, notatnik, moduł drzwi, kod wyjścia i drzwi.",
    objects: ["Szafka","Biurko","Komputer","Skrzynka","Panel","Sejf","Notatnik","ModułDrzwi","KodWyjścia","Drzwi"]
};

function renderRoom() {
    document.getElementById("roomDesc").innerText = room.desc;
    const o = document.getElementById("objects");
    o.innerHTML = "";
    room.objects.forEach(obj=>{
        let b=document.createElement("button");
        b.innerText=obj;
        b.onclick=()=>interact(obj);
        o.appendChild(b);
    });
    renderInventory();
}

function renderInventory() {
    const i=document.getElementById("inv");
    i.innerHTML="";
    inventory.forEach(item=>{
        let li=document.createElement("li");
        li.innerText=item;
        i.appendChild(li);
    });
}

function interact(obj){
    if(obj==="Szafka") puzzle1();
    if(obj==="Biurko") puzzle2();
    if(obj==="Komputer") puzzle3();
    if(obj==="Skrzynka") puzzle4();
    if(obj==="Panel") puzzle5();
    if(obj==="Sejf") puzzle6();
    if(obj==="Notatnik") puzzle7();
    if(obj==="ModułDrzwi") puzzle8();
    if(obj==="KodWyjścia") puzzle9();
    if(obj==="Drzwi") puzzle10();
}

/* ===== ZAGADKA 1 ===== */
function puzzle1() {
    document.getElementById("puzzle").innerHTML=`
    <p>Przeszukujesz szafke i znajdujesz kartke o tresci "6+6x6=?":</p>
    <input id="z1">
    <button onclick="check1()">Szukaj</button>`;
}
function check1(){
    let a=document.getElementById("z1").value;
    if(a=="42"){
        if(!solved.z1){
            solved.z1=true;
            inventory.push("Śrubokręt");
            toast("Znalazłaś śrubokręt!!!!");
        }
    } else toast("Tu nic nie ma.");
    renderInventory();
}

/* ===== ZAGADKA 2 ===== */
function puzzle2(){
    const text = ".--- .- -.- .- / -- .- -- -.-- / -.. --.. .. ... / -.. .- - . ..--.. / -.--. --.. / -.- .-. --- .--. -.- .- -- .. -.--.-";
    
    document.getElementById("puzzle").innerHTML=`
        <p id="morseText">${text}</p>
        <button onclick="copyMorse()">📋 Kopiuj</button>
        <br><br>
        <input id="z2" placeholder="Wpisz rozwiązanie">
        <button onclick="check2()">OK</button>`;
}

function copyMorse() {
    const text = document.getElementById("morseText").innerText;
    navigator.clipboard.writeText(text).then(() => {
        toast("Skopiowano do schowka!");
    }).catch(() => {
        toast("Nie udało się skopiować.");
    });
}

function check2(){
    let a=document.getElementById("z2").value.toLowerCase();
    if(a=="14.02.2026"){
        if(!solved.z2){
            solved.z2=true;
            inventory.push("Klucz");
            toast("Wow! Jak to zrobiłaś??");
        }
    } else toast("Błąd... (Kod morsa)");
    renderInventory();
}

/* ===== ZAGADKA 3 ===== */
function puzzle3(){
    document.getElementById("puzzle").innerHTML=`
    <p>Szyfr: A:1, B:2, C:3, D:4, E:5, F:6, G:7, H:8, I:9, K:11, L:12, M:13, N:14, O:15, P:16, Q:17, R:18, S:19, T:20, U:21, V:22, W:23, X:24, Y:25, Z:26 Hasło: JUNIOR</p>
    <input id="z3">
    <button onclick="check3()">OK</button>`;
}
function check3(){
    let a=document.getElementById("z3").value;
    if(a=="10211491518"){
        if(!solved.z3){
            solved.z3=true;
            inventory.push("Hasło");
            toast("Złamalas szyfr!");
        }
    } else toast("Źle.. Nie wiesz jak twoj pies sie nazywa?");
    renderInventory();
}

/* ===== ZAGADKA 4 ===== */
function puzzle4(){
    document.getElementById("puzzle").innerHTML=`
    <p>4, 8, 16, ?</p>
    <input id="z4">
    <button onclick="check4()">OK</button>`;
}
function check4(){
    let a=document.getElementById("z4").value;
    if(a=="32"){
        if(!solved.z4){
            solved.z4=true;
            inventory.push("Bateria");
            toast("Skrzynka się otworzyła!");
        }
    } else toast("Źle.");
    renderInventory();
}

/* ===== ZAGADKA 5 ===== */
function puzzle5(){
    if(!solved.z1){
        toast("Panel jest przykręcony śrubami.");
        return;
    }
    document.getElementById("puzzle").innerHTML=`
    <p>Ulubiony kolor?</p>
    <input id="z5">
    <button onclick="check5()">OK</button>`;
}
function check5(){
    let a=document.getElementById("z5").value.toLowerCase();
    if(a=="czarny"){
        if(!solved.z5){
            solved.z5=true;
            inventory.push("Chip");
            toast("Panel aktywowany!");
        }
    } else toast("Źle.. pomysl o mnie..");
    renderInventory();
}

/* ===== ZAGADKA 6 ===== */
function puzzle6(){
    document.getElementById("puzzle").innerHTML=`
    <p>Data? a moze dokladniej to urodziny?</p>
    <input id="z6">
    <button onclick="check6()">OK</button>`;
}
function check6(){
    let a=document.getElementById("z6").value;
    if(a=="2210"){
        if(!solved.z6){
            solved.z6=true;
            inventory.push("Karta");
            toast("Sejf otwarty!");
        }
    } else toast("Zły kod..  Sprobuj polaczyc cyfry (4 cyfry potrzebne sa)");
    renderInventory();
}

/* ===== ZAGADKA 7 ===== */
function puzzle7(){
    document.getElementById("puzzle").innerHTML=`
        <p>Sprawdzasz notatnik w ktorym Dominik pisze jaka jego dziewczyna jest kochana i slodka. Znajdujesz "Bezpieczny Kod".</p>`;
    if(!solved.z7){
        solved.z7=true;
        inventory.push("BezpiecznyKod");
        toast("Zdobyto Bezpieczny Kod!");
    }
    renderInventory();
}

/* ===== ZAGADKA 8 ===== */
function puzzle8(){
    if(!solved.z6 || !solved.z7){
        toast("Potrzebujesz zawartości sejfu i notatki.");
        return;
    }
    document.getElementById("puzzle").innerHTML=`
        <p>Nie ma chlopa w domu wiec postanawiasz sama zlozyc drzwi i zdobywasz "ModułDrzwi"</p>`;
    if(!solved.z8){
        solved.z8=true;
        inventory.push("ModułDrzwi");
        toast("Złożono ModułDrzwi!");
    }
    renderInventory();
}

/* ===== ZAGADKA 9 ===== */
function puzzle9(){
    document.getElementById("puzzle").innerHTML=`
        <p>Wychodzisz z domu trzaskajac drzwiami i nagle spada "Kod Wyjscia".</p>`;
    if(!solved.z9){
        solved.z9=true;
        inventory.push("KodWyjścia");
        toast("Zdobyto Kod Wyjścia!");
    }
    renderInventory();
}

/* ===== ZAGADKA 10 ===== */
function puzzle10(){
    if(!solved.z8 || !solved.z9){
        toast("Drzwi są zamknięte. Brakuje modułu drzwi lub kodu wyjścia.");
        return;
    }
    toast("🎉 UCIEKŁAŚ WOW BRAWOOOOO");
    document.getElementById("puzzle").innerHTML=`
        <h2>GRATULACJE MOJA KOCHANAAA! UDALO CI SIE!!!!!</h2>
        <button onclick="bonusQuestion1()">Jeszcze jest takie pytanie moja droga...</button>
    `;
}

/* ===== BONUSOWY DIALOG ===== */
function bonusQuestion1(){
    document.getElementById("puzzle").innerHTML=`
        <p>Przepraszam za moje zachowanie i bardzo tego zaluje i..</p>
        <button onclick="bonusQuestion2()">Dalej</button>
    `;
}

function bonusQuestion2(){
    document.getElementById("puzzle").innerHTML=`
        <p>Czy zostalabys znowu moja walentynka?</p>
        <button style="background:green;color:white;margin-right:10px" onclick="bonusAnswer('tak')">Tak</button>
        <button style="background:red;color:white" onclick="bonusAnswer('nie')">Nie</button>
    `;
}

function bonusAnswer(ans){
    if(ans==='tak'){
        document.getElementById("puzzle").innerHTML="<h2>OMGG NAPRAWDE JEEEEEJ ALE SIE CIESZEEEE RJIBHUZUHBDR</h2>";
        toast("JUPIII");
    } else {
        document.getElementById("puzzle").innerHTML="<h2>oh, okej rozumiem 😢</h2>";
        toast("oh");
    }
}

/* ===== KONIEC BONUSU ===== */

renderRoom();
