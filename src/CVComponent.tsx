import React, { useEffect, useState } from 'react';
import { GiSmartphone } from "react-icons/gi";
import { IoIosSend } from "react-icons/io";
import { MdLocationOn } from "react-icons/md";
import mojeZdjeciePath from './zdjecie.jpg';

const GiSmartphoneIcon = GiSmartphone as any;
const IoIosSendIcon = IoIosSend as any;
const MdLocationOnIcon = MdLocationOn as any;
const CVComponent = () => {
    const [zdjecieBase64, setZdjecieBase64] = useState<string>('');

    useEffect(() => {
        // Pobieramy plik lokalnie przez wygenerowaną ścieżkę i konwertujemy do Base64
        fetch(mojeZdjeciePath)
            .then((res) => res.blob())
            .then((blob) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setZdjecieBase64(reader.result as string);
                };
                reader.readAsDataURL(blob);
            })
            .catch((err) => console.error('Błąd konwersji zdjęcia:', err));
    }, []);

    return <div>

        <div className="topBar">
            <img src={zdjecieBase64} alt="Moje zdjęcie" className="zdjecie" />
            <div className='name'>
                <h1>Tomasz Szyszko</h1>
                {/* <p>SPECJALISTA DS. ANALIZY DANYCH I OPTYMALIZACJI PROCESÓW</p> */}
            </div>
        </div>
        <div className='columns'>
            <div className="leftCol">
                <div className="header">KONTAKT</div>
                <div className='line'><div className='icon'><GiSmartphoneIcon /></div> +790399330</div>
                <div className='line'><div className='icon'><IoIosSendIcon /></div> tszyszko1@gmail.com</div>
                <div className='line'><div className='icon'><MdLocationOnIcon /></div> Gdańsk </div>
                <div className="header">KOMPETENCJE MERYTORYCZNE</div>
                <div>• Znajomość pakietu MS Office</div>
                <div>• Redagowanie pism urzędowych i biznesowych</div>
                <div>• Tworzenie raportów i analiz</div>
                <div>• Język angielski – biegły</div>
                <div>• Obsługa narzędzi biurowych</div>
                <div className="header">KOMPETENCJE INTERPERSONALNE</div>
                <div>• Komunikatywność</div>
                <div>• Rzetelność</div>
                <div>• Skrupulatność</div>
                <div>• Dokładność</div>
                <div>• Praca zespołowa</div>
                <div>• Wysoka kultura osobista</div>
                <div>• Dobra organizacja pracy</div>
                <div>• Odpowiedzialność</div>
                <div className="header">EDUKACJA I CERTYFIKATY</div>
                <div><strong>Matematyka Stosowana</strong><br />
                    Magister Inżynier<br />
                    Politechnika Gdańska</div>

                <div><strong>Certyfikowany Analityk Inwestycyjny</strong><br />
                    ZMID</div>

                <div className="header">ZAINTERESOWANIA</div>
                {/* Sekcja bez zmian, ale usuwamy część elementów, jeśli CV jest zbyt długie */}
                <div>Piłka Nożna</div>
                <div>Analiza rynków finansowych</div>
                <div>Gry planszowe</div>
            </div>
            <div className="rightCol">

                <div className="header">PROFIL ZAWODOWY</div>
                <div>
                    Magister inżynier matematyki stosowanej z ponad 9-letnim doświadczeniem w sektorze technologicznym i analizie danych. Specjalizuję się w zarządzaniu informacją, weryfikacji poprawności danych oraz optymalizacji procesów operacyjnych. Łączę zaawansowane umiejętności analityczne (praca na dużych zbiorach danych, Excel) z biegłością w sporządzaniu dokumentacji i raportów. Jako osoba skrupulatna, asertywna i nastawiona na dokładność, gwarantuję rzetelność w prowadzeniu rejestrów, weryfikacji dokumentów finansowych oraz wydawaniu decyzji administracyjnych. </div>
                <div className="header">DOŚWIADCZENIE ZAWODOWE</div>

                <div className="job-entry">
                    <h3>STARSZY PROGRAMISTA FRONT-END</h3>
                    <p className="period-company">Sierpień 2021 - Grudzień 2024 / ProFinda </p>
                    <ul className='list'>
                        <li>Zarządzanie bazami informacji i dbanie o logiczną spójność danych w systemie.</li>
                        <li>Weryfikacja poprawności wprowadzanych danych zgodnie ze ścisłą specyfikacją.</li>
                        <li>Obsługa i optymalizacja systemów informatycznych wspierających procesy biznesowe.</li>
                    </ul>
                </div>

                <div className="job-entry">
                    <h3>PROGRAMISTA FRONT-END</h3>
                    <p className="period-company">Kwiecień 2019 - Maj 2022 / Politik.ch</p>
                    <ul className='list'>
                        <li>Nadzór nad aktualizacją zbiorów danych publicznych.</li>
                        <li>Przygotowywanie raportów i zestawień analitycznych.</li>
                        <li>Praca z dokumentacją cyfrową i dbałość o detale.</li>
                    </ul>
                </div>

                <div className="job-entry">
                    <h3>PROGRAMISTA FRONT-END</h3>
                    <p className="period-company">Styczeń 2019 - Kwiecień 2019 / Toolla</p>
                    <ul className='list'>
                        <li>Przygotowywanie raportów i zestawień analitycznych.</li>
                        <li>Praca z dokumentacją cyfrową i dbałość o detale.</li>
                    </ul>
                </div>
                <div className="job-entry">
                    <h3>INŻYNIER OPROGRAMOWANIA</h3>
                    <p className="period-company">Wrzesień 2018 - Styczeń 2019 / Microstrategy</p>
                    <ul className='list'>
                        <li>Zarządzanie bazami informacji i dbanie o logiczną spójność danych w systemie.</li>
                        <li>Weryfikacja poprawności wprowadzanych danych zgodnie ze ścisłą specyfikacją.</li>
                        <li>Obsługa i optymalizacja systemów informatycznych wspierających procesy biznesowe.</li>
                    </ul>
                </div>
                <div className="job-entry">
                    <h3> PROGRAMISTA JAVASCRIPT</h3>
                    <p className="period-company">Listopad 2017 - Wrzesień 2018 / Togedo</p>
                    <ul className='list'>
                        <li>Przygotowywanie raportów i zestawień analitycznych.</li>
                        <li>Praca z dokumentacją cyfrową i dbałość o detale.</li>
                    </ul>
                </div>
                <div className='clause'>Wyrażam zgodę na przetwarzanie moich danych osobowych dla potrzeb niezbędnych do realizacji procesu rekrutacji (zgodnie z ustawą z dnia 10 maja 2018 roku o ochronie danych osobowych (Dz. Ustaw z 2018, poz. 1000) oraz zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych i w sprawie swobodnego przepływu takich danych oraz uchylenia dyrektywy 95/46/WE (RODO)).
                </div>
            </div>
        </div>
    </div>
}

export default CVComponent;