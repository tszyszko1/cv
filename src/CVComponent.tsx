import React from 'react';
import { GiSmartphone } from "react-icons/gi";
import { IoIosSend } from "react-icons/io";
import { MdLocationOn } from "react-icons/md";

const CVComponent = () => <div>

    <div className="topBar">
        <div></div>
        <div className='name'>
            <h1>Tomasz Szyszko</h1>
            <p>FRONT-END DEVELOPER</p>
        </div>
    </div>
    <div className='columns'>
        <div className="leftCol">
            <div className="header">CONTACT</div>
            <div className='line'><div className='icon'>{GiSmartphone({})}</div> +790399330</div>
            <div className='line'><div className='icon'>{IoIosSend({})}</div> tszyszko1@gmail.com</div>
            <div className='line'><div className='icon'>{MdLocationOn({})}</div> Poland</div>
            <div className="header">TECHNOLOGIES</div>
            <div>JavaScript ES6 / JavaScript ES5 / HTML /
                CSS / React / Redux / Typescript /
                Webpack / Git / D3.js / Sass / Jest /
                Enzyme / TestCafe / jQuery / Chrome
                Plugin / Google Analytics / Linux /
                Windows / macOS </div>
            <div className="header">SKILLS</div>
            <div>Web Development</div>
            <div>Quality Control: Code Review & Testing </div>
            <div>Troubleshooting & Complex Problem
                Solving </div>
            <div>Strong Communication Skills </div>
            <div>Focus on Functionality</div>
            <div>Ability to Work in a Dynamic,
                International Environment with
                Frequent Interruptions & Scope
                Changes
            </div>
            <div className="header">EDUCATION</div>

            <div>Applied Mathematics / Master Engineer
                / Gdańsk University of Technology </div>
            <div className="header">LANGUAGES</div>
            <div>Polish: Native</div>
            <div>English: Fluent</div>
            <div className="header">INTERESTS</div>
            <div>Sport: Football / Cutting Edge
                Technological Innovation / Artificial
                Intelligence / Cinema / Investing</div>


        </div>
        <div className="rightCol">
            <div className="header">PROFILE</div>
            <div>I am a capable and knowledgeable Full Stack Developer with over 9 years of work experience
                across multiple sectors. As a focused and motivated individual, I effectively utilise my knowledge
                and expertise to design functional, user-centric websites and web applications. While collaborating
                on various projects, I skilfully analyse complex business and end-user requirements, develop an in
                depth understanding of the technical objectives and deliver relevant, innovative web app solutions
                accordingly. My curiosity and openness towards new technologies, goal-oriented mindset,
                excellent troubleshooting and problem-solving skills help me ensure that my apps are delivered on
                time, within budget and meeting strict quality standards. </div>
            <div className="header">KEY COMPETENCIES</div>
            <ul className='list'>
                <li>Designed and developed web solutions in line with strict briefs and requirements </li>
                <li>Wrote clean, efficient and readable code, maintained consistency of new and existing code,
                    and continuously optimised development processes, standards, and systems to enable full
                    focus on quality and timely project delivery </li>
                <li>Skilfully transformed available data and client requirements into a detailed action plan</li>
                <li>Performed on-going quality control, recognised and repaired potential errors and issues </li>
                <li>Identified and recommended solutions for all areas requiring modernisation or change </li>
                <li>Ensured full compliance of produced websites and web apps with company standards and
                    industry best practices </li>
                <li>Championed best methodologies and tools for effective website and web app development</li>
            </ul>

            <div className="header">EXPERIENCE</div>
            <div className="job-entry">
                <h3>SENIOR FRONT END DEVELOPER</h3>
                <p className="period-company">August 2021 - December 2025 / ProFinda </p>
                <ul className='list'>
                    <li>Developed a built on artificial intelligence web platform that intelligently organizes people
                        around work by matching skills to relevant projects and bids</li>
                    <li>Technologies: React , Typescript, React testing tool, React Query, AWS, Docker, C3, PptxJs</li>
                </ul>
            </div>
            <div className="job-entry">
                <h3>SENIOR FRONT END DEVELOPER</h3>
                <p className="period-company">April 2019 - May 2022 / Politik.ch</p>
                <ul className='list'>
                    <li>Development of a web application supporting the observation and management of Swiss politics.</li>
                    <li>Technologies: React, Redux, Typescript, Sass, Jest, Enzyme, TestCafe, and backend Symfony</li>
                </ul>
            </div>
            <div className="job-entry">
                <h3>FRONT END DEVELOPER</h3>
                <p className="period-company">January 2019 - April 2019 / Toolla</p>
                <ul className='list'>
                    <li>Held full responsibility for designing and developing an AI-enabled web calendar meeting
                        manager automatically optimising meeting times </li>
                    <li>Technologies: React, Redux, Typescript, Sass, Mocha, Chai, TestCafe, and backend Java </li>
                </ul>
            </div>
            <div className="job-entry">
                <h3>ASSOCIATE SOFTWARE ENGINEER</h3>
                <p className="period-company">September 2018 - January 2019 / Microstrategy</p>
                <ul className='list'>
                    <li>Managed the front side development of a Hyper intelligence Chrome plugin in collaboration
                        with  the Backend REST Api Team  </li>
                    <li>Technologies: JavaScript, Mocha, Chai </li>
                </ul>
            </div>
            <div className="job-entry">
                <h3>JAVASCRIPT DEVELOPER</h3>
                <p className="period-company">November 2017 - September 2018 / Togedo</p>
                <ul className='list'>
                    <li>Worked as a part of a dynamic team developing a front end of a web application  </li>
                    <li>Technologies: React, Redux, Grphql, and Flow </li>
                </ul>
            </div>
            <div className="job-entry">
                <h3>WEB DEVELOPER</h3>
                <p className="period-company">August 2016 - November 2017 / Czwarta Fala Sp. Z o.o.</p>
                <div>Programming numerous applications in PHP using CodeIgniter, jQuery, Uikit, and Bootstrap.</div>
            </div>
            {/* <div className="job-entry">
                                <h3>SELF-EMPLOYED - COURIER</h3>
                                <p className="period-company">May 2015 - April 2016 / FMS Logistics</p>
                            </div>
                            <div className="job-entry">
                                <h3>MANAGER</h3>
                                <p className="period-company">February 2013 - May 2015 / Feed My Soul Restaurant</p>
                            </div> */}
        </div>
    </div>
</div>

export default CVComponent;