
// silly 32 bit hash function i found
const TSH=s=>{let c,h=9;for(c of s)h=Math.imul(h^c.charCodeAt(),9**9);return h^h>>>9}



function onLoad() {
	let slider = document.getElementById("itemCount")
	let sliderLabel = document.getElementById("itemCountDisp")
	slider.addEventListener("input", () => {
		sliderLabel.innerHTML = `Items: ${slider.value * 2}`;
	}, false)

	document.getElementById("generate").onclick = function () {
		let uSeed = document.getElementById("seed").value
		let fSeed = TSH(Math.random().toString())
		console.log(Number(uSeed))

		if (uSeed != "") {
			if (Number(uSeed) == uSeed | 0) {
				fSeed = uSeed
			} else {
				fSeed = TSH(uSeed)
			}
		}
		window.location.href= `game.html?i=${slider.value*2}&s=${fSeed}`
	}
}