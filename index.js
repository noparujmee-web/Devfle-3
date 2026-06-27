function loadProfile() {
 
    url = "http://localhost:3000/profile"
 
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
 
    url = "https://bored-api.appbrewery.com/random"
 
    fetch(url)
        .then(response => response.json())
        .then(data => {
            funFact_tag.innerText = data.activity;
        })
}
 
loadProfile();
loadFunFact();