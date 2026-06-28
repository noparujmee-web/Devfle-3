function loadProfile() {
 
    const url = "http://localhost:3000/profile"
 
    fetch(url)
        .then(response => response.json())
        .then(data => {
            nickname_tag = document.getElementById("nickname")
            age_tag = document.getElementById("age")
 
            nickname_tag.innerText = data.nickname;
            age_tag.innerText = data.age;
        })
}
 
function loadFunFact() {
 
    funFact_tag = document.getElementById("funFact")
    funFact_tag.innerText = "กำลังโหลด..."
 
    const url = "https://bored-api.appbrewery.com/random" //คือ Public API ที่ให้ใช้ฟรี มันมีแค้ตัวที่นี้ที่ผมรู้จักอะนะ ;w; Team appbrewery ให้ Credit เขาหน่อย :3 นิมยมเอาไปสอน นศ บ่อยคอสหน้าลองเอาสอนดูนะครับ :)
 
    fetch(url)
        .then(response => response.json())
        .then(data => {
            funFact_tag.innerText = data.activity;
        })
}
 
loadProfile();
loadFunFact();

//note : ถึงผู้ตรวจ Note ทั้งหมดนี้สร้างมาเพื่อกันไม่ให้ผมลืม หากใช้คำไม่เหมาะสมแล้วผู้ตรวจมาเห็น ขออภัยล่วงหน้าครับ (รอบก่อนไม่ได้ใส่ Note เตือนนี้ไว้ เห็น Note แปลกๆ อย่าไปใส่ใจนะพี่ ;w;)

//note กันลืม : Deep FKING solve the problem ! (Start at 13:20)
//note เจอปัญหาหน้าจะทั้งหมด (ขอหละทั้งหมดทีเถอะ นะๆๆๆ ;w;) (at 14:11)
//note โจทย์มาถึงก็ผิดละ โจทย์ข้อที่ 4 Public API มึงไม่ได้ใส่ วิธีแก้ที่คิดไว้มีอย่างเดียวคือ ป้อน Funfact ก็หน้าจะแก้แตก
// note อย่าง 2 HTML กับ js ไม่มีความเข้ากัน แก้
// note ใส่ แสดงผล Public ด้วย
// js ใส่มูลไม่เข้ากับ HTML จะเริ่มแก้ (at 14:20)