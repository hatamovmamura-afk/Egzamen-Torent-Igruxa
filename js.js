
let url = "https://6995a99db081bc23e9c3fe0c.mockapi.io/product"
let gameName = document.querySelector("#gameName");
let gameImg = document.querySelector("#gameImg");
let gameson = document.querySelector("#gameson");
let gameJanr = document.querySelector("#gameJanr");
let gameDesc = document.querySelector("#gameDesc")
let container = document.querySelector("#row4");
let addGame = document.querySelector("#addGame")


let input = document.querySelector("#input1");
let btnk = document.querySelector("#btnk");
let product = [];

async function addData() {
    let newData = {
        gameDate: gameDate.value,
        gameName: gameName.value,
        gameImg: gameImg.value,
        gameJanr: gameJanr.value,
        gameDesc: gameDesc.value
    }
    try {
        let data = await fetch(url, {
            method: "post",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(newData)
        })
        console.log(data);
    } catch (err) {
        console.log(err)
    }
}

async function getData() {
    await fetch(url)
        .then(res => res.json())
        .then(games => {
            product = games
            console.log(product);
            renderData(product)
        })
}

async function renderData(data) {
    container.innerHTML = "";


    data.forEach((item, index) => {
        let card = document.createElement("tr");
        card.className = "hover:bg-slate-50 dark:hover:bg-primary/5 transition-colors group";
        card.innerHTML = `
           
            <div class="flex">
              <div
                class="group relative rounded-xl overflow-hidden bg-slate-900/50 glass-effect neon-glow transition-all duration-300 cursor-pointer">
                <div class="aspect-[3/4] overflow-hidden">
                    <img alt="FIFA 24 Football Match"
                        class="w-[300px] h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        src="${item.gameImg}">
                </div>  

                <div
                    class="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity">
                </div>

                <div class="absolute bottom-0 left-0 right-0 p-5">
                    <!-- Rating -->
                    <div class="flex gap-1.5 mb-2">
                        <span class="material-symbols-outlined text-xs text-yellow-400 fill-current">star</span>
                        <span class="material-symbols-outlined text-xs text-yellow-400 fill-current">star</span>
                        <span class="material-symbols-outlined text-xs text-yellow-400 fill-current">star</span>
                        <span class="material-symbols-outlined text-xs text-yellow-400 fill-current">star</span>
                        <span class="material-symbols-outlined text-xs text-slate-500">star</span>
                        <span class="text-xs font-bold text-slate-300 ml-1">${item.gameson}</span>
                    </div>

                    <!-- Title -->
                    <h4 class="text-lg font-extrabold text-white mb-2 leading-tight">
                        ${item.gameName}
                    </h4>

                    <!-- Bottom Info -->
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <span class="material-symbols-outlined text-slate-400 text-lg">
                            
                            </span>
                            ${item.gameJanr}      
                            </div>

                        <span class="text-primary font-black text-sm">
                        ${item.gameson}
                        </span>
                    </div>

                </div>
            </div>
                            
        `
        card.addEventListener("click", () => {
            window.location.href = `./infoPage.html?id=${item.id}`
        })

        container.appendChild(card);
    })
}

getData()

function searchData() {
    let sale = input.value.toLowerCase();
    let filterData = product.filter(item =>
        item.gameName.toLowerCase().includes(sale));
    renderData(filterData);
}
btnk.addEventListener("click", searchData);





