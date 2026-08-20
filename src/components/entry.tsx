import { FaMapMarkerAlt } from "react-icons/fa";

export default function Entry() {

    return (
        <article className="entry">
            <img className="location-image" src="src/assets/fuji.png" alt="" />
            <div className="location-column">
                <div className="location-heading">
                    <FaMapMarkerAlt color="F55A5A" style={{ height: "9.55px", width: "7px" }} />
                    <p className="country-title">Japan</p>
                    <a href="https://www.google.com/maps/place/Mount+Fuji/@35.3606421,138.7170637,15z/data=!3m1!4b1!4m6!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu">View on Google Maps</a>
                </div>
                <h1 className="location-title">Mount Fuji</h1>
                <h2 className="location-date">12 Jan, 2023 - 24 Jan, 2023</h2>
                <p className="location-description"> Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists.</p>
            </div>
        </article>

    );

}