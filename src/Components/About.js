const About =(props)=>{
    return (
        <div className="about">
        <h2>About me</h2>
        <p>Hi, I am {props.name} and i am learning {props.language}</p>
        </div>
    )
}

export default About;