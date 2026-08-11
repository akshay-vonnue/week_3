const apiUrl = `https://jsonplaceholder.typicode.com/posts`
const perPageItems = 10
let start = 0


const root = document.querySelector(".root")
const sentinelDiv = document.querySelector(".sentinel-div")
const spinner = document.querySelector('.spinner')
const endOfPostsElement =document.createElement("p")
endOfPostsElement.innerText = "End of posts"
endOfPostsElement.style.textAlign = "center"

const retryButton = document.createElement("button")
retryButton.innerText = 'retry'
retryButton.addEventListener('click',()=>{
      loadMorePosts()
      root.removeChild(retryButton)
})

async function fetchData(){
      try{
            console.log("fetch:",start)
            spinner.classList.add('showcontent')
            const response = await fetch(`${apiUrl}?_start=${start}&_limit=${perPageItems}`)
            const data = await response.json()
            spinner.classList.remove('showcontent')
            console.log(data)
            return data

      }catch(error){
            root.appendChild(retryButton)
            console.error(error)
      }
}

function createPostElement(post){
      const postElement = document.createElement("div")
      postElement.innerHTML = `
      <h2>${post.title}</h2>
      <p>${post.body}</p>
      `
      postElement.className = 'post'

      return postElement
}

function appendPosts(posts){
      posts.forEach(post => {
            const postElement = createPostElement(post)
            root.appendChild(postElement)
      });
}

async function loadMorePosts(){
      const newData = await fetchData();
      appendPosts(newData)
      if(start === 90){
            console.log("appending end of post")
            root.appendChild(endOfPostsElement)
      }
      start+=10;
}


function handleIntersection(entries){
      console.log(start)
      console.log("triggered intersection observer")
      entries.forEach(entry =>{
            if(entry.isIntersecting){
                  loadMorePosts()
            }
      })
}

// observer

const observer = new IntersectionObserver(handleIntersection)

observer.observe(sentinelDiv)

loadMorePosts()