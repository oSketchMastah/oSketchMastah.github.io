
// ElementSpecs, GetBackgroundVar, GetTextVar and GetVar come from colorcli.js,
// which every page loads first.

// Must match the defaults in /Common/main.css
const BGDefaults = ['10172a', '172036', '131a2e', '272b5e', '958dff'];
const TXTDefaults = ['dde3ee', 'dde3ee', 'dde3ee', 'cdc8ff', '10172a'];

// Saved under a new key so colours chosen for the old design don't carry over.
const ThemeKey = 'theme';

function GetMinimum(v1, v2) {
	if (v1 <= v2) { return v1; }
	else { return v2; }
}

class ColorSetter {

constructor() {
this.root = document.querySelector(':root').style;
this.hexc = Array();
this.colorstr = localStorage[ThemeKey];

if (this.colorstr) {
	let hexvs = this.colorstr;
	for (let i = 0; i < 10; i++) {
		this.hexc[i] = hexvs.substring(0, 6);
		let cssvar= GetVar(i);
		this.root.setProperty(cssvar, '#' + this.hexc[i]);
		hexvs = hexvs.substring(6);
	}
}
else {
	for (let i = 0; i < 5; i++) {
		this.hexc.push(BGDefaults[i]);
		this.hexc.push(TXTDefaults[i]);
	}
}
}//ctor

//Save the color selection for later
SaveCookie() {
	this.colorstr = "";
	for (let i=0; i<10; i++) {
		this.colorstr += this.hexc[i];
	}
	localStorage[ThemeKey] = this.colorstr;
}

//Reset everything to the default (and forget the saved theme)
Reset() {
localStorage.removeItem(ThemeKey);
for (let i = 0; i < 5; i++) {
	//this.colors[i<<1] = GetColor(BGDefaults[i]);
	//this.colors[(i<<1)+1] = GetColor(TXTDefaults[i]);
	this.hexc[i<<1] = BGDefaults[i];
	this.hexc[(i<<1)+1] = TXTDefaults[i];
	this.root.setProperty(GetBackgroundVar(ElementSpecs[i]), '#'+ BGDefaults[i]);
	this.root.setProperty(GetTextVar(ElementSpecs[i]), '#'+ TXTDefaults[i]);
}
}

SetColor(eid, hex){
	this.hexc[eid] = hex;
	let cssvar= GetVar(eid);
	this.root.setProperty(cssvar, '#' + hex);
}


}
