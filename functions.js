document.addEventListener('DOMContentLoaded', function() {
    // Code to execute after the DOM is ready
    async function init(){
        let vocab = await loadJSON()
        console.log(vocab);
    }

    init();
});

async function loadJSON(){
    let jsonTemp;

    fetch('./client/js/vocab.json')
        .then(res => res.json())
        .then(data => {
            jsonTemp = data;
            console.log(jsonTemp);
        })

    return jsonTemp;
}

function getCategories(json){
    console.log(json);
}
