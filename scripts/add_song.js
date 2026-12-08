addEventListener("DOMContentLoaded", async function(){
    document.querySelector("#addBtn").addEventListener("click",addSong)
})

async function addSong(){
    //create a song object from the form fields
    const song = {
        title: document.querySelector("#title").value,
        artist: document.querySelector("#artist").value,
        releaseDate: document.querySelector("#released").value,
        popularity: document.querySelector("#popularity").value,
        genre: document.querySelector("#genre").value ? document.querySelector("#genre").value.split(",") : []
    }

    //send a POST request to the backed to our backend song api
    const response = await fetch("https://mongodb-backend-fixx.onrender.com/api/songs",{
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify(song)
    })

    if(response.ok){
        const results = await response.json()
        alert("Added song with ID " + results._id)

        //reset the form 
        document.querySelector("form").reset()
    }

    else{
        document.querySelector("#error").innerHTML = "Cannot add song"
    }
}