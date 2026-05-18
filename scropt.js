console.log("hello world");
var currentsong = new Audio();


function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {

        return "00:00";
    }
    const minutes = Math.floor(seconds / 60);
    const remainingseconds = Math.floor(seconds % 60);

    const formattedminutes = String(minutes).padStart(2, '0');
    const formatteseconds = String(remainingseconds).padStart(2, '0');

    return `${formattedminutes}:${formatteseconds}`



}

async function getsongs() {
    let a = await fetch("http://127.0.0.1:3002/spotify/song/");
    let response = await a.text();
    console.log(response);
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");

    let songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split("/song/")[1])
            // songs.push(element.href);
        }

    }
    return songs;
}
const playmusic = (track, pause = false) => {
    // let audio  = new Audio("/spotify/song/"+ track)
    currentsong.src = "/spotify/song/" + track
    if (!pause) {

        play.src = "icon/pause.svg"
        currentsong.play()
    }



    document.querySelector(".songinfo").innerHTML = decodeURI(track)
    document.querySelector(".songtime").innerHTML = "00:00/00:00"


    

}



async function main() {

    let songs = await getsongs();

    playmusic(songs[0], true)




    let songUL = document.querySelector(".songlist").getElementsByTagName("ul")[0]
    for (const song of songs) {
        songUL.innerHTML = songUL.innerHTML + `<li> 
        
       
                            <img src="icon/music.svg" alt="">
                            <div class="info">
                                <div class="songname" >${song.replaceAll("%20", " ")}  </div>
                                <div>Samar</div>
                            </div>
                            <div class="playnow">
                                <span>Playnow</span>
                                <img src="icon/play.svg" alt="">
                            </div> </li>`;

    }
    // attach an event listner to wach song

    Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            // console.log(e.querySelector(".info").firstElementChild.innerHTML)
            playmusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
    })




    //Attach a evet listner to play, next and previous


    play.addEventListener("click", () => {
        if (currentsong.paused) {
            currentsong.play()
            play.src = "icon/pause.svg"
        }
        else {
            currentsong.pause()
            play.src = "icon/play.svg"

        }
    })

    // play the first song
    // var audio = new Audio(songs[4]);
    // audio.play();

    //time update of song
    currentsong.addEventListener("timeupdate", () => {
        // console.log(currentsong.currentTime, currentsong.duration);
        document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentsong.currentTime)
            }/${secondsToMinutesSeconds(currentsong.duration)}`
        document.querySelector(".circle").style.left = (currentsong.currentTime / currentsong.duration) * 100 + "%";






    })

    //  add event listner to seekbar

    document.querySelector(".seekbar").addEventListener("click", e => {
        let parcent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = parcent + "%";
        currentsong.currentTime = (currentsong.duration) * parcent / 100;
 
    })

    

    // add an event listner for hambunar

    document.querySelector(".hambunar").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0"
    })

    //add an event listener for close button

    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-130%"
    })


    // add an event listner to priverous and next

    privous.addEventListener("click", () => {
        currentsong.pause()
      

        let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0])
        if ((index - 1) < songs.length) {
            playmusic(songs[index - 1])
        }
    })

    next.addEventListener("click", () => {
        currentsong.pause()
        

        let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0])
        if ((index + 1) < songs.length) {
            playmusic(songs[index + 1])
        }
    })

    //add an event for volume

    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change",
        (e) => {
            currentsong.volume = parseInt(e.target.value) / 100
        })




        // code for change song when current song is finshed 
        currentsong.addEventListener("timeupdate", () => {
            document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentsong.currentTime)
                }/${secondsToMinutesSeconds(currentsong.duration)}`
            document.querySelector(".circle").style.left = (currentsong.currentTime / currentsong.duration) * 100 + "%";
        
            // Check if the current song has finished playing
            if (currentsong.currentTime >= currentsong.duration) {
                playNextSong(); // Call function to play the next song
            }
        });
        function playNextSong() {
            let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0]);
            if ((index + 1) < songs.length) {
                playmusic(songs[index + 1]); // Play the next song
            }
        }

}
main()

