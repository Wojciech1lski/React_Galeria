import Fullname from "./Fullname";

function Heading({ name }) {
    return (
        <div className="heading">
            <span>Uczeń: </span>
            <Fullname name={name} />
        </div>
    );
}

export default Heading;