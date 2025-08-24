const achievement = [
    {id: 1, title: "My Counter app", description:"I built a counter app for counting money"},
    {id: 2,title: "A word processor", description:"I built a word processor for processing documents"},
    {id: 3,title: "A calculator", description:"I built a calculator for performing arithmetic"},
    {id: 4,title: "Music player", description:"I built a music player for playing music"},
    {id: 5,title: "Game", description:"I built a game player"}
]   
const Project =()=>{
    return (
        <div>
            {achievement.map((david)=>
            <div key = {david.id}>
            <h1>{david.title}</h1>,
            <h2>{david.description}</h2>
            </div>
            )}
        </div>
    )
}

export default Project;