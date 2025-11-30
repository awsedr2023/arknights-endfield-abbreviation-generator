function generateAbbreviation() {
    const selectedRadio = document.querySelector('input[name="fullname"]:checked');
    if (selectedRadio && selectedRadio.value === "arknights-endfield") {
        generateAbbreviationForArknightsEndfield()
    } else {
        generateAbbreviationForEndfield()
    }
}

function generateAbbreviationForArknightsEndfield() {
    const outputElement = document.getElementById('output');

    const length = 15;
    const fullName = ["ア","ー","ク","ナ","イ","ツ","：","エ","ン","ド","フ","ィ","ー","ル","ド"];
    let abbreviation = "";

    for (let i = 0; i < length; i++) {
        if (Math.random() > 0.5) {
            abbreviation += fullName[i];
        }
    }

    outputElement.textContent = abbreviation;
    enableButtons()
}

function generateAbbreviationForEndfield() {
    const outputElement = document.getElementById('output');

    const length = 8;
    const fullName = ["エ","ン","ド","フ","ィ","ー","ル","ド"];
    let abbreviation = "";

    for (let i = 0; i < length; i++) {
        if (Math.random() > 0.5) {
            abbreviation += fullName[i];
        }
    }

    outputElement.textContent = abbreviation;
    enableButtons()
}

function enableButtons() {
    const copyButton = document.getElementById('copy-button');
    const shareButton = document.getElementById('share-button');
    copyButton.disabled = false
    shareButton.disabled = false
}

async function copyToClipBoard() {
    const outputElement = document.getElementById('output');
    await navigator.clipboard.writeText(outputElement.textContent);
    showTooltip();
}

function shareToX() {
    const textContent = document.getElementById('output').textContent
    if (!textContent) {
        return
    }
    const url = `https://x.com/intent/tweet?text=アークナイツ：エンドフィールドの略称は『${textContent}』&url=${window.location.href}`;
    window.open(url, '_blank');
}

let tooltipTimeoutId = null;

function showTooltip() {
    const tooltip = document.getElementById('tooltip');
    const displayTime = 2000;
    
    if (tooltipTimeoutId) {
        clearTimeout(tooltipTimeoutId);
    }
    
    tooltip.classList.add('show');
    
    tooltipTimeoutId = setTimeout(() => {
        tooltip.classList.remove('show');
        tooltipTimeoutId = null; 
    }, displayTime); 
}

document.addEventListener('DOMContentLoaded', () => {
    const copyButton = document.getElementById('copy-button');
    const shareButton = document.getElementById('share-button');
    const outputElement = document.getElementById('output');

    copyButton.disabled = true;
    shareButton.disabled = true;
    outputElement.textContent = "";

});