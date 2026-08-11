let usernameInput = document.querySelector(".username-input")
let searchButton = document.querySelector(".user-search-button")

let avatar = document.querySelector(".avatar")
let name = document.querySelector(".name")
let bio = document.querySelector(".bio")
let userlocation = document.querySelector(".location")
let followers = document.querySelector(".followers")
let following = document.querySelector(".following")

let repoParent = document.querySelector(".repo-details");

let errorMessage = document.querySelector(".error-message");

let controller = null;


function renderUserDetails(user){
    avatar.style.backgroundImage = `url(${user.avatar_url})`;
    name.innerText = user.name;
    bio.innerText = user.bio;
    userlocation.innerText = user.location;
    followers.innerText = user.followers + ' followers'
    following.innerText = user.following + ' following'
}

function renderRepos(Repos){
    let sortedRepos = Repos.sort((a,b)=>b.stargazers_count - a.stargazers_count);
    repoParent.replaceChildren()

    for (let i = 0; i < 6; i++) {


        let repo = document.createElement("div");
        repo.classList.add("repo")

        let repoTitle = document.createElement("div");
        let repoHeading = document.createElement("h2");
        repoHeading.innerText = sortedRepos[i].name;
        let starCount = document.createElement("div");
        starCount.innerHTML = sortedRepos[i].stargazers_count + `&starf;`;
        repoTitle.classList.add('repo-title')
        repoTitle.appendChild(repoHeading)
        repoTitle.appendChild(starCount)

        let badges = document.createElement("div")
        let badge = document.createElement("div")
        badge.innerText = sortedRepos[i].language;
        badges.appendChild(badge)

        let description = document.createElement("p")
        description.innerText = sortedRepos[i].description;

        repo.appendChild(repoTitle)
        repo.appendChild(badges)
        repo.appendChild(description)

        repoParent.appendChild(repo)
    }
}

async function findGithubUser(username){
    
    console.log(username)
    try {

        if(controller){
            controller.abort()
        }

        controller = new AbortController()

        let UserResponse = await fetch(`https://api.github.com/users/${username}`,{
            signal:controller.signal
        })

        if(UserResponse.status === 404){
            console.log(UserResponse.status)
            throw new Error("Sorry ! couldn't find this user")
        }
        if(UserResponse.status === 309 || UserResponse.status === 403){
            console.log(UserResponse.status)
            throw new Error("Rate limit exceeded!")
        }
        errorMessage.innerText = ''

        let RepoResponse = await fetch(`https://api.github.com/users/${username}/repos`,{
            signal:controller.signal
        })
        let User = await UserResponse.json()


        let Repos = await RepoResponse.json()

        renderUserDetails(User)
        renderRepos(Repos)

        console.log(User)
    } catch (error) {
        if(error.name === 'AbortError'){
            console.log("aborting fetch operation")
        }
        errorMessage.innerText = error.message
        console.error(error)
    }
}

searchButton.addEventListener('click',()=>{
    findGithubUser(usernameInput.value)
})

usernameInput.addEventListener('keydown',(e)=>{
    findGithubUser(usernameInput.value)
})
