
window.addEventListener("DOMContentLoaded", e => {
    let button = document.getElementById("toServer")
    
    button.addEventListener("click", e => {
        let target_button = e.target
        console.log("hai cliccato su",target_button)
        let display = document.getElementById("display")
        fetch("http://127.0.0.1:8080")
        
            .then(response => response.json())
            .then(messaggio => 
                    display.innerHTML = messaggio['message']
            )
            .catch(Error => console.error(Error.message))
    })
})