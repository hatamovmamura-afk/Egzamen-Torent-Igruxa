
let url = "https://6995a99db081bc23e9c3fe0c.mockapi.io/product"

let gameName = document.querySelector("#gameName");
let gameImg = document.querySelector("#gameImg");
let gameDate = document.querySelector("#gameDate");
let gameJanr = document.querySelector("#gameJanr");
let gameDesc = document.querySelector("#gameDesc")
let container = document.querySelector("#row4");
let addGame = document.querySelector("#addGame")
let addbtn = document.querySelector("#addbtn")
let updete = document.querySelector("#updete")

let emtydata = []
let shpionId = null

async function renderData() {
    await fetch(url)
        .then(res => res.json())
        .then(data => {
            emtydata = data
            container.innerHTML = ``
            data.forEach((item, index) => {
                let card = document.createElement("tr");
                card.className = "hover:bg-slate-50 dark:hover:bg-primary/5 transition-colors group";
                card.innerHTML = `
        <td class="px-6 py-4 whitespace-nowrap">  
                            <img src="${item.gameImg}" alt="">

                                <div class="flex items-center gap-3">
                                    <div
                                        class="h-10 w-10 rounded-lg bg-slate-200 dark:bg-primary/20 flex-shrink-0 overflow-hidden">
                                        <div class="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600"
                                            data-alt="Abstract colorful gaming thumbnail pattern"></div>
                                    </div>
                                    <div>
                                        <div class="font-bold text-slate-900 dark:text-white">CyberPunk 2077</div>
                                        <div class="text-xs text-slate-500 dark:text-slate-400">ID: #GP-8821</div>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <span
                                    class="px-3 py-1 text-xs font-medium rounded-full bg-slate-100 dark:bg-primary/20 text-slate-600 dark:text-primary-100">RPG</span>
                                    ${item.gameJanr}
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">Dec 10,
                                2020</td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <span
                                    class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-bold bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400">
                                    <span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                    ${item.gameDesc}

                                </span>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <div
                                    class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                   <button onclick="editData(${item.id})" class="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                    <span class="material-symbols-outlined text-[20px]">edit</span>
                                    </button>
                            
                                   <button 
                            onclick="deleteData(${item.id})"
                            class="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                            title="Delete">
                            <span class="material-symbols-outlined text-[20px]">delete</span>
                            </button>
                            </div>
                            </td>
                            `
                container.appendChild(card);
            })
        })
}
renderData()

async function deleteData(id) {
    try {
        let res = await fetch(`${url}/${id}`, {
            method: "delete"
        })


        renderData()
    } catch (err) {
    }
}

async function editData(id) {
    try {
        gameDate.value = emtydata[id - 1].gameDate
        gameDesc.value = emtydata[id - 1].gameDesc
        gameImg.value = emtydata[id - 1].gameImg
        gameJanr.value = emtydata[id - 1].gameJanr
        gameName.value = emtydata[id - 1].gameName

        shpionId = id;
        addbtn.style.display = "none";
        updete.style.display = "block";

    } catch (err) {
        console.log(err)
    }
}
async function updeta() {
    let newwdata = {
        gameDate: gameDate.value,
        gameName: gameName.value,
        gameJanr: gameJanr.value,
        gameImg: gameImg.value,
        gameDesc: gameDesc.value,
    }

    try {
        await fetch(`${url}/${shpionId}`, {
            method: "put",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(newwdata)
        });

        renderData();

        addbtn.style.display = "block";
        updete.style.display = "none";

    } catch (err) {
        console.log(err);
    }
}

renderData()






