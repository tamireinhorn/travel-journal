import Header from "./components/header"
import Entry from "./components/entry"
import data from "./data.js"


export default function App() {
    console.log(data)
    const entryElements = data.map((entryObject : any) => {
    return <Entry
                key={entryObject.id}
                countryTitle={entryObject.country}
                locationTitle={entryObject.title}
                image={entryObject.img}
                mapsLink={entryObject.googleMapsLink}
                locationDescription={entryObject.text}
                dates={entryObject.dates}
        />
    })


    return (
        <>
        <Header/>
        {entryElements}
        </>

    )
}