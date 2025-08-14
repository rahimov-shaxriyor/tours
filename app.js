const url = 'https://689c68ef58a27b18087e0e7f.mockapi.io/tours' 

const form = document.querySelector('.form')
const cityLists = document.querySelector('.city-lists')

const updateUI = (arr) => {
    cityLists.innerHTML = ''
    arr.forEach(obj => {
        const li = document.createElement('li')
        li.classList.add('li-style')
        const a = document.createElement('a')
        a.href = `details.html?city=${encodeURIComponent(obj.title)}`
        a.classList.add('a-style')
        const img = document.createElement('img')
        img.src = obj.image
        img.classList.add('img-style')
        const nameP = document.createElement('p')
        nameP.textContent = obj.title
        nameP.classList.add('nameP-style')
        const descP = document.createElement('p')
        descP.textContent = obj.desc
        a.append(img, nameP, descP)
        li.append(a)
        cityLists.append(li)
    })
}

async function getData() {
    try {
        let response = await fetch(url)
        if (!response.ok) {
            throw new Error('Xatolik bor !')
        }
        let data = await response.json()
        updateUI(data)
        
    } catch(error) {
         console.log(error.message);
    }
}
getData()

async function postData(body) {
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        });
        if (!response.ok) {
            throw new Error('Xatolik bor !')
        }
        let data = await response.json()
        return data
        
    } catch(error) {
         console.log(error.message);
    }
}


form.addEventListener("submit", async (e) => {
    e.preventDefault()
    const image = document.querySelector('.city-image').value
    const title = document.querySelector('.city-name').value
    const desc = document.querySelector('.city-desc').value
    await postData({ image, title, desc })
    getData()
    form.reset()
})


