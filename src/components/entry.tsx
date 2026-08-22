import { FaMapMarkerAlt } from "react-icons/fa";


type imageObject = {
    imageSrc: string;
    imageAlt: string;
}
type EntryProps = {
    countryTitle: string;
    locationTitle: string;
    image: imageObject;
    mapsLink: string;
    locationDescription: string;
    dates: string;

}
export default function Entry({countryTitle, locationTitle, image, mapsLink, locationDescription, dates}: EntryProps) {

    return (
        <article className="entry">
            <img className="location-image" src={image.imageSrc} alt={image.imageAlt} />
            <div className="location-column">
                <div className="location-heading">
                    <FaMapMarkerAlt color="F55A5A" style={{ height: "9.55px", width: "7px" }} />
                    <p className="country-title">{countryTitle}</p>
                    <a href={mapsLink}>View on Google Maps</a>
                </div>
                <h1 className="location-title">{locationTitle}</h1>
                <h2 className="location-date">{dates}</h2>
                <p className="location-description">{locationDescription}</p>
            </div>
        </article>

    );

}