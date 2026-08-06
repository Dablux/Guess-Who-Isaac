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



function onLoad() {
	const IDS = Array.from(Array(732).keys())
	const UNUSED = [0, 43, 59, 235, 587, 613, 620, 630, 648, 656, 662, 666, 714, 715, 718]
	UNUSED.forEach(id => {
		IDS.splice(IDS.indexOf(id), 1)
	})

	console.log(IDS)
	
	const PAGE = new URL(window.location.href)
	const PARAMS = new URLSearchParams(PAGE.search)
	let items = []
	
	const prng = splitmix32(PARAMS.get("s"))

	for (let i = 0; i < PARAMS.get("i"); i += 1) {
		let id = IDS[Math.floor(prng() * IDS.length)]
		items.push(id)
		IDS.splice(IDS.indexOf(id), 1)
	}
	console.log(items)

	let c = 0
	let table = document.getElementById("itemGrid")
	let row = document.createElement("tr")
	
	items.forEach(id => {
		let itemCell = document.createElement("td")
		itemCell.innerHTML = `<a href="https://isaacguru.com/wiki/isaac/c${id}" target="_blank">${id}</a>`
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

	const YOU = items[Math.floor(Math.random()*items.length)]
	document.getElementById("yourItem").innerHTML = `Your item is <a href="https://isaacguru.com/wiki/isaac/c${YOU}" target="_blank">${YOU}</a>`
	console.log(YOU)
}