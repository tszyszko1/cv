import React from 'react';
import { GiSmartphone } from "react-icons/gi";
import { IoIosSend } from "react-icons/io";
import { MdLocationOn } from "react-icons/md";

const CVComponent = () => <div>

    <div className="topBar">
        <div className='name'>
            <h1>Tomasz Szyszko</h1>
            {/* <p>SPECJALISTA DS. ANALIZY DANYCH I OPTYMALIZACJI PROCESÓW</p> */}
        </div>
    </div>
    <div className='columns'>
        <div className="leftCol">
            <div className="header">KONTAKT</div>
            <div className='line'><div className='icon'>{GiSmartphone({})}</div> +790399330</div>
            <div className='line'><div className='icon'>{IoIosSend({})}</div> tszyszko1@gmail.com</div>
            <div className='line'><div className='icon'>{MdLocationOn({})}</div> Gdańsk </div>
            <div className="header">KOMPETENCJE MERYTORYCZNE</div>
            <div>• Znajomość pakietu MS Office</div>
            <div>• Język angielski – biegły</div>
            <div>• Dobra organizacja pracy</div>
            <div>• Obsługa narzędzi biurowych</div>
            <div>• Odpowiedzialność</div>
            <div className="header">KOMPETENCJE INTERPERSONALNE</div>
            <div>• Komunikatywność</div>
            <div>• Rzetelność</div>
            <div>• Praca zespołowa</div>
            <div>• Wysoka kultura osobista</div>
            <div className="header">EDUKACJA</div>
            <div><strong>Matematyka Stosowana</strong><br />
                Magister Inżynier<br />
                Politechnika Gdańska</div>

            <div className="header">ZAINTERESOWANIA</div>
            {/* Sekcja bez zmian, ale usuwamy część elementów, jeśli CV jest zbyt długie */}
            <div>Piłka Nożna</div>
            <div>Analiza rynków finansowych</div>
            <div>Gry planszowe</div>
        </div>
        <div className="rightCol">

            <div className="header">PROFIL ZAWODOWY</div>
            <div>
                <strong>Magister inżynier matematyki stosowanej z ponad 9-letnim doświadczeniem w sektorze technologicznym, poszukujący roli specjalisty w obszarze administracji, analizy danych lub zarządzania projektami.</strong> <br />
                Wnoszę unikalne połączenie kompetencji analitycznych z biegłością w obsłudze zaawansowanych systemów cyfrowych. Specjalizuję się w optymalizacji procesów, pracy z dużą ilością danych oraz zapewnianiu najwyższej jakości standardów (Quality Assurance). Moim celem jest wsparcie organizacji w rzetelnym zarządzaniu informacją oraz sprawnej realizacji celów operacyjnych.
            </div>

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
                <h3>INŻYNIER OPROGRMOWANIA</h3>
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

export default CVComponent;