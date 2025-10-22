import logo from './logo.svg';
import './App.css';
import button from "bootstrap/js/src/button";
import {useState} from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
function Owoc (props) {
    const [gruszka,setGruszka] = useState(true);
    const [jablko,setJablko] = useState(true);
    const [sliwka,setSliwka] = useState(true);




    const dane = [
        {id:1,typ:"gruszka",odmiana:"pospolita",grafika:"Pospolita",opis:"Najczęściej występująca gruszka w Polsce", sztuk:21, cena:7.55},
        {id:2,typ:"gruszka",odmiana:"Radana",grafika:"Radana",opis:"odmiana uprawna (kultywar) gruszy należąca do grupy grusz zachodnich otrzymanych w Czechach", sztuk:12, cena:6.50},
        {id:3,typ:"gruszka",odmiana:"Concorde",grafika:"Concorde",opis:"Duże o kształcie butelkowatym, wydłużone. Zbliżone wyglądem do owoców Konferencji, lecz bardziej pękate", sztuk:11, cena:4.50},
        {id:4,typ:"jabłko",odmiana:"Antonówka",grafika:"Antonowka",opis:"Średniej wielkości, o zmiennym kształcie najczęściej kulistym lub nieco wydłużonym, niesymetryczne", sztuk:12, cena:4.50},
        {id:5,typ:"jabłko",odmiana:"Gala",grafika:"Gala",opis:"Średniej wielkości, o zmiennym kształcie najczęściej kulistym lub nieco wydłużonym, niesymetryczne", sztuk:8, cena:6.33},
        {id:6,typ:"jabłko",odmiana:"Jonagold",grafika:"Jonagold",opis:"Duże lub bardzo duże, stożkowato-kuliste, czasem nieregularne, przy kielichu lekko żebrowane", sztuk:21, cena:3.56},
        {id:7,typ:"jabłko",odmiana:"Ligol",grafika:"Ligol",opis:"Duże lub bardzo duże kształtu kulisto-stożkowatego", sztuk:11, cena:4.32},
        {id:8,typ:"śliwka",odmiana:"Domowa",grafika:"Domowa",opis:"odmiany o pestkach łatwo odchodzących od miąższu owocu", sztuk:21, cena:7.49},
        {id:9,typ:"śliwka",odmiana:"Kalifornijska",grafika:"Kalifornijska",opis:"Granatowe, wydłużone, przy szypułce zwężone, czasem elipsoidalne lub jajowate, miąższ zwięzły, aromatyczny, winnosłodki, dobrze odchodzi od pestki", sztuk:13, cena:9.43}
    ]
    const [owoce,setOwoce] = useState(...dane)
    const [koszyk,setKoszyk] = useState();
    function dodajDoSklepu(id)
    {
        setOwoce( (prev) => prev.map( (owoc) => owoc.id === id && owoc.sztuk > 0 ? {...owoc, sztuk: owoc.sztuk-1} : owoc))
        setKoszyk( (prev) => ({...prev, [id]: (prev[id] || 0)+1}))
    }

    return(
        <>
            <form>
                <div className="form-check form-switch">
                    <input className="form-check-input" onChange={() => jablko ? setJablko(false) : setJablko(true)} checked={jablko} type="checkbox" id="jablko"/>
                    <label className="form-check-label" htmlFor="jablko">Jabłka</label>
                </div>
                <div className="form-check form-switch">
                    <input className="form-check-input"  onChange={() => gruszka ? setGruszka(false) : setGruszka(true)} checked={gruszka} type="checkbox" id="gruszka"/>
                    <label className="form-check-label" htmlFor="gruszka">Gruszki</label>
                </div>
                <div className="form-check form-switch">
                    <input className="form-check-input" onChange={() => sliwka ? setSliwka(false) : setSliwka(true)} checked={sliwka} type="checkbox" id="sliwka"/>
                    <label className="form-check-label" htmlFor="sliwka">śliwki</label>
                </div>
                <div className="panel">

                        {dane.map(function(owoc){
                            return (
                                <div className="object">
                                    {(owoc.typ === "gruszka" && gruszka) &&
                                        <>
                                            <div className="" key={owoc.id} style={{display: "flex",width: 1500, height:100,justifyContent: "space-between"}}>
                                                <img className="img-fluid "  src={owoc.grafika+".jpg"}></img>
                                                <p>{owoc.typ} {owoc.odmiana} {owoc.opis} sztuk:{owoc.sztuk} ce2na:{owoc.cena}</p>
                                                <button onChange={() => dodajDoSklepu(owoc.id)} className="btn btn-success">KUP</button>
                                            </div>
                                        </>

                                    }
                                </div>

                            )

                        })}
                    {dane.map(function(owoc,index){
                        return (
                            <div className="object">
                                {(owoc.typ === "jabłko" && jablko) &&
                                    <>
                                        <div className="" key={owoc.id} style={{display: "flex",width: 1500, height:100,justifyContent: "space-between"}}>
                                            <img className="img-fluid "  src={owoc.grafika+".jpg"}></img>
                                            <p>{owoc.typ} {owoc.odmiana} {owoc.opis} sztuk:{owoc.sztuk} ce2na:{owoc.cena}</p>
                                            <button className="btn btn-success">KUP</button>
                                        </div>
                                    </>

                                }
                            </div>

                        )

                    })}
                    {dane.map(function(owoc,index){
                        return (
                            <div className="object">
                                {(owoc.typ === "śliwka" && sliwka) &&
                                    <>
                                        <div className="" key={owoc.id} style={{display: "flex",width: 1500, height:100,justifyContent: "space-between"}}>
                                            <img className="img-fluid"   src={owoc.grafika+".jpg"}></img>
                                            <p>{owoc.typ} {owoc.odmiana} {owoc.opis} sztuk:{owoc.sztuk} ce2na:{owoc.cena}</p>
                                            <button className="btn btn-success">KUP</button>
                                        </div>
                                    </>

                                }
                            </div>

                        )

                    })}


                </div>
                <button onClick={() => console.log(koszyk)} className="btn btn-success">Wyświetl Koszyk</button>

            </form>

        </>
    )
}


function App() {
    return (
        <div className="App">
            <Owoc test="1234566test">

            </Owoc>

        </div>
    );
}

export default App;
