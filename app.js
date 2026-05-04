let currentPage = 1

async function fetchVideos(page) {
    document.querySelector('#loading').classList.remove('hidden')
    document.querySelector('#video-grid').classList.add('hidden')
    document.querySelector('#pagination').classList.add('hidden')

    const res = await fetch(`https://api.freeapi.app/api/v1/public/youtube/videos?page=${page}&limit=10`)
    const data = await res.json()
    console.log(data)

    const videos = data.data.data

    const cards = videos.map(function(video) {
        const snippet = video.items.snippet
        const stats   = video.items.statistics
        const videoId = video.items.id

        return `
            <div class="video-card" onclick="window.open('https://youtube.com/watch?v=${videoId}', '_blank')">
                <div class="card-thumb">
                    <img src="${snippet.thumbnails.high.url}" alt="${snippet.title}" />
                    <div class="card-play">
                        <div class="play-icon">▶</div>  
                    </div>
                </div>
                <div class="card-body">
                    <div class="card-title">${snippet.title}</div>
                    <div class="card-meta">
                        <span class="card-channel">${snippet.channelTitle}</span>
                        <div class="card-stats">
                            <span class="stat">👁 ${Number(stats.viewCount).toLocaleString()}</span>
                            <span class="stat">♥ ${Number(stats.likeCount).toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        `
    })
const grid = document.querySelector('#video-grid')
grid.innerHTML = cards.join('')

document.querySelector('#loading').classList.add('hidden')
grid.classList.remove('hidden')

const totalPages = data.data.totalPages
document.querySelector('#page-info').textContent = `${currentPage}/${totalPages}`
document.querySelector('#page-counter').textContent = `Page ${currentPage}/${totalPages}`  

document.querySelector('#pagination').classList.remove('hidden')

document.querySelector('#next-btn').disabled = !data.data.nextPage
document.querySelector('#prev-btn').disabled = !data.data.previousPage
    
}

fetchVideos(currentPage)


document.querySelector('#next-btn').addEventListener('click',()=>{
    currentPage = currentPage+1
    fetchVideos(currentPage)

})

document.querySelector('#prev-btn').addEventListener('click', ()=>{
    currentPage = currentPage - 1
    fetchVideos(currentPage)
})





