
addEventListener("DOMContentLoaded", async function(){
    getAllSongs()
})

async function deleteSong(songID){
    const songId = songID

    const response = await fetch("https://mongodb-backend-fixx.onrender.com//api/delete/" + songId,{
        method: "DELETE"
    })

    if(response.ok){
        alert("Deleted")
        getAllSongs()

    }

    else{
        alert("Cannot Delete")
    }
}

async function getAllSongs(){
    const response = await fetch("https://mongodb-backend-fixx.onrender.com//api/songs")
    const songs = await response.json()

    let html = ""
    for(let song of songs){
        let songID = song._id
        html += `<li> ${song.title} - ${song.artist} - <a href="details.html?id=${songID}">Details</a> <input type="button" value="Delete" onclick="deleteSong('${songID}')"> </li>`
    }

    document.querySelector("#list-of-songs").innerHTML = html
    
}