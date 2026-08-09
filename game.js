var domloaded = false
var executeafterload = () => {}
var yourItem = null

function splitmix32(a) {
	return function() {
		a |= 0;
		a = a + 0x9e3779b9 | 0;
		let t = a ^ a >>> 16;
		t = Math.imul(t, 0x21f0aaad);
		t = t ^ t >>> 15;
		t = Math.imul(t, 0x735a2d97);
		return ((t = t ^ t >>> 15) >>> 0) / 4294967296;
	}
}

function loadImages(data) {
	let table = document.getElementById("itemGrid")
	let helpMe = document.createElement("img")
	helpMe.src = "questionmark.png"
	// let helpLink = document.createElement("a")
	// helpLink.appendChild(helpMe)
	// helpLink.target= "_blank"
	helpMe.classList.add("wikiButton")

	Array.from(table.children).forEach(row => {
		Array.from(row.children).forEach(itemCell => {
			itemCell.innerHTML = ""

			let id = itemCell.dataset.itemId
			let iIndex = `id${id}`
			let itemIcon = document.createElement("img")
			let itemCellContent = document.createElement("div")
			itemCellContent.classList.add("itemCell")
			let wikiButton = helpMe.cloneNode(true)

			if (id == "633") {
				itemIcon.src = "https://isaacguru.com/core/assets/img/items/dogma.gif"
			} else {
				itemIcon.src = `https://isaacguru.com/core/data/isaac/collectibles/${data[iIndex].imageName}`
			}
			itemIcon.classList.add("itemIcon")
			wikiButton.addEventListener("click", (e) => {e.stopPropagation(); window.open( `https://isaacguru.com/wiki/isaac/c${id}`, "{_blank")});
							
			wikiButton.appendChild(itemIcon)
			itemCellContent.appendChild(itemIcon)
			itemCellContent.appendChild(wikiButton)

			itemCellContent.addEventListener("click", function (e) {
				e.stopPropagation()
				this.parentNode.dataset.crossedOut = this.parentNode.dataset.crossedOut === "false"
				if (this.parentNode.dataset.crossedOut === "true") {
					this.parentNode.style.background = "red"
				} else {
					this.parentNode.style.removeProperty("background")
				}
			})
			
			itemCell.appendChild(itemCellContent)
			
			if (id == yourItem) {
				let yourItemATag = document.getElementById("yourItem")
				yourItemATag.innerHTML = ""

				let yourItemContainer = document.getElementById("yourItemContainer")
				let yourItemIcon = itemCellContent.cloneNode(true)
				let yourItemWikiButton = yourItemIcon.lastChild // this might break later but its easy for now
				yourItemWikiButton.addEventListener("click", (e) => {e.stopPropagation(); window.open( `https://isaacguru.com/wiki/isaac/c${id}`, "{_blank")});
				yourItemIcon.classList.add("yourItem")
				yourItemATag.appendChild(yourItemIcon)
			}
		})
	})
}

function loadImagesCallback(data) {
	return function () {
		loadImages(data)
	}
}


function onLoad() {
	fetch("data.json")
		.then(response => response.json())
		.then(data => {
			if (domloaded) {
				loadImages(data)
			} else {
				executeafterload = loadImagesCallback(data)
			}
		})
		.catch(error => console.error("JSON Error:", error))

	const IDS = Array.from(Array(733).keys())
	const UNUSED = [0, 43, 59, 61, 235, 587, 613, 620, 630, 648, 656, 662, 666, 714, 715, 718]
	UNUSED.forEach(id => {
		IDS.splice(IDS.indexOf(id), 1)
	})
	
	const PAGE = new URL(window.location.href)
	const PARAMS = new URLSearchParams(PAGE.search)
	
	
	
	const prng = splitmix32(PARAMS.get("s"))
	
	let items = []
	for (let i = 0; i < PARAMS.get("i"); i += 1) {
		let id = IDS[Math.floor(prng() * IDS.length)]
		items.push(id)
		IDS.splice(IDS.indexOf(id), 1)
	}
	
	let c = 0
	let table = document.getElementById("itemGrid")
	let row = document.createElement("tr")
	
	items.forEach(id => {
		let itemCell = document.createElement("td")
		itemCell.innerHTML = `<a href="https://isaacguru.com/wiki/isaac/c${id}" target="_blank">${id}</a>`
		itemCell.dataset["itemId"] = id
		itemCell.dataset["crossedOut"] = false

		row.appendChild(itemCell)
		if (c == 9) {
			table.appendChild(row)
			row = document.createElement("tr")
		}
		c = (c + 1) % 10
	})
	
	if (c != 9) {
		table.appendChild(row)
	}
	
	yourItem = items[Math.floor(Math.random()*items.length)]
	let yourItemATag = document.getElementById("yourItem")
	yourItemATag.innerHTML
	yourItemATag.href = `https://isaacguru.com/wiki/isaac/c${yourItem}`
	yourItemATag.target= `"_blank">`
	yourItemATag.innerHTML=yourItem
}

document.addEventListener("DOMContentLoaded", (event) => {
	domloaded = true
	executeafterload()
});