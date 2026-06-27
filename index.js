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
 
loadProfile();