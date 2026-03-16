let url = "https://6995a99db081bc23e9c3fe0c.mockapi.io/product"
let gamesContainer = document.querySelector(".rows");

let fit = document.querySelector("#fit");


let params = new URLSearchParams(window.location.search);
let infoID = params.get(`id`);

// let newpokimonData = products[infoID];

async function getData() {
    try {
        let res = await fetch(`${url}/${infoID}`, {
            method: "GET",
        })
        let data = await res.json()

        if (infoID) {
            let card = document.createElement("div");
            card.className = "bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300 max-w-md mx-auto";
            card.innerHTML = `
<div class="max-w-sm bg-zinc-900 rounded-2xl overflow-hidden shadow-xl group hover:-translate-y-2 hover:shadow-purple-700/40 transition-all duration-300">

    <!-- IMAGE -->
    <div class="relative overflow-hidden">
        <img src="${data.gameImg}" 
        alt="${data.gameName}" 
        class="w-full h-60 object-cover transition duration-500 group-hover:scale-110">

        <!-- Gradient overlay -->
        <div class="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

        <!-- Genre -->
        <span class="absolute bottom-3 left-3 bg-purple-600 text-white text-sm px-3 py-1 rounded-full">
            ${data.gameJanr}
        </span>
    </div>

    <!-- CONTENT -->
    <div class="p-5 text-white">

        <h2 class="text-xl font-bold mb-2 group-hover:text-purple-400 transition">
            ${data.gameName}
        </h2>

        <p class="text-gray-400 text-sm mb-4 line-clamp-2">
            ${data.gameDesc}
        </p>

        <!-- BUTTON -->
        <button class="w-full bg-gradient-to-r from-purple-600 to-pink-500 py-2 rounded-xl font-semibold hover:scale-105 transition">
            Sotib olish
        </button>

    </div>

</div>
                `;
            fit.appendChild(card);
        }

    } catch (err) {
        console.log(err);
    }
}
getData()



