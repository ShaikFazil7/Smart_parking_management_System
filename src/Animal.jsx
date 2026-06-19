function Hello()
{
    return(
        <p style={{textAlign:"left"}}>Hello</p>
    );
}
function Galaxy(props)
{
    return(
        <div
        style={{
            textAlign:"left"
        }}>
        <h4> Name:{props.name}</h4>
        <h4>Process:{props.process}</h4>
        </div>
    );
}
function Star()
{
    return(
        <Galaxy name="Sun" process="Nuclear Fission And Fusion"></Galaxy>
    );
}
function Summary(props)
{
    return(
        <p >
            Aspiring {props.job} seeking opportunities in {props.company}.
            Possesses strong expertise in X {props.skills1}, Y {props.skillls2}, 
            and Z {props.skills3}. Capable of developing innovative solutions, 
            collaborating with cross-functional teams, and adapting to fast-paced technology environments. 
            Committed to continuous learning and contributing to organizational success through technical excellence and professional growth.
        </p>
    );
}
function Animator()
{
    return(
        <Summary
        job="Animator"
        company="Garena"
        Work="Rank Push"
        >
        </Summary>
    );
}
function Animal(){
    return (
        <>
        <h1>Animals</h1>
        <div style={{ display:"flex",gap:"20px"}}>
        <p style={{textAlign:"justify"}}
        >

        Animals first appeared in the fossil record in the late Cryogenian period 
            and diversified in the subsequent Ediacaran period in what is known as the Avalon explosion.
             Nearly all modern animal phyla first appeared in the fossil record as 
             marine species during the Cambrian explosion,
             which began around 539 million years ago (Mya),
            and most classes during the Ordovician radiation 485.4 Mya.
            Common to all living animals, 6,331 groups of genes have been identified
            that may have arisen from a single common ancestor that lived about 
            650 Mya during the Cryogenian period.
            </p>
            <img 
            style={{width:200}}
            src="https://i.pinimg.com/736x/a5/78/03/a57803e6f37f73382bf89b007a4b5954.jpg" alt="animal" />
            </div>
            <Hello></Hello>
            <Star></Star>
            <Summary></Summary>
            <Animator></Animator>
        </>
    );
}
export default Animal;